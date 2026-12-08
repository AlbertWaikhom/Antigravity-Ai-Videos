import React from "react";
import { interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { useAudioData, visualizeAudioWaveform } from "@remotion/media-utils";
import { THEME } from "../theme";

export type PresenterPose = "wave" | "explain" | "pointRight" | "celebrate";

interface CartoonPresenterProps {
  audioFile: string;
  pose?: PresenterPose;
  variant?: "hero" | "pip";
  scale?: number;
}

const average = (vals: number[]) =>
  vals.length === 0 ? 0 : vals.reduce((acc, v) => acc + v, 0) / vals.length;

export const CartoonPresenter: React.FC<CartoonPresenterProps> = ({
  audioFile,
  pose = "explain",
  variant = "hero",
  scale = 1,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const audioData = useAudioData(staticFile(audioFile));

  // Smooth mouth openness over a tiny 3-frame window; closed when silent
  let mouthEnergy = 0;
  if (audioData) {
    const samples = [Math.max(0, frame - 1), frame, frame + 1].map((f) => {
      const wave = visualizeAudioWaveform({
        fps,
        frame: f,
        audioData,
        numberOfSamples: 32,
        windowInSeconds: 1 / fps,
      });
      const rms = Math.sqrt(average(wave.map((v) => v * v)));
      return rms;
    });
    const smoothed = average(samples);
    mouthEnergy = smoothed < 0.028 ? 0 : Math.min(1, (smoothed - 0.028) * 6.5);
  }

  // Natural blink every ~3.5s (105 frames)
  const blinkCycle = frame % 108;
  const eyeScaleY =
    blinkCycle >= 100 && blinkCycle <= 105
      ? interpolate(blinkCycle, [100, 102.5, 105], [1, 0.08, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 1;

  // Gentle breathing & head motion
  const breatheY = Math.sin((frame / fps) * 2.1) * 3.5;
  const headTilt = Math.sin((frame / fps) * 1.4) * 2.2;

  // Pose-driven arm angles (outward from body)
  const waveAngle =
    pose === "wave" ? 132 + Math.sin((frame / fps) * 7.5) * 16 : pose === "celebrate" ? 142 : 16;
  const rightArmAngle =
    pose === "pointRight"
      ? -74 + Math.sin((frame / fps) * 3) * 4
      : pose === "celebrate"
        ? -135 + Math.sin((frame / fps) * 6) * 8
        : pose === "explain"
          ? -32 + Math.sin((frame / fps) * 3.5) * 8
          : -14;

  const mouthHeight = interpolate(mouthEnergy, [0, 1], [2.5, 16]);
  const mouthWidth = interpolate(mouthEnergy, [0, 1], [20, 24]);

  const svgContent = (
    <svg
      viewBox="0 0 280 340"
      width="100%"
      height="100%"
      style={{ overflow: "visible" }}
    >
      <defs>
        <linearGradient id="cvJacket" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#10B981" />
          <stop offset="100%" stopColor="#047857" />
        </linearGradient>
        <linearGradient id="cvSkin" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F5C6A5" />
          <stop offset="100%" stopColor="#E6AE89" />
        </linearGradient>
        <linearGradient id="cvHair" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#1E293B" />
          <stop offset="100%" stopColor="#0F172A" />
        </linearGradient>
      </defs>

      {/* Soft ground shadow in hero mode */}
      {variant === "hero" && (
        <ellipse cx="140" cy="328" rx="74" ry="11" fill="rgba(0,0,0,0.22)" />
      )}

      {/* Torso + Arms group with breathing */}
      <g transform={`translate(0, ${breatheY})`}>
        {/* Left arm */}
        <g transform={`translate(84, 212) rotate(${waveAngle})`}>
          <rect x="-12" y="0" width="24" height="72" rx="12" fill="url(#cvJacket)" />
          <circle cx="0" cy="76" r="12" fill="url(#cvSkin)" />
        </g>

        {/* Right arm */}
        <g transform={`translate(196, 212) rotate(${rightArmAngle})`}>
          <rect x="-12" y="0" width="24" height="74" rx="12" fill="url(#cvJacket)" />
          <circle cx="0" cy="78" r="12" fill="url(#cvSkin)" />
        </g>

        {/* Jacket / Torso */}
        <path
          d="M78 212 C78 188, 202 188, 202 212 L212 318 C212 324, 68 324, 68 318 Z"
          fill="url(#cvJacket)"
        />
        {/* Crisp white inner shirt V-neck */}
        <path d="M118 196 L140 242 L162 196 Z" fill="#FFFFFF" />
        {/* Emerald wing studio lapel badge */}
        <circle cx="174" cy="236" r="11" fill="#071812" stroke="#34D399" strokeWidth="2" />
        <path d="M170 236 L174 232 L178 236 L174 240 Z" fill="#34D399" />

        {/* Neck */}
        <rect x="125" y="166" width="30" height="32" rx="10" fill="url(#cvSkin)" />
      </g>

      {/* Head group with subtle tilt */}
      <g transform={`translate(140, 120) rotate(${headTilt}) translate(-140, -120)`}>
        {/* Back hair */}
        <ellipse cx="140" cy="96" rx="64" ry="62" fill="url(#cvHair)" />
        <path
          d="M76 96 C72 155, 84 180, 102 186 L178 186 C196 180, 208 155, 204 96 Z"
          fill="url(#cvHair)"
        />

        {/* Ears */}
        <circle cx="84" cy="122" r="11" fill="#E6AE89" />
        <circle cx="196" cy="122" r="11" fill="#E6AE89" />

        {/* Face */}
        <rect x="88" y="64" width="104" height="114" rx="50" fill="url(#cvSkin)" />

        {/* Front swept hair bangs */}
        <path
          d="M84 102 C86 58, 128 46, 166 56 C190 62, 198 84, 196 102 C178 82, 146 78, 114 90 C98 96, 90 100, 84 102 Z"
          fill="url(#cvHair)"
        />

        {/* Eyebrows */}
        <path
          d="M106 98 Q118 92 128 97"
          fill="none"
          stroke="#0F172A"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        <path
          d="M152 97 Q162 92 174 98"
          fill="none"
          stroke="#0F172A"
          strokeWidth="3.5"
          strokeLinecap="round"
        />

        {/* Eyes with blink scaleY */}
        <g transform={`translate(117, 114) scale(1, ${eyeScaleY})`}>
          <ellipse cx="0" cy="0" rx="7.5" ry="9" fill="#0F172A" />
          <circle cx="2.5" cy="-3" r="2.6" fill="#FFFFFF" />
        </g>
        <g transform={`translate(163, 114) scale(1, ${eyeScaleY})`}>
          <ellipse cx="0" cy="0" rx="7.5" ry="9" fill="#0F172A" />
          <circle cx="2.5" cy="-3" r="2.6" fill="#FFFFFF" />
        </g>

        {/* Subtle nose & warm cheek blush */}
        <path
          d="M140 116 L136 132 L143 134"
          fill="none"
          stroke="#C98A63"
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <ellipse cx="105" cy="134" rx="9" ry="5" fill="rgba(239, 108, 87, 0.22)" />
        <ellipse cx="175" cy="134" rx="9" ry="5" fill="rgba(239, 108, 87, 0.22)" />

        {/* Audio-driven mouth */}
        {mouthEnergy === 0 ? (
          <path
            d="M127 149 Q140 157 153 149"
            fill="none"
            stroke="#7C2D12"
            strokeWidth="3.4"
            strokeLinecap="round"
          />
        ) : (
          <g>
            <rect
              x={140 - mouthWidth / 2}
              y={149 - mouthHeight / 2}
              width={mouthWidth}
              height={mouthHeight}
              rx={mouthHeight / 2}
              fill="#7C2D12"
            />
            {mouthHeight > 7 && (
              <rect
                x={140 - mouthWidth / 2 + 4}
                y={149 - mouthHeight / 2 + 1.5}
                width={mouthWidth - 8}
                height={3.5}
                rx={2}
                fill="#FFFFFF"
              />
            )}
          </g>
        )}
      </g>
    </svg>
  );

  if (variant === "pip") {
    return (
      <div
        style={{
          width: 176 * scale,
          height: 176 * scale,
          borderRadius: "50%",
          background: `radial-gradient(circle at 30% 25%, ${THEME.colors.bgDeep}, ${THEME.colors.bgDark})`,
          border: `4px solid ${THEME.colors.emeraldBright}`,
          boxShadow: "0 18px 45px rgba(0, 0, 0, 0.42)",
          overflow: "hidden",
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "center",
          paddingTop: 18 * scale,
        }}
      >
        <div style={{ width: "96%", height: "118%", translate: "0px 18px" }}>
          {svgContent}
        </div>
      </div>
    );
  }

  return (
    <div style={{ width: 340 * scale, height: 420 * scale }}>
      {svgContent}
    </div>
  );
};
