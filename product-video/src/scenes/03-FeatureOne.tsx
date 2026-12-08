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
import { mouseClick, uiSwitch } from "@remotion/sfx";
import { SCENES_META } from "../captions";
import { CaptionsOverlay } from "../components/CaptionsOverlay";
import { CartoonPresenter } from "../components/CartoonPresenter";
import { DesktopBrowser } from "../components/DeviceMockups";
import { THEME } from "../theme";

export const FeatureOneScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const meta = SCENES_META["03-FeatureOne"];

  const clickFrame = Math.round(5.5 * fps);
  const zoomFrame = Math.round(9.5 * fps);
  const isSelected = frame >= clickFrame;
  const zoomProgress = spring({
    frame: Math.max(0, frame - zoomFrame),
    fps,
    config: THEME.springs.smooth,
  });

  // Animated cursor moves to "Brand & Visuals" tab before clickFrame
  const cursorX = interpolate(frame, [2 * fps, clickFrame], [880, 595], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const cursorY = interpolate(frame, [2 * fps, clickFrame], [440, 128], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: THEME.colors.bgDark,
        fontFamily: THEME.fonts.display,
        overflow: "hidden",
      }}
    >
      <Audio src={staticFile(meta.audioFile)} />
      <Audio src={mouseClick} volume={0.18} trimBefore={0} />
      {frame >= zoomFrame && <Audio src={uiSwitch} volume={0.16} />}

      {/* Top section badge */}
      <div
        style={{
          position: "absolute",
          top: 42,
          left: THEME.spacing.safeX,
          right: THEME.spacing.safeX,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <div>
          <div
            style={{
              color: THEME.colors.emeraldBright,
              fontSize: 18,
              fontWeight: 700,
              letterSpacing: "0.06em",
              textTransform: "uppercase",
            }}
          >
            Feature 01 • Brand & Visuals Work Board
          </div>
          <div
            style={{
              color: THEME.colors.inkLight,
              fontSize: 44,
              fontWeight: 800,
              marginTop: 4,
            }}
          >
            Inspect Packaging, A+ & Typography Side by Side
          </div>
        </div>
      </div>

      {/* Straight-on readable Desktop Browser */}
      <div
        style={{
          position: "absolute",
          top: 162,
          left: "50%",
          transform: "translateX(-50%)",
        }}
      >
        <DesktopBrowser
          url="creativevasishtha.com/portfolio?filter=brand-visuals"
          width={1420}
          height={740}
          perspective="flat"
        >
          <div
            style={{
              width: "100%",
              height: "100%",
              backgroundColor: "#F8FAFC",
              position: "relative",
              padding: "28px 36px",
              display: "flex",
              flexDirection: "column",
              gap: 24,
            }}
          >
            {/* Interactive Filter Tabs */}
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <Img
                src={staticFile("images/cv_logo_full.png")}
                style={{ height: 42, width: "auto" }}
              />
              <div style={{ display: "flex", gap: 12 }}>
                {["All Work", "Web & Tech", "Brand & Visuals", "Performance"].map((tab) => {
                  const active =
                    (tab === "Brand & Visuals" && isSelected) ||
                    (tab === "All Work" && !isSelected);
                  return (
                    <div
                      key={tab}
                      style={{
                        padding: "10px 22px",
                        borderRadius: 999,
                        fontSize: 18,
                        fontWeight: 700,
                        backgroundColor: active ? THEME.colors.emeraldDeep : "#E2E8F0",
                        color: active ? "#FFFFFF" : THEME.colors.inkDark,
                        boxShadow: active ? "0 6px 18px rgba(4, 120, 87, 0.28)" : "none",
                      }}
                    >
                      {tab}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Content area: Workboard screenshot before click, Kaveri Roast zoom after */}
            {!isSelected ? (
              <div style={{ flex: 1, borderRadius: 16, overflow: "hidden", border: "1px solid #E2E8F0" }}>
                <Img
                  src={staticFile("images/portfolio_workboard.png")}
                  style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top" }}
                />
              </div>
            ) : (
              <div
                style={{
                  flex: 1,
                  display: "grid",
                  gridTemplateColumns: "1fr 1.25fr",
                  gap: 28,
                  alignItems: "center",
                  scale: interpolate(zoomProgress, [0, 1], [0.97, 1.02]),
                }}
              >
                {/* Before -> After Pouch Card */}
                <div
                  style={{
                    height: "100%",
                    borderRadius: 22,
                    backgroundColor: "#FFFFFF",
                    border: "1px solid rgba(15, 23, 42, 0.10)",
                    padding: 28,
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    boxShadow: "0 16px 36px rgba(15, 23, 42, 0.08)",
                  }}
                >
                  <div style={{ fontSize: 16, fontWeight: 700, color: THEME.colors.emeraldDeep }}>
                    CASE STUDY • KAVERI ROAST PACKAGING
                  </div>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-around", margin: "10px 0" }}>
                    {/* Plain kraft pouch */}
                    <div style={{ textAlign: "center" }}>
                      <div
                        style={{
                          width: 140,
                          height: 196,
                          borderRadius: 14,
                          backgroundColor: "#D6BFA3",
                          border: "2px dashed #94A3B8",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: "#64748B",
                          fontSize: 16,
                          fontWeight: 700,
                        }}
                      >
                        Plain Pouch
                      </div>
                      <div style={{ marginTop: 10, fontSize: 16, color: "#64748B", fontWeight: 600 }}>
                        Before
                      </div>
                    </div>

                    <div style={{ fontSize: 36, fontWeight: 800, color: THEME.colors.emerald }}>→</div>

                    {/* Branded shelf-ready pouch */}
                    <div style={{ textAlign: "center" }}>
                      <div
                        style={{
                          width: 160,
                          height: 216,
                          borderRadius: 18,
                          background: "linear-gradient(160deg, #0B241B, #047857)",
                          color: "#FFFFFF",
                          padding: 18,
                          display: "flex",
                          flexDirection: "column",
                          alignItems: "center",
                          justifyContent: "space-between",
                          boxShadow: "0 20px 40px rgba(4, 120, 87, 0.35)",
                        }}
                      >
                        <div
                          style={{
                            fontSize: 11,
                            fontWeight: 700,
                            letterSpacing: "0.12em",
                            color: THEME.colors.emeraldBright,
                          }}
                        >
                          EST. BENGALURU
                        </div>
                        <div style={{ textAlign: "center" }}>
                          <div style={{ fontSize: 22, fontWeight: 900, letterSpacing: "0.04em" }}>
                            KAVERI
                          </div>
                          <div style={{ fontSize: 13, fontWeight: 600, color: "#D1FAE5" }}>
                            ARTISAN ROAST
                          </div>
                        </div>
                        <div
                          style={{
                            width: "100%",
                            padding: "6px 0",
                            borderRadius: 8,
                            backgroundColor: "#F59E0B",
                            color: "#0F172A",
                            fontSize: 12,
                            fontWeight: 800,
                          }}
                        >
                          100% ARABICA • 250G
                        </div>
                      </div>
                      <div style={{ marginTop: 10, fontSize: 16, color: THEME.colors.emeraldDeep, fontWeight: 700 }}>
                        Shelf-Ready Identity
                      </div>
                    </div>
                  </div>
                  <div style={{ fontSize: 18, color: THEME.colors.inkMuted, lineHeight: 1.45 }}>
                    High-contrast hierarchy, custom wordmark, and print-ready dielines.
                  </div>
                </div>

                {/* A+ Marketplace & Brand System Specs */}
                <div
                  style={{
                    height: "100%",
                    borderRadius: 22,
                    backgroundColor: "#071812",
                    color: "#FFFFFF",
                    padding: 32,
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                  }}
                >
                  <div>
                    <div style={{ fontSize: 16, fontWeight: 700, color: THEME.colors.emeraldBright }}>
                      DELIVERABLES INCLUDED
                    </div>
                    <div style={{ fontSize: 34, fontWeight: 800, marginTop: 6 }}>
                      A+ Marketplace & Studio Shoot
                    </div>
                  </div>

                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                    {[
                      { k: "Color System", v: "Forest #047857 + Amber" },
                      { k: "Typography", v: "Inter Display + Mono" },
                      { k: "A+ Modules", v: "5 Conversion Banners" },
                      { k: "3D Renders", v: "4K Pouch & Hero Shots" },
                    ].map((item) => (
                      <div
                        key={item.k}
                        style={{
                          padding: 18,
                          borderRadius: 16,
                          backgroundColor: "rgba(255,255,255,0.06)",
                          border: "1px solid rgba(52, 211, 153, 0.22)",
                        }}
                      >
                        <div style={{ fontSize: 14, color: THEME.colors.inkLightMuted }}>{item.k}</div>
                        <div style={{ fontSize: 20, fontWeight: 700, marginTop: 4 }}>{item.v}</div>
                      </div>
                    ))}
                  </div>

                  <div
                    style={{
                      padding: "14px 20px",
                      borderRadius: 14,
                      backgroundColor: "rgba(16, 185, 129, 0.16)",
                      color: THEME.colors.emeraldBright,
                      fontSize: 18,
                      fontWeight: 700,
                    }}
                  >
                    ✓ Ready for Retail, Amazon A+, and D2C Launch
                  </div>
                </div>
              </div>
            )}

            {/* Animated Cursor */}
            {frame < clickFrame + 20 && (
              <div
                style={{
                  position: "absolute",
                  left: cursorX,
                  top: cursorY,
                  width: 26,
                  height: 26,
                  borderRadius: "50% 50% 50% 0",
                  backgroundColor: THEME.colors.amber,
                  border: "3px solid #0F172A",
                  transform: "rotate(-45deg)",
                  boxShadow: "0 6px 14px rgba(0,0,0,0.3)",
                  zIndex: 20,
                }}
              />
            )}
          </div>
        </DesktopBrowser>
      </div>

      {/* Presenter PIP bottom-left */}
      <div style={{ position: "absolute", left: 48, bottom: 44, zIndex: 35 }}>
        <CartoonPresenter audioFile={meta.audioFile} pose="pointRight" variant="pip" />
      </div>

      <CaptionsOverlay phrases={meta.phrases} />
    </AbsoluteFill>
  );
};
