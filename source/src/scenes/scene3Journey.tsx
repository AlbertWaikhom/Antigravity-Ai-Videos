import { makeScene2D, Rect, Img, Txt, Node, Line, Circle } from '@motion-canvas/2d';
import {
  createRef,
  all,
  waitFor,
  easeOutCubic,
  easeInOutCubic,
  easeInOutQuint,
} from '@motion-canvas/core';
import { createCustomerRig, createCaptionPill } from '../components/Elements';
import { PALETTE } from '../cues';

import pouchPlainSvg from '../../assets/svg/pouch_plain.svg';
import pouchLabelSvg from '../../assets/svg/pouch_label_emerald.svg';
import pouchBrandedSvg from '../../assets/svg/pouch_branded.svg';
import laptopStoreSvg from '../../assets/svg/laptop_store.svg';
import phoneAdSvg from '../../assets/svg/phone_ad.svg';

export default makeScene2D(function* (view) {
  view.fill(PALETTE.bgStudio);

  // Subtle decorative studio grid glow
  view.add(<Rect width={1920} height={1080} fill={PALETTE.bgDark} opacity={0.6} />);

  // Stage elements: Pouch (left) -> Storefront Laptop (center) -> Mobile Ad (right)
  const pouchPlain = createRef<Img>();
  const labelWrap = createRef<Img>();
  const pouchBranded = createRef<Img>();
  const laptop = createRef<Img>();
  const phone = createRef<Img>();
  const photoFlight = createRef<Img>();

  view.add(<Img ref={pouchPlain} src={pouchPlainSvg} x={-520} y={-20} scale={0.95} />);
  view.add(<Img ref={labelWrap} src={pouchLabelSvg} x={-520} y={-240} scale={0.85} opacity={0} />);
  view.add(<Img ref={pouchBranded} src={pouchBrandedSvg} x={-520} y={-20} scale={0.95} opacity={0} />);

  view.add(<Img ref={laptop} src={laptopStoreSvg} x={0} y={-10} scale={0.92} opacity={0} />);
  view.add(<Img ref={phone} src={phoneAdSvg} x={520} y={-10} scale={0.82} opacity={0} />);
  view.add(<Img ref={photoFlight} src={pouchBrandedSvg} x={-520} y={-20} scale={0.85} opacity={0} />);

  // Customer returning later to recognize the pack & tap
  const customer = createCustomerRig(view, 980, 75, 1.05);
  customer.root().opacity(0);
  const tapRipple = createRef<Circle>();
  view.add(
    <Circle
      ref={tapRipple}
      x={520}
      y={105}
      size={20}
      stroke={PALETTE.teal}
      lineWidth={4}
      fill={'rgba(46,229,162,0.25)'}
      opacity={0}
    />
  );

  // Customer-journey graph: Ad -> Store -> Product
  const journeyGroup = createRef<Node>();
  const line1 = createRef<Line>();
  const line2 = createRef<Line>();
  const nodeAd = createRef<Rect>();
  const nodeStore = createRef<Rect>();
  const nodeProd = createRef<Rect>();

  const mkNode = (ref: typeof nodeAd, x: number, title: string) => (
    <Rect
      ref={ref}
      x={x}
      y={-320}
      padding={[12, 28]}
      radius={24}
      fill={'#0D241C'}
      stroke={PALETTE.teal}
      lineWidth={2.5}
      opacity={0}
      layout
    >
      <Txt
        text={title}
        fontFamily={'Segoe UI, Arial, sans-serif'}
        fontWeight={700}
        fontSize={24}
        fill={'#FFFFFF'}
      />
    </Rect>
  );

  view.add(
    <Node ref={journeyGroup}>
      <Line
        ref={line1}
        points={[[-430, -320], [-85, -320]]}
        stroke={PALETTE.teal}
        lineWidth={4}
        lineDash={[10, 8]}
        end={0}
      />
      <Line
        ref={line2}
        points={[[85, -320], [430, -320]]}
        stroke={PALETTE.teal}
        lineWidth={4}
        lineDash={[10, 8]}
        end={0}
      />
      {mkNode(nodeAd, -510, 'Ad')}
      {mkNode(nodeStore, 0, 'Store')}
      {mkNode(nodeProd, 510, 'Product')}
    </Node>
  );

  const cap = createCaptionPill(view, 448);

  // ── 0.00s - 3.10s (18.00 - 21.10s): Label wraps around the pouch ──────────
  yield* all(
    cap.show('For that coffee brand, we might design the pouch,', 0.16),
    labelWrap().opacity(1, 0.35),
    labelWrap().position([-520, -8], 0.85, easeInOutCubic),
  );
  yield* all(
    labelWrap().scale([0.92, 0.88], 0.35),
    pouchPlain().opacity(0, 0.4),
    labelWrap().opacity(0, 0.4),
    pouchBranded().opacity(1, 0.4),
  );
  yield* waitFor(1.85);

  // ── 3.10s - 4.70s (21.10 - 22.70s): Pouch rotates & becomes product photo on storefront ─
  yield* cap.hide(0.08);
  yield* all(
    cap.show('build the online store,', 0.14),
    laptop().opacity(1, 0.45, easeOutCubic),
    pouchBranded().rotation(10, 0.4).to(0, 0.4),
    photoFlight().opacity(1, 0.15),
    photoFlight().position([-135, -8], 0.95, easeInOutQuint),
    photoFlight().scale(0.38, 0.95, easeInOutQuint),
  );
  yield* waitFor(0.90);

  // ── 4.70s - 7.10s (22.70 - 25.10s): Photo slides into mobile ad ────────────
  yield* cap.hide(0.08);
  yield* all(
    cap.show('and create the ad that helps a customer\ndiscover their first bag.', 0.14),
    phone().opacity(1, 0.45, easeOutCubic),
    photoFlight().position([520, -68], 0.85, easeInOutQuint),
    photoFlight().scale(0.26, 0.85, easeInOutQuint),
  );
  yield* photoFlight().opacity(0, 0.2);

  // ── 7.10s - 9.10s (25.10 - 27.10s): Customer returns, recognises & taps ───
  // Shift focus right to customer + phone ad
  yield* all(
    pouchBranded().opacity(0.22, 0.45),
    laptop().opacity(0.22, 0.45),
    phone().position([180, -10], 0.75, easeInOutCubic),
    phone().scale(0.95, 0.75, easeInOutCubic),
    customer.root().opacity(1, 0.45),
    customer.root().position([490, 75], 0.85, easeOutCubic),
  );

  // Customer recognises pack & taps CTA ("Shop First Bag ->") at ~25.85s (local 7.85s)
  yield* waitFor(0.55);
  tapRipple().position([180, 125]);
  yield* all(
    customer.head().rotation(-10, 0.35),
    customer.armL().rotation(-65, 0.45, easeOutCubic),
  );
  tapRipple().opacity(0.95);
  yield* all(
    phone().scale(0.92, 0.08).to(0.95, 0.14),
    tapRipple().size(110, 0.45, easeOutCubic),
    tapRipple().opacity(0, 0.45, easeOutCubic),
  );

  // ── 9.10s - 11.00s (27.10 - 29.00s): Trace animated path Ad -> Store -> Product ─
  yield* cap.hide(0.10);
  yield* all(
    nodeAd().opacity(1, 0.25, easeOutCubic),
    line1().end(1, 0.45, easeInOutCubic),
  );
  yield* all(
    nodeStore().opacity(1, 0.25, easeOutCubic),
    line2().end(1, 0.45, easeInOutCubic),
  );
  yield* nodeProd().opacity(1, 0.25, easeOutCubic);
  yield* waitFor(1.30);
});
