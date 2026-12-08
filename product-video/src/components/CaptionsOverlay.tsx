import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { CaptionPhrase } from "../captions";
import { THEME } from "../theme";

interface CaptionsOverlayProps {
  phrases: CaptionPhrase[];
  bottomOffset?: number;
}

export const CaptionsOverlay: React.FC<CaptionsOverlayProps> = ({
  phrases,
  bottomOffset = 42,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const active = phrases.find((p) => t >= p.startSec && t <= p.endSec);
  if (!active) {
    return null;
  }

  const localIn = Math.max(0, t - active.startSec);
  const opacity = interpolate(localIn, [0, 0.14], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        bottom: bottomOffset,
        display: "flex",
        justifyContent: "center",
        pointerEvents: "none",
        zIndex: 40,
      }}
    >
      <div
        style={{
          opacity,
          maxWidth: 1020,
          padding: "14px 28px",
          borderRadius: 999,
          backgroundColor: "rgba(7, 24, 18, 0.90)",
          border: `1.5px solid ${THEME.colors.surfaceBorderDark}`,
          boxShadow: "0 12px 32px rgba(0, 0, 0, 0.36)",
          color: THEME.colors.inkLight,
          fontFamily: THEME.fonts.body,
          fontSize: 28,
          fontWeight: 600,
          lineHeight: 1.35,
          textAlign: "center",
          letterSpacing: "-0.01em",
        }}
      >
        {active.text}
      </div>
    </div>
  );
};
