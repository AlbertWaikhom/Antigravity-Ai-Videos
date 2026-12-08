import { makeScene2D, Rect, Img, Txt, Node, Layout } from '@motion-canvas/2d';
import {
  createRef,
  all,
  waitFor,
  easeOutCubic,
  easeInOutCubic,
  easeInOutQuint,
} from '@motion-canvas/core';
import {
  createOwnerRig,
  createSpecialistRig,
  createCaptionPill,
} from '../components/Elements';
import { PALETTE } from '../cues';

import logoPng from '../../assets/screenshots/logo.png';
import servicesCardsPng from '../../assets/screenshots/services_cards.png';
import awardPopupPng from '../../assets/screenshots/award_popup.png';
import pouchPlainSvg from '../../assets/svg/pouch_plain.svg';
import pencilSvg from '../../assets/svg/pencil.svg';
import sketchpadSvg from '../../assets/svg/sketchpad.svg';
import laptopStoreSvg from '../../assets/svg/laptop_store.svg';
import phoneAdSvg from '../../assets/svg/phone_ad.svg';

export default makeScene2D(function* (view) {
  view.fill(PALETTE.bgStudio);

  // Studio wall & framed Creative Vasishtha logo plaque
  const wall = createRef<Node>();
  view.add(
    <Node ref={wall}>
      <Rect x={0} y={-120} width={1920} height={840} fill={'#091712'} />
      {/* Framed original Creative Vasishtha logo on studio wall */}
      <Rect
        x={0}
        y={-315}
        width={420}
        height={128}
        radius={18}
        fill={PALETTE.warmWhite}
        stroke={PALETTE.teal}
        lineWidth={3}
        shadowColor={'rgba(0,0,0,0.45)'}
        shadowBlur={24}
        shadowOffset={[0, 8]}
      >
        <Img src={logoPng} width={356} height={98} />
      </Rect>

      {/* Studio side wall screens featuring supplied service & award screenshots */}
      <Rect
        x={-670}
        y={-280}
        width={330}
        height={178}
        radius={12}
        fill={'#0F211B'}
        stroke={'rgba(46,229,162,0.38)'}
        lineWidth={2}
        clip
      >
        <Img src={servicesCardsPng} width={324} />
      </Rect>
      <Rect
        x={670}
        y={-280}
        width={330}
        height={178}
        radius={12}
        fill={'#0F211B'}
        stroke={'rgba(46,229,162,0.38)'}
        lineWidth={2}
        clip
      >
        <Img src={awardPopupPng} width={324} />
      </Rect>
    </Node>
  );

  // Studio characters positioned behind the studio table
  const owner = createOwnerRig(view, -660, 75, 0.98);
  const designer = createSpecialistRig(view, 'designer', -230, 72, 1.0);
  const developer = createSpecialistRig(view, 'developer', 180, 72, 1.0);
  const marketer = createSpecialistRig(view, 'marketer', 590, 72, 1.0);

  // Studio table foreground
  view.add(
    <Node>
      <Rect
        x={0}
        y={255}
        width={1740}
        height={190}
        radius={16}
        fill={'#12241E'}
        stroke={'rgba(46,229,162,0.35)'}
        lineWidth={2}
      />
      <Rect x={0} y={165} width={1780} height={24} radius={8} fill={'#1B352C'} />
    </Node>
  );

  // Studio props on table
  const pouch = createRef<Img>();
  const sketchpad = createRef<Img>();
  const laptop = createRef<Img>();
  const phone = createRef<Img>();
  const pencil = createRef<Img>();

  view.add(<Img ref={pouch} src={pouchPlainSvg} x={-520} y={76} scale={0.52} />);
  view.add(<Img ref={sketchpad} src={sketchpadSvg} x={-210} y={118} scale={0.68} />);
  view.add(<Img ref={laptop} src={laptopStoreSvg} x={185} y={88} scale={0.44} />);
  view.add(<Img ref={phone} src={phoneAdSvg} x={580} y={96} scale={0.28} />);

  // Incoming match-cut pencil
  view.add(<Img ref={pencil} src={pencilSvg} x={0} y={0} rotation={-32} scale={2.1} />);

  // Discipline badges (Branding, Web Development, Digital Marketing)
  const badgeBrand = createRef<Rect>();
  const badgeWeb = createRef<Rect>();
  const badgeMkt = createRef<Rect>();
  const mkBadge = (ref: typeof badgeBrand, text: string, x: number) => (
    <Rect
      ref={ref}
      x={x}
      y={-155}
      padding={[10, 22]}
      radius={22}
      fill={'rgba(14, 147, 115, 0.25)'}
      stroke={PALETTE.teal}
      lineWidth={2}
      opacity={0}
      layout
    >
      <Txt
        text={text}
        fontFamily={'Segoe UI, Arial, sans-serif'}
        fontWeight={700}
        fontSize={22}
        fill={'#FFFFFF'}
      />
    </Rect>
  );
  view.add(mkBadge(badgeBrand, 'Branding', -230));
  view.add(mkBadge(badgeWeb, 'Web Development', 180));
  view.add(mkBadge(badgeMkt, 'Digital Marketing', 590));

  const cap = createCaptionPill(view, 448);

  // ── 0.00s - 0.70s: Match-cut pencil lands in Designer's sketching hand ────
  yield* all(
    cap.show("We're Creative Vasishtha,\na marketing and advertising agency in Bengaluru.", 0.20),
    pencil().position([-185, 92], 0.65, easeInOutQuint),
    pencil().scale(0.56, 0.65, easeInOutQuint),
    pencil().rotation(-28, 0.65, easeInOutQuint),
    designer.armR().rotation(-42, 0.55),
  );

  // ── 0.70s - 2.60s: Owner slides pouch across table & team looks at each other ─
  yield* all(
    owner.armR().rotation(-8, 0.55, easeOutCubic),
    pouch().position([-355, 76], 1.15, easeInOutCubic),
    owner.head().rotation(8, 0.55),
    designer.head().rotation(-10, 0.65),
    pencil().position([-205, 112], 0.4).to([-180, 104], 0.4),
  );

  // Characters look at & respond to one another
  yield* all(
    designer.head().rotation(10, 0.65),
    developer.head().rotation(-10, 0.65),
    developer.armL().rotation(-38, 0.55),
    marketer.head().rotation(-12, 0.65),
    marketer.armL().rotation(-42, 0.65),
  );
  yield* waitFor(2.15);

  // ── 5.05s - 9.20s: "We bring branding, web development, and digital marketing together." ─
  yield* cap.hide(0.10);
  yield* cap.show('We bring branding, web development,\nand digital marketing together.', 0.16);

  yield* all(
    badgeBrand().opacity(1, 0.32, easeOutCubic),
    badgeBrand().y(-170, 0.32, easeOutCubic),
    designer.armR().rotation(-20, 0.35).to(-45, 0.35),
    pencil().position([-195, 108], 0.35).to([-178, 100], 0.35),
  );
  yield* waitFor(0.45);

  yield* all(
    badgeWeb().opacity(1, 0.32, easeOutCubic),
    badgeWeb().y(-170, 0.32, easeOutCubic),
    developer.head().rotation(4, 0.4),
    developer.armR().rotation(-38, 0.35).to(-18, 0.35),
  );
  yield* waitFor(0.45);

  yield* all(
    badgeMkt().opacity(1, 0.32, easeOutCubic),
    badgeMkt().y(-170, 0.32, easeOutCubic),
    marketer.head().rotation(-4, 0.4),
    marketer.armR().rotation(-50, 0.45),
    owner.head().rotation(4, 0.4),
  );
  yield* waitFor(1.95);

  yield* cap.hide(0.14);
  yield* waitFor(0.32);
});
