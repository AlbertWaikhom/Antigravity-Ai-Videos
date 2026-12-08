import { Renderer, RendererResult, Vector2 } from '@motion-canvas/core';
import project from './project?project';

declare global {
  interface Window {
    __MC_STATUS__?: {
      done: boolean;
      result?: number;
      frame?: number;
      totalDuration?: number;
      scenes?: Array<{ name: string; firstFrame?: number; lastFrame?: number; frames?: number; seconds?: number }>;
      errors?: string[];
    };
  }
}

async function run() {
  const params = new URLSearchParams(window.location.search);
  const startS = parseFloat(params.get('start') ?? '0');
  const endS = parseFloat(params.get('end') ?? '60');

  const errors: string[] = [];
  project.logger.onLogged.subscribe(payload => {
    if (payload.level === 'error') {
      errors.push(payload.message);
      console.error('[MC]', payload.message);
    }
  });

  const renderer = new Renderer(project);
  window.__MC_STATUS__ = { done: false, frame: 0, errors };

  renderer.onFrameChanged.subscribe(frame => {
    if (window.__MC_STATUS__) {
      window.__MC_STATUS__.frame = frame;
    }
  });

  // Read scene durations cleanly
  renderer.onFinished.subscribe(result => {
    // @ts-expect-error internal playback access for diagnostics
    const playback = renderer.playback;
    const rawScenes = playback?.onScenesRecalculated?.current ?? [];
    const scenes = Array.isArray(rawScenes)
      ? rawScenes.map((s: any) => ({
          name: s.name,
          firstFrame: s.firstFrame,
          lastFrame: s.lastFrame,
          frames: (s.lastFrame ?? 0) - (s.firstFrame ?? 0),
          seconds: ((s.lastFrame ?? 0) - (s.firstFrame ?? 0)) / 30,
        }))
      : [];
    const totalDuration = playback?.duration ?? 0;
    window.__MC_STATUS__ = {
      done: true,
      result,
      frame: window.__MC_STATUS__?.frame,
      totalDuration,
      scenes,
      errors,
    };
    console.log('RENDER FINISHED:', result, 'totalDuration:', totalDuration, scenes);
  });

  await renderer.render({
    name: 'creative-vasishtha-intro',
    size: new Vector2(1920, 1080),
    range: [startS, endS],
    fps: 30,
    resolutionScale: 1,
    background: '#07110E',
    colorSpace: 'srgb',
    exporter: {
      name: '@motion-canvas/core/image-sequence',
      options: {
        fileType: 'image/png',
        quality: 100,
        groupByScene: false,
      },
    },
  });
}

run().catch(err => {
  console.error('RENDER FATAL:', err);
  window.__MC_STATUS__ = {
    done: true,
    result: RendererResult.Error,
    errors: [String(err)],
  };
});
