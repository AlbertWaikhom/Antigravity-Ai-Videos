import React from "react";
import {
  AbsoluteFill,
  Audio,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { ding, mouseClick } from "@remotion/sfx";
import { SCENES_META } from "../captions";
import { CaptionsOverlay } from "../components/CaptionsOverlay";
import { CartoonPresenter } from "../components/CartoonPresenter";
import { MobilePhone } from "../components/DeviceMockups";
import { THEME } from "../theme";

export const FeatureTwoScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const meta = SCENES_META["04-FeatureTwo"];

  const phoneIn = spring({ frame, fps, config: THEME.springs.smooth });
  const scrollOffset = interpolate(frame, [4 * fps, 11 * fps], [0, -170], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const tapFrame = Math.round(14.5 * fps);
  const isTapped = frame >= tapFrame;
  const rippleScale = interpolate(frame, [tapFrame, tapFrame + 18], [0.5, 2.2], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const rippleOpacity = interpolate(frame, [tapFrame, tapFrame + 18], [0.75, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: THEME.colors.bgLight,
        fontFamily: THEME.fonts.display,
        overflow: "hidden",
      }}
    >
      <Audio src={staticFile(meta.audioFile)} />
      {frame >= tapFrame && <Audio src={mouseClick} volume={0.18} />}
      {frame >= tapFrame + 10 && <Audio src={ding} volume={0.14} />}

      {/* Left Column: Feature Callouts */}
      <div
        style={{
          position: "absolute",
          left: 110,
          top: 110,
          width: 660,
          display: "flex",
          flexDirection: "column",
          gap: 24,
        }}
      >
        <div
          style={{
            color: THEME.colors.emeraldDeep,
            fontSize: 18,
            fontWeight: 700,
            letterSpacing: "0.06em",
            textTransform: "uppercase",
          }}
        >
          Feature 02 • Mobile-First Storefront
        </div>
        <div
          style={{
            color: THEME.colors.inkDark,
            fontSize: 54,
            fontWeight: 800,
            lineHeight: 1.08,
            letterSpacing: "-0.025em",
          }}
        >
          Built for the{" "}
          <span style={{ color: THEME.colors.emeraldDeep }}>Thumb Zone</span>
        </div>
        <div style={{ fontSize: 24, color: THEME.colors.inkMuted, lineHeight: 1.5 }}>
          Most buyers discover your brand on mobile. Every product detail, roast badge, and
          checkout action is legible without pinching or zooming.
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 16, marginTop: 8 }}>
          {[
            { metric: "0.8s", label: "First Contentful Paint on 4G" },
            { metric: "1-Tap", label: "Sticky Thumb-Zone Checkout" },
            { metric: "100%", label: "Readable Product Hierarchy" },
          ].map((item, idx) => {
            const cardIn = spring({
              frame: Math.max(0, frame - (idx * 16 + 20)),
              fps,
              config: THEME.springs.snappy,
            });
            return (
              <div
                key={item.label}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 20,
                  padding: "18px 24px",
                  borderRadius: 18,
                  backgroundColor: "#FFFFFF",
                  border: `1px solid ${THEME.colors.surfaceBorderLight}`,
                  boxShadow: "0 10px 26px rgba(15, 23, 42, 0.06)",
                  opacity: cardIn,
                  translate: `${interpolate(cardIn, [0, 1], [-24, 0])}px 0px`,
                }}
              >
                <div
                  style={{
                    minWidth: 96,
                    fontSize: 30,
                    fontWeight: 800,
                    color: THEME.colors.emeraldDeep,
                  }}
                >
                  {item.metric}
                </div>
                <div style={{ fontSize: 22, fontWeight: 600, color: THEME.colors.inkDark }}>
                  {item.label}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Right-Center: Straight-on crisp Mobile Phone Close-up */}
      <div
        style={{
          position: "absolute",
          right: 260,
          top: 72,
          scale: interpolate(phoneIn, [0, 1], [0.92, 1.04]),
          opacity: phoneIn,
        }}
      >
        <MobilePhone width={430} height={850} perspective="flat">
          <div
            style={{
              width: "100%",
              height: "100%",
              backgroundColor: "#FFFFFF",
              display: "flex",
              flexDirection: "column",
              position: "relative",
            }}
          >
            {/* Mobile Top Header */}
            <div
              style={{
                padding: "52px 24px 14px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                borderBottom: "1px solid #E2E8F0",
                backgroundColor: "#FFFFFF",
                zIndex: 5,
              }}
            >
              <span style={{ fontSize: 18, fontWeight: 800, color: "#0F172A" }}>
                KAVERI ROAST
              </span>
              <span
                style={{
                  fontSize: 14,
                  fontWeight: 700,
                  color: THEME.colors.emeraldDeep,
                  backgroundColor: "#E6F7F0",
                  padding: "6px 12px",
                  borderRadius: 999,
                }}
              >
                Bag ({isTapped ? "1" : "0"})
              </span>
            </div>

            {/* Scrollable Product Card Body */}
            <div style={{ flex: 1, overflow: "hidden", padding: "18px 24px" }}>
              <div style={{ translate: `0px ${scrollOffset}px` }}>
                {/* Product Hero Card */}
                <div
                  style={{
                    borderRadius: 22,
                    background: "linear-gradient(155deg, #071812, #0B241B)",
                    padding: 24,
                    color: "#FFFFFF",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                  }}
                >
                  <div
                    style={{
                      width: 140,
                      height: 182,
                      borderRadius: 16,
                      background: "linear-gradient(160deg, #F3E5D0, #E0C7A3)",
                      color: "#0F172A",
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      justifyContent: "center",
                      boxShadow: "0 16px 32px rgba(0,0,0,0.35)",
                    }}
                  >
                    <div
                      style={{
                        width: 38,
                        height: 38,
                        borderRadius: "50%",
                        backgroundColor: "#047857",
                        marginBottom: 8,
                      }}
                    />
                    <div style={{ fontSize: 18, fontWeight: 900 }}>KAVERI</div>
                    <div style={{ fontSize: 12, fontWeight: 700, color: "#475569" }}>
                      CHIKMAGALUR
                    </div>
                  </div>
                  <div style={{ marginTop: 14, fontSize: 14, color: THEME.colors.emeraldBright, fontWeight: 700 }}>
                    ★ 4.9 (420+ Verified Reviews)
                  </div>
                </div>

                {/* Readable Price & Details */}
                <div style={{ marginTop: 18 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                    <div style={{ fontSize: 26, fontWeight: 800, color: "#0F172A" }}>
                      Estate Reserve
                    </div>
                    <div style={{ fontSize: 28, fontWeight: 900, color: THEME.colors.emeraldDeep }}>
                      ₹499
                    </div>
                  </div>
                  <div style={{ fontSize: 16, color: "#475569", marginTop: 6 }}>
                    Medium-Dark Roast • 250g Whole Bean
                  </div>

                  {/* Tasting Notes */}
                  <div style={{ display: "flex", gap: 8, marginTop: 14 }}>
                    {["Dark Cocoa", "Hazelnut", "Caramel"].map((note) => (
                      <span
                        key={note}
                        style={{
                          padding: "6px 12px",
                          borderRadius: 999,
                          backgroundColor: "#F1F5F9",
                          color: "#334155",
                          fontSize: 14,
                          fontWeight: 600,
                        }}
                      >
                        {note}
                      </span>
                    ))}
                  </div>

                  {/* Grind Selector */}
                  <div style={{ marginTop: 18 }}>
                    <div style={{ fontSize: 14, fontWeight: 700, color: "#0F172A", marginBottom: 8 }}>
                      Select Grind
                    </div>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                      <div
                        style={{
                          padding: "12px",
                          borderRadius: 12,
                          border: `2px solid ${THEME.colors.emeraldDeep}`,
                          backgroundColor: "#E6F7F0",
                          color: THEME.colors.emeraldDeep,
                          fontSize: 15,
                          fontWeight: 700,
                          textAlign: "center",
                        }}
                      >
                        Whole Bean
                      </div>
                      <div
                        style={{
                          padding: "12px",
                          borderRadius: 12,
                          border: "1px solid #CBD5E1",
                          color: "#475569",
                          fontSize: 15,
                          fontWeight: 600,
                          textAlign: "center",
                        }}
                      >
                        Pour Over
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Sticky Thumb-Zone Checkout Bar */}
            <div
              style={{
                padding: "16px 24px 26px",
                borderTop: "1px solid #E2E8F0",
                backgroundColor: "#FFFFFF",
                position: "relative",
              }}
            >
              <div
                style={{
                  backgroundColor: isTapped ? "#047857" : THEME.colors.emerald,
                  color: isTapped ? "#FFFFFF" : "#042419",
                  borderRadius: 16,
                  padding: "18px 20px",
                  textAlign: "center",
                  fontSize: 20,
                  fontWeight: 800,
                  boxShadow: "0 10px 24px rgba(16, 185, 129, 0.35)",
                }}
              >
                {isTapped ? "✓ Added! Express Checkout →" : "Buy Now — ₹499"}
              </div>

              {isTapped && (
                <div
                  style={{
                    position: "absolute",
                    left: "50%",
                    top: "48%",
                    width: 64,
                    height: 64,
                    marginLeft: -32,
                    marginTop: -32,
                    borderRadius: "50%",
                    border: `4px solid ${THEME.colors.amber}`,
                    scale: rippleScale,
                    opacity: rippleOpacity,
                    pointerEvents: "none",
                  }}
                />
              )}
            </div>
          </div>
        </MobilePhone>
      </div>

      {/* Presenter PIP bottom-left */}
      <div style={{ position: "absolute", left: 48, bottom: 44, zIndex: 35 }}>
        <CartoonPresenter audioFile={meta.audioFile} pose="explain" variant="pip" />
      </div>

      <CaptionsOverlay phrases={meta.phrases} />
    </AbsoluteFill>
  );
};
