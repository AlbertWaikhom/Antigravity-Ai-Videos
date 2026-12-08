import { makeScene2D, Rect, Img } from '@motion-canvas/2d';
import {
  createRef,
  all,
  waitFor,
  easeOutCubic,
  easeInOutCubic,
  easeInOutQuint,
} from '@motion-canvas/core';
import {
  createBrowserFrame,
  createCursorAndRipple,
  createCaptionPill,
} from '../components/Elements';
import { PALETTE } from '../cues';

import homepageHeroPng from '../../assets/screenshots/homepage_hero.png';
import portfolioWbPng from '../../assets/screenshots/portfolio_workboard.png';

export default makeScene2D(function* (view) {
  view.fill(PALETTE.bgDark);

  // Stationary browser frame so the viewer can follow the click cleanly
  const browser = createBrowserFrame(view, 1680, 761, -45);

  const homeImg = createRef<Img>();
  const portfolioHl = createRef<Rect>();
  const wbImg = createRef<Img>();
  const wbHl = createRef<Rect>();

  // Homepage screenshot (2880x1305 -> 1680x761)
  browser.viewport().add(
    <Img ref={homeImg} src={homepageHeroPng} width={1680} height={761} x={0} y={0}>
      {/* Portfolio nav highlight box (1434, 155 in 2880x1305 -> local -3.5, -290.1) */}
      <Rect
        ref={portfolioHl}
        x={-3.5}
        y={-290.1}
        width={110}
        height={44}
        radius={10}
        fill={'rgba(14, 147, 115, 0.14)'}
        stroke={PALETTE.teal}
        lineWidth={3}
        opacity={0}
      />
    </Img>
  );

  // Portfolio Work Board screenshot (2880x2950 -> 1680x1721)
  // Top aligned to viewport top (-380.5): y = 1721/2 - 380.5 = 480
  browser.viewport().add(
    <Img ref={wbImg} src={portfolioWbPng} width={1680} height={1721} x={0} y={480} opacity={0}>
      {/* Highlight around Celebrations Box card in Col 2 (788..1415, 1495..2335 of 2880x2950) */}
      <Rect
        ref={wbHl}
        x={-197}
        y={256}
        width={374}
        height={498}
        radius={16}
        fill={'rgba(46, 229, 162, 0.05)'}
        stroke={PALETTE.teal}
        lineWidth={4}
        opacity={0}
      />
    </Img>
  );

  // Cursor & click ripple on main view
  const pointer = createCursorAndRipple(view, 340, 120);
  const cap = createCaptionPill(view, 448);

  // ── 0.00s - 3.40s (29.00 - 32.40s): "To see our work, visit our website and select Portfolio." ─
  yield* all(
    cap.show('To see our work, visit our website\nand select Portfolio.', 0.16),
    pointer.cursor().opacity(1, 0.25),
    pointer.cursor().position([180, -40], 1.65, easeInOutCubic),
  );
  yield* waitFor(0.55);

  // Move to exact Portfolio menu item (-3.5, -317.1 in world coords) right on spoken word "Portfolio" (~32.40s)
  yield* all(
    pointer.cursor().position([-3.5, -317.1], 1.2, easeInOutCubic),
    portfolioHl().opacity(1, 0.45, easeOutCubic),
  );

  // Click once with ripple at ~32.42s
  pointer.ripple().position([-3.5, -317.1]);
  pointer.ripple().size(14);
  pointer.ripple().opacity(0.95);
  yield* all(
    pointer.cursor().scale(0.84, 0.08).to(1.0, 0.12),
    pointer.ripple().size(96, 0.42, easeOutCubic),
    pointer.ripple().opacity(0, 0.42, easeOutCubic),
  );
  yield* waitFor(0.25);

  // ── 4.00s - 5.50s (33.00 - 34.50s): Cut to The work board ─────────────────
  yield* all(
    cap.hide(0.10),
    pointer.cursor().opacity(0, 0.2),
    homeImg().opacity(0, 0.25),
    wbImg().opacity(1, 0.25),
  );
  yield* cap.show('On the Work Board, you can browse projects\nand find ideas for your own brand.', 0.16);
  yield* waitFor(1.15);

  // ── 5.50s - 7.90s (34.50 - 36.90s): Scroll briefly into project grid ──────
  yield* wbImg().y(-320, 2.2, easeInOutCubic);

  // ── 7.90s - 11.00s (36.90 - 40.00s): Pause on clear project preview ───────
  yield* all(
    wbImg().scale(1.26, 1.35, easeInOutQuint),
    wbImg().position([235, -330], 1.35, easeInOutQuint),
    wbHl().opacity(1, 0.65, easeOutCubic),
  );
  yield* waitFor(1.55);
  yield* cap.hide(0.14);
  yield* waitFor(0.16);
});
