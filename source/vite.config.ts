import { defineConfig } from 'vite';
import motionCanvasPkg from '@motion-canvas/vite-plugin';

const motionCanvas = (motionCanvasPkg as unknown as { default?: typeof motionCanvasPkg }).default ?? motionCanvasPkg;

export default defineConfig({
  plugins: [
    motionCanvas({
      project: './src/project.ts',
      output: './output',
    }),
  ],
});
