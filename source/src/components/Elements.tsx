import {
  Node,
  Img,
  Rect,
  Txt,
  Circle,
  Line,
  Layout,
} from '@motion-canvas/2d';
import {
  createRef,
  Reference,
  all,
  tween,
  easeOutCubic,
  easeInOutCubic,
} from '@motion-canvas/core';
import { PALETTE } from '../cues';

import ownerTorsoSvg from '../../assets/svg/owner_torso.svg';
import ownerHeadSvg from '../../assets/svg/owner_head.svg';
import ownerEyesNormalSvg from '../../assets/svg/owner_eyes_normal.svg';
import ownerEyesThoughtfulSvg from '../../assets/svg/owner_eyes_thoughtful.svg';
import ownerArmSvg from '../../assets/svg/owner_arm.svg';

import customerTorsoSvg from '../../assets/svg/customer_torso.svg';
import customerHeadSvg from '../../assets/svg/customer_head.svg';
import customerArmSvg from '../../assets/svg/customer_arm.svg';

import designerTorsoSvg from '../../assets/svg/designer_torso.svg';
import designerHeadSvg from '../../assets/svg/designer_head.svg';
import designerArmSvg from '../../assets/svg/designer_arm.svg';

import developerTorsoSvg from '../../assets/svg/developer_torso.svg';
import developerHeadSvg from '../../assets/svg/developer_head.svg';
import developerArmSvg from '../../assets/svg/developer_arm.svg';

import marketerTorsoSvg from '../../assets/svg/marketer_torso.svg';
import marketerHeadSvg from '../../assets/svg/marketer_head.svg';
import marketerArmSvg from '../../assets/svg/marketer_arm.svg';

export interface CharacterRefs {
  root: Reference<Node>;
  head: Reference<Node>;
  armL: Reference<Node>;
  armR: Reference<Node>;
  eyesNormal?: Reference<Img>;
  eyesThoughtful?: Reference<Img>;
}

export function createOwnerRig(parent: Node, x = 0, y = 0, scale = 1): CharacterRefs {
  const root = createRef<Node>();
  const head = createRef<Node>();
  const armL = createRef<Node>();
  const armR = createRef<Node>();
  const eyesNormal = createRef<Img>();
  const eyesThoughtful = createRef<Img>();

  parent.add(
    <Node ref={root} x={x} y={y} scale={scale}>
      <Node ref={armL} x={-52} y={-28} scaleX={-1} rotation={-25}>
        <Img src={ownerArmSvg} x={40} y={0} />
      </Node>
      <Img src={ownerTorsoSvg} x={0} y={55} />
      <Node ref={head} x={0} y={-105}>
        <Img src={ownerHeadSvg} x={0} y={0} />
        <Img ref={eyesNormal} src={ownerEyesNormalSvg} x={0} y={-8} opacity={1} />
        <Img ref={eyesThoughtful} src={ownerEyesThoughtfulSvg} x={0} y={-8} opacity={0} />
      </Node>
      <Node ref={armR} x={52} y={-28} rotation={-25}>
        <Img src={ownerArmSvg} x={40} y={0} />
      </Node>
    </Node>
  );

  return { root, head, armL, armR, eyesNormal, eyesThoughtful };
}

export function createCustomerRig(parent: Node, x = 0, y = 0, scale = 1): CharacterRefs {
  const root = createRef<Node>();
  const head = createRef<Node>();
  const armL = createRef<Node>();
  const armR = createRef<Node>();

  parent.add(
    <Node ref={root} x={x} y={y} scale={scale}>
      <Node ref={armL} x={-46} y={-28} scaleX={-1} rotation={-25}>
        <Img src={customerArmSvg} x={36} y={0} />
      </Node>
      <Img src={customerTorsoSvg} x={0} y={55} />
      <Node ref={head} x={0} y={-102}>
        <Img src={customerHeadSvg} x={0} y={0} />
      </Node>
      <Node ref={armR} x={46} y={-28} rotation={20}>
        <Img src={customerArmSvg} x={36} y={0} />
      </Node>
    </Node>
  );

  return { root, head, armL, armR };
}

export function createSpecialistRig(
  parent: Node,
  role: 'designer' | 'developer' | 'marketer',
  x = 0,
  y = 0,
  scale = 1,
): CharacterRefs {
  const root = createRef<Node>();
  const head = createRef<Node>();
  const armL = createRef<Node>();
  const armR = createRef<Node>();

  const assets = {
    designer: { torso: designerTorsoSvg, head: designerHeadSvg, arm: designerArmSvg },
    developer: { torso: developerTorsoSvg, head: developerHeadSvg, arm: developerArmSvg },
    marketer: { torso: marketerTorsoSvg, head: marketerHeadSvg, arm: marketerArmSvg },
  }[role];

  parent.add(
    <Node ref={root} x={x} y={y} scale={scale}>
      <Node ref={armL} x={-52} y={-18} scaleX={-1} rotation={-22}>
        <Img src={assets.arm} x={38} y={0} />
      </Node>
      <Img src={assets.torso} x={0} y={40} />
      <Node ref={head} x={0} y={-95}>
        <Img src={assets.head} x={0} y={0} />
      </Node>
      <Node ref={armR} x={52} y={-18} rotation={-18}>
        <Img src={assets.arm} x={38} y={0} />
      </Node>
    </Node>
  );

  return { root, head, armL, armR };
}

