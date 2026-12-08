import { makeScene2D, Rect, Img, Txt, Node } from '@motion-canvas/2d';
import {
  createRef,
  all,
  waitFor,
  easeOutCubic,
  easeInOutQuint,
} from '@motion-canvas/core';
import { createOwnerRig, createCaptionPill } from '../components/Elements';
import { PALETTE } from '../cues';

import logoPng from '../../assets/screenshots/logo.png';
import pouchBrandedSvg from '../../assets/svg/pouch_branded.svg';
import pouchLabelSvg from '../../assets/svg/pouch_label_emerald.svg';

export default makeScene2D(function* (view) {
  view.fill(PALETTE.bgDark);

  // Brief return to Owner holding the finished emerald coffee pouch (0.00s - 1.55s)
  const ownerGroup = createRef<Node>();
  view.add(<Node ref={ownerGroup} />);
  const owner = createOwnerRig(ownerGroup(), -120, 60, 1.18);
  const pouch = createRef<Img>();
  const labelZoom = createRef<Img>();

  ownerGroup().add(<Img ref={pouch} src={pouchBrandedSvg} x={95} y={10} scale={0.78} />);
  view.add(<Img ref={labelZoom} src={pouchLabelSvg} x={95} y={10} scale={0.62} opacity={0} />);

  // Stationary Contact End Card (visible & stationary for final >6.2 seconds: 1.70s..8.00s -> 53.70s..60.00s)
  const endCard = createRef<Node>();
  view.add(
    <Node ref={endCard} opacity={0}>
      {/* Deep emerald background filled by the expanded label */}
      <Rect width={1920} height={1080} fill={'#071A14'} />
      <Rect
        x={0}
        y={-52}
        width={1160}
        height={660}
        radius={28}
        fill={'rgba(9, 24, 18, 0.94)'}
        stroke={PALETTE.teal}
        lineWidth={2.5}
        shadowColor={'rgba(0,0,0,0.55)'}
        shadowBlur={32}
      />
      {/* Subtle emerald accent rule */}
      <Rect x={0} y={-350} width={320} height={6} radius={3} fill={PALETTE.teal} />

      {/* Original Creative Vasishtha logo inside clean light badge */}
      <Rect x={0} y={-246} width={456} height={132} radius={20} fill={'#F8FCFA'}>
        <Img src={logoPng} width={398} height={110} />
      </Rect>

      {/* Exact required contact lines */}
      <Txt
        text={'Creative Vasishtha'}
        y={-120}
        fontFamily={'Segoe UI, Arial, sans-serif'}
        fontWeight={800}
        fontSize={54}
        fill={'#FFFFFF'}
      />
      <Txt
        text={'creativevasishtha.com'}
        y={-48}
        fontFamily={'Segoe UI, Arial, sans-serif'}
        fontWeight={700}
        fontSize={36}
        fill={PALETTE.teal}
      />
      <Rect x={0} y={4} width={440} height={2} fill={'rgba(46,229,162,0.35)'} />
      <Txt
        text={'Call or WhatsApp: +91 95131 11987'}
        y={52}
        fontFamily={'Segoe UI, Arial, sans-serif'}
        fontWeight={700}
        fontSize={34}
        fill={'#FFFFFF'}
      />
      <Txt
        text={'info@creativevasishtha.com'}
        y={114}
        fontFamily={'Segoe UI, Arial, sans-serif'}
        fontWeight={500}
        fontSize={32}
        fill={'#CBD5E1'}
      />
    </Node>
  );

  const cap = createCaptionPill(view, 448);

  // ── 0.00s - 1.00s (52.00 - 53.00s): Owner holds finished pouch proudly ───
  yield* all(
    cap.show('Visit creativevasishtha.com.', 0.16),
    owner.armR().rotation(-16, 0.45),
    owner.head().rotation(4, 0.55),
  );
  yield* waitFor(0.45);

  // ── 1.00s - 1.75s (53.00 - 53.75s): Emerald label fills frame -> end card background ─
  labelZoom().opacity(1);
  yield* all(
    labelZoom().position([0, 0], 0.72, easeInOutQuint),
    labelZoom().scale(12.5, 0.72, easeInOutQuint),
    ownerGroup().opacity(0, 0.35),
    endCard().opacity(1, 0.45, easeOutCubic),
  );
  labelZoom().opacity(0);

  // ── 1.75s - 8.00s (53.75 - 60.00s): Stationary end card for >6 seconds ────
  yield* waitFor(0.95);
  yield* cap.hide(0.08);
  yield* cap.show("Explore our portfolio,\nand tell us what you're working on.", 0.16);
  yield* waitFor(3.35);
  yield* cap.hide(0.14);
  yield* waitFor(1.63);
});
