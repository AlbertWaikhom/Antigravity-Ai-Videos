import React from "react";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { SCENES_META, TRANSITION_DURATION_FRAMES } from "./captions";
import { HookScene } from "./scenes/01-Hook";
import { OverviewScene } from "./scenes/02-Overview";
import { FeatureOneScene } from "./scenes/03-FeatureOne";
import { FeatureTwoScene } from "./scenes/04-FeatureTwo";
import { FeatureThreeAndBenefitsScene } from "./scenes/05-FeatureThreeAndBenefits";
import { OutroScene } from "./scenes/06-Outro";

const transitionTiming = linearTiming({
  durationInFrames: TRANSITION_DURATION_FRAMES,
});

export const MainVideo: React.FC = () => {
  return (
    <TransitionSeries>
      <TransitionSeries.Sequence
        durationInFrames={SCENES_META["01-Hook"].durationInFrames}
      >
        <HookScene />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition
        presentation={fade()}
        timing={transitionTiming}
      />

      <TransitionSeries.Sequence
        durationInFrames={SCENES_META["02-Overview"].durationInFrames}
      >
        <OverviewScene />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition
        presentation={fade()}
        timing={transitionTiming}
      />

      <TransitionSeries.Sequence
        durationInFrames={SCENES_META["03-FeatureOne"].durationInFrames}
      >
        <FeatureOneScene />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition
        presentation={fade()}
        timing={transitionTiming}
      />

      <TransitionSeries.Sequence
        durationInFrames={SCENES_META["04-FeatureTwo"].durationInFrames}
      >
        <FeatureTwoScene />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition
        presentation={fade()}
        timing={transitionTiming}
      />

      <TransitionSeries.Sequence
        durationInFrames={
          SCENES_META["05-FeatureThreeAndBenefits"].durationInFrames
        }
      >
        <FeatureThreeAndBenefitsScene />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition
        presentation={fade()}
        timing={transitionTiming}
      />

      <TransitionSeries.Sequence
        durationInFrames={SCENES_META["06-Outro"].durationInFrames}
      >
        <OutroScene />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  );
};
