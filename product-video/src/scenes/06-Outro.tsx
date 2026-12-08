import React from "react";
import {
  AbsoluteFill,
  Audio,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { ding } from "@remotion/sfx";
import { SCENES_META } from "../captions";
import { CaptionsOverlay } from "../components/CaptionsOverlay";
import { CartoonPresenter } from "../components/CartoonPresenter";
import { DesktopBrowser } from "../components/DeviceMockups";
import { THEME } from "../theme";

export const OutroScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const meta = SCENES_META["06-Outro"];

  const reveal = spring({ frame, fps, config: THEME.springs.smooth });
  const ctaPulse = 1 + Math.sin((frame / fps) * 3.5) * 0.025;

  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(circle at 24% 24%, ${THEME.colors.bgDeep} 0%, ${THEME.colors.bgDark} 78%)`,
        fontFamily: THEME.fonts.display,
        overflow: "hidden",
      }}
    >
      <Audio src={staticFile(meta.audioFile)} />
      <Audio src={ding} volume={0.16} />

      {/* Presenter back in the main frame on center-left */}
      <div
        style={{
          position: "absolute",
          left: 110,
          bottom: 130,
          opacity: reveal,
          scale: interpolate(reveal, [0, 1], [0.92, 1]),
        }}
      >
        <CartoonPresenter
          audioFile={meta.audioFile}
          pose="pointRight"
          variant="hero"
          scale={1.32}
        />
      </div>

      {/* Right side: Clear, readable CTA & Contact Card */}
      <div
        style={{
          position: "absolute",
          right: THEME.spacing.safeX,
          top: 96,
          width: 1060,
          display: "flex",
          flexDirection: "column",
          gap: 24,
          opacity: reveal,
          translate: `0px ${interpolate(reveal, [0, 1], [32, 0])}px`,
        }}
      >
        {/* Logo + Headline */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              backgroundColor: "#FFFFFF",
              padding: "14px 26px",
              borderRadius: 18,
              boxShadow: "0 16px 36px rgba(0,0,0,0.3)",
            }}
          >
            <Img
              src={staticFile("images/cv_logo_full.png")}
              style={{ height: 54, width: "auto" }}
            />
          </div>
          <div
            style={{
              padding: "10px 22px",
              borderRadius: 999,
              backgroundColor: "rgba(16, 185, 129, 0.16)",
              border: `1px solid ${THEME.colors.emeraldBright}`,
              color: THEME.colors.emeraldBright,
              fontSize: 20,
              fontWeight: 700,
            }}
          >
            Bengaluru • Global Delivery
          </div>
        </div>

        <div
          style={{
            fontSize: 58,
            fontWeight: 800,
            color: "#FFFFFF",
            lineHeight: 1.08,
            letterSpacing: "-0.025em",
          }}
        >
          Ready to Build Something Unforgettable?
        </div>

        {/* URL + Contact Info Strip */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1.35fr 1fr",
            gap: 22,
          }}
        >
          <div
            style={{
              padding: 28,
              borderRadius: 24,
              backgroundColor: "rgba(255,255,255,0.07)",
              border: `1.5px solid ${THEME.colors.emeraldBright}`,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              gap: 16,
            }}
          >
            <div>
              <div style={{ fontSize: 16, fontWeight: 700, color: THEME.colors.emeraldBright }}>
                EXPLORE THE WORK BOARD
              </div>
              <div style={{ fontSize: 38, fontWeight: 900, color: "#FFFFFF", marginTop: 4 }}>
                creativevasishtha.com
              </div>
            </div>

            <div
              style={{
                scale: ctaPulse,
                padding: "16px 24px",
                borderRadius: 16,
                backgroundColor: THEME.colors.emerald,
                color: "#042419",
                fontSize: 24,
                fontWeight: 800,
                textAlign: "center",
              }}
            >
              Book Consultation →
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 6, fontSize: 21, color: "#E2E8F0" }}>
              <div>WhatsApp: <strong style={{ color: "#FFFFFF" }}>+91 95131 11987</strong></div>
              <div>Email: <strong style={{ color: "#FFFFFF" }}>info@creativevasishtha.com</strong></div>
            </div>
          </div>

          <DesktopBrowser
            url="creativevasishtha.com/book"
            width={440}
            height={320}
            perspective="angledRight"
          >
            <Img
              src={staticFile("images/booking_popup.png")}
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
          </DesktopBrowser>
        </div>
      </div>

      {/* Captions elevated cleanly at bottom=30 */}
      <CaptionsOverlay phrases={meta.phrases} bottomOffset={30} />
    </AbsoluteFill>
  );
};