export function createCaptionPill(parent: Node, y = 452) {
  const box = createRef<Rect>();
  const label = createRef<Txt>();

  parent.add(
    <Rect
      ref={box}
      x={0}
      y={y}
      padding={[14, 30]}
      radius={16}
      fill={'rgba(7, 17, 14, 0.90)'}
      stroke={'rgba(46, 229, 162, 0.55)'}
      lineWidth={2}
      opacity={0}
      layout
      justifyContent={'center'}
      alignItems={'center'}
    >
      <Txt
        ref={label}
        text={''}
        fontFamily={'Segoe UI, Arial, sans-serif'}
        fontWeight={600}
        fontSize={30}
        fill={'#FFFFFF'}
        textAlign={'center'}
      />
    </Rect>
  );

  return {
    box,
    label,
    *show(text: string, fadeIn = 0.16) {
      label().text(text);
      yield* box().opacity(1, fadeIn, easeOutCubic);
    },
    *hide(fadeOut = 0.12) {
      yield* box().opacity(0, fadeOut, easeInOutCubic);
    },
  };
}

export function createCursorAndRipple(parent: Node, startX = 200, startY = 180) {
  const cursor = createRef<Node>();
  const ripple = createRef<Circle>();

  parent.add(
    <Node x={0} y={0}>
      <Circle
        ref={ripple}
        x={startX}
        y={startY}
        size={18}
        stroke={PALETTE.teal}
        lineWidth={4}
        fill={'rgba(46, 229, 162, 0.20)'}
        opacity={0}
      />
      <Node ref={cursor} x={startX} y={startY} opacity={0}>
        <Line
          points={[
            [0, 0],
            [0, 34],
            [9, 26],
            [16, 40],
            [22, 37],
            [15, 23],
            [26, 23],
            [0, 0],
          ]}
          closed
          fill={'#FFFFFF'}
          stroke={PALETTE.charcoal}
          lineWidth={2.5}
          shadowColor={'rgba(0,0,0,0.45)'}
          shadowBlur={8}
          shadowOffset={[2, 3]}
        />
      </Node>
    </Node>
  );

  return {
    cursor,
    ripple,
    *clickAt(x: number, y: number, moveDur = 0.65) {
      yield* cursor().opacity(1, 0.15);
      yield* cursor().position([x, y], moveDur, easeInOutCubic);
      ripple().position([x, y]);
      ripple().size(14);
      ripple().opacity(0.95);
      yield* all(
        cursor().scale(0.84, 0.08).to(1.0, 0.12),
        ripple().size(96, 0.42, easeOutCubic),
        ripple().opacity(0, 0.42, easeOutCubic),
      );
    },
  };
}

export function createBrowserFrame(parent: Node, width = 1680, height = 761, y = -45) {
  const frame = createRef<Rect>();
  const viewport = createRef<Rect>();

  parent.add(
    <Rect
      ref={frame}
      x={0}
      y={y}
      width={width + 8}
      height={height + 44}
      radius={20}
      fill={'#0B1612'}
      stroke={'rgba(46, 229, 162, 0.40)'}
      lineWidth={2}
      shadowColor={'rgba(0,0,0,0.55)'}
      shadowBlur={28}
      shadowOffset={[0, 12]}
    >
      {/* Sleek stationary browser chrome */}
      <Layout x={0} y={-(height / 2 + 2)} width={width - 40} height={36} layout alignItems={'center'} gap={10}>
        <Circle size={12} fill={'#EF4444'} />
        <Circle size={12} fill={'#F59E0B'} />
        <Circle size={12} fill={'#10B981'} />
        <Rect
          marginLeft={16}
          padding={[4, 18]}
          radius={8}
          fill={'rgba(255,255,255,0.06)'}
          layout
          alignItems={'center'}
        >
          <Txt
            text={'https://creativevasishtha.com'}
            fontFamily={'Segoe UI, Arial, sans-serif'}
            fontSize={15}
            fontWeight={500}
            fill={'#94A3B8'}
          />
        </Rect>
      </Layout>
      <Rect
        ref={viewport}
        x={0}
        y={18}
        width={width}
        height={height}
        radius={12}
        clip
        fill={'#060B09'}
      />
    </Rect>
  );

  return { frame, viewport };
}
