import { makeScene2D, Rect, Img, Txt, Node, Line } from '@motion-canvas/2d';
import {
  createRef,
  all,
  waitFor,
  easeInOutCubic,
  easeOutCubic,
  easeInOutQuint,
} from '@motion-canvas/core';
import {
  createOwnerRig,
  createCustomerRig,
  createCaptionPill,
} from '../components/Elements';
import { CUES, PALETTE } from '../cues';

import pouchPlainSvg from '../../assets/svg/pouch_plain.svg';
import pencilSvg from '../../assets/svg/pencil.svg';

export default makeScene2D(function* (view) {
  view.fill(PALETTE.bgDark);

  // Subtle ambient background glow
  view.add(
    <Rect
      width={1920}
      height={1080}
      fill={PALETTE.bgStudio}
      opacity={0.75}
    />
  );

  // Shop wall, cozy pendant lamps, & wooden display shelf
  const shelfGroup = createRef<Node>();
  view.add(
    <Node ref={shelfGroup}>
      {/* Wall wainscoting */}
      <Rect x={0} y={320} width={1920} height={440} fill={'#091410'} />
      <Line points={[[-960, 100], [960, 100]]} stroke={'rgba(46,229,162,0.18)'} lineWidth={2} />

      {/* Warm coffee shop arched window & pendant lamps */}
      <Rect x={-580} y={-230} width={340} height={260} radius={170} fill={'#0D241C'} stroke={'rgba(46,229,162,0.22)'} lineWidth={3} />
      <Line points={[[-580, -360], [-580, -100]]} stroke={'rgba(46,229,162,0.15)'} lineWidth={2} />
      <Line points={[[-750, -220], [-410, -220]]} stroke={'rgba(46,229,162,0.15)'} lineWidth={2} />

      {/* Display shelf on right-center */}
      <Rect x={260} y={40} width={520} height={24} radius={6} fill={'#7A5633'} stroke={'#52381E'} lineWidth={2} />
      <Rect x={80} y={52} width={16} height={52} fill={'#46301A'} />
      <Rect x={420} y={52} width={16} height={52} fill={'#46301A'} />
    </Node>
  );

  // Owner stands behind the counter
  const owner = createOwnerRig(view, -420, 48, 1.15);

  // Foreground counter (masks owner's legs cleanly)
  const counterFront = createRef<Node>();
  view.add(
    <Node ref={counterFront}>
      <Rect x={-420} y={248} width={640} height={190} radius={12} fill={'#162620'} stroke={'rgba(46,229,162,0.25)'} lineWidth={2} />
      <Rect x={-420} y={156} width={680} height={26} radius={8} fill={'#8A623C'} stroke={'#52381E'} lineWidth={2} />
    </Node>
  );

  // Plain coffee pouch
  const pouch = createRef<Img>();
  view.add(<Img ref={pouch} src={pouchPlainSvg} x={-260} y={24} scale={0.62} />);

  // Pencil resting on counter (picked up at ~6.4s)
  const pencil = createRef<Img>();
  view.add(<Img ref={pencil} src={pencilSvg} x={-160} y={134} rotation={-8} scale={0.72} />);

  // Customer (enters from right)
  const customer = createCustomerRig(view, 1120, 62, 1.12);

  // Captions
  const cap = createCaptionPill(view, 448);

  // ── 0.00s - 2.38s: Owner seals plain coffee pouch and sets it on shelf ─────
  yield* all(
    cap.show("Imagine you're launching a coffee brand.", 0.18),
    owner.armR().rotation(-48, 0.45).to(-20, 0.45),
    owner.armL().rotation(-42, 0.45).to(-22, 0.45),
    pouch().scale(0.65, 0.35).to(0.62, 0.35),
  );

  // Set pouch onto shelf & owner steps back
  yield* all(
    pouch().position([240, -108], 0.95, easeInOutCubic),
    pouch().scale(0.56, 0.95, easeInOutCubic),
    owner.root().position([-500, 48], 1.1, easeOutCubic),
    owner.armR().rotation(-15, 0.6),
  );

  // ── 2.38s - 4.35s: Customer glances along shelf and walks past ────────────
  yield* cap.hide(0.10);
  yield* all(
    cap.show("You've found the perfect blend.", 0.15),
    customer.root().position([420, 62], 1.15, easeOutCubic),
    customer.head().rotation(-6, 0.6),
  );
  // Customer glances at plain pouch, shrugs slightly, walks past
  yield* all(
    customer.head().rotation(8, 0.45).to(0, 0.35),
    customer.armL().rotation(-40, 0.35).to(-25, 0.35),
    customer.root().position([1150, 62], 1.15, easeInOutCubic),
  );

  // ── 4.35s - 6.76s: Hold briefly on owner's thoughtful expression ───────────
  yield* cap.hide(0.10);
  yield* all(
    cap.show("Now, how do you get it into someone's hands?", 0.16),
    owner.eyesNormal!().opacity(0, 0.25),
    owner.eyesThoughtful!().opacity(1, 0.25),
    owner.head().rotation(-7, 0.55, easeInOutCubic),
    owner.armR().rotation(-68, 0.65, easeOutCubic),
  );
  yield* waitFor(1.65);

  // ── 6.76s - 8.00s: Owner picks up pencil -> match cut to studio sketch ────
  yield* all(
    cap.hide(0.12),
    owner.armR().rotation(12, 0.35, easeInOutCubic),
    pencil().position([-330, 88], 0.35, easeInOutCubic),
  );
  // Match cut: pencil zooms and rotates cleanly to center for handoff to Scene 2
  yield* all(
    pencil().position([0, 0], 0.55, easeInOutQuint),
    pencil().rotation(-32, 0.55, easeInOutQuint),
    pencil().scale(2.1, 0.55, easeInOutQuint),
    owner.root().opacity(0, 0.42),
    pouch().opacity(0, 0.42),
    shelfGroup().opacity(0, 0.42),
    counterFront().opacity(0, 0.42),
  );
  yield* waitFor(0.305);
});
