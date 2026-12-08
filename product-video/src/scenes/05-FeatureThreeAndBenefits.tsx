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
import { ding, pageTurn } from "@remotion/sfx";
import { SCENES_META } from "../captions";
import { CaptionsOverlay } from "../components/CaptionsOverlay";
import { CartoonPresenter } from "../components/CartoonPresenter";
import { DesktopBrowser } from "../components/DeviceMockups";
import { THEME } from "../theme";

export const FeatureThreeAndBenefitsScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const meta = SCENES_META["05-FeatureThreeAndBenefits"];

  const switchFrame = Math.round(14 * fps);
  const showUnified = frame >= switchFrame;
  const unifiedIn = spring({
    frame: Math.max(0, frame - switchFrame),
    fps,
    config: THEME.springs.snappy,
  });

  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(circle at 80% 18%, ${THEME.colors.bgDeep} 0%, ${THEME.colors.bgDark} 75%)`,
        fontFamily: THEME.fonts.display,
        overflow: "hidden",
      }}
    >
      <Audio src={staticFile(meta.audioFile)} />
      {frame >= switchFrame && <Audio src={pageTurn} volume={0.18} />}
      {frame >= Math.round(24 * fps) && <Audio src={ding} volume={0.15} />}

      {/* Top header */}
      <div
        style={{
          position: "absolute",
          top: 42,
          left: THEME.spacing.safeX,
          right: THEME.spacing.safeX,
        }}
      >
        <div
          style={{
            color: THEME.colors.emeraldBright,
            fontSize: 18,
            fontWeight: 700,
            letterSpacing: "0.06em",
            textTransform: "uppercase",
          }}
        >
          {showUnified
            ? "All Three Pillars • Unified Growth"
            : "Feature 03 • Performance Campaigns & SEO"}
        </div>
        <div
          style={{
            color: THEME.colors.inkLight,
            fontSize: 44,
            fontWeight: 800,
            marginTop: 4,
          }}
        >
          {showUnified
            ? "One Senior Team Accountable for Every Click"
            : "High-Intent Ads, Social Reels & Clean SEO"}
        </div>
      </div>

      {!showUnified ? (
        <div
          style={{
            position: "absolute",
            top: 162,
            left: "50%",
            transform: "translateX(-50%)",
          }}
        >
          <DesktopBrowser
            url="creativevasishtha.com/campaigns/kaveri-roast"
            width={1420}
            height={720}
            perspective="flat"
          >
            <div
              style={{
                width: "100%",
                height: "100%",
                backgroundColor: "#0B1F17",
                color: "#FFFFFF",
                padding: 36,
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
              }}
            >
              {/* KPI Strip */}
              <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 20 }}>
                {[
                  { label: "Blended ROAS", value: "3.8×", sub: "+42% vs baseline" },
                  { label: "Search CTR", value: "4.9%", sub: "High-intent keywords" },
                  { label: "SEO Organic Rank", value: "#1", sub: "12 target terms" },
                  { label: "Repeat Purchase", value: "34%", sub: "Email + WhatsApp flow" },
                ].map((kpi, idx) => {
                  const kpiIn = spring({
                    frame: Math.max(0, frame - idx * 12),
                    fps,
                    config: THEME.springs.snappy,
                  });
                  return (
                    <div
                      key={kpi.label}
                      style={{
                        padding: 24,
                        borderRadius: 18,
                        backgroundColor: "rgba(255,255,255,0.06)",
                        border: `1px solid ${THEME.colors.surfaceBorderDark}`,
                        opacity: kpiIn,
                        translate: `0px ${interpolate(kpiIn, [0, 1], [20, 0])}px`,
                      }}
                    >
                      <div style={{ fontSize: 16, color: THEME.colors.inkLightMuted }}>{kpi.label}</div>
                      <div
                        style={{
                          fontSize: 48,
                          fontWeight: 900,
                          color: THEME.colors.emeraldBright,
                          margin: "8px 0 4px",
                        }}
                      >
                        {kpi.value}
                      </div>
                      <div style={{ fontSize: 15, color: "#D1FAE5" }}>{kpi.sub}</div>
                    </div>
                  );
                })}
              </div>

              {/* Channel Breakdown Bars */}
              <div
                style={{
                  borderRadius: 20,
                  backgroundColor: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(255,255,255,0.10)",
                  padding: 28,
                  display: "flex",
                  flexDirection: "column",
                  gap: 18,
                }}
              >
                <div style={{ fontSize: 22, fontWeight: 700 }}>
                  Live Attribution Funnel • Kaveri Roast Launch
                </div>
                {[
                  { name: "Google Search & Shopping Ads", pct: 86, tag: "₹142 CPA" },
                  { name: "Instagram Reels & Creator Hooks", pct: 74, tag: "2.4M Views" },
                  { name: "Technical SEO & Schema Markup", pct: 92, tag: "98 Lighthouse" },
                ].map((row, idx) => {
                  const barW = interpolate(
                    frame,
                    [2 * fps + idx * 12, 4.5 * fps + idx * 12],
                    [0, row.pct],
                    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
                  );
                  return (
                    <div key={row.name}>
                      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 18, marginBottom: 8 }}>
                        <span>{row.name}</span>
                        <span style={{ color: THEME.colors.amber, fontWeight: 700 }}>{row.tag}</span>
                      </div>
                      <div
                        style={{
                          height: 16,
                          borderRadius: 999,
                          backgroundColor: "rgba(255,255,255,0.10)",
                          overflow: "hidden",
                        }}
                      >
                        <div
                          style={{
                            width: `${barW}%`,
                            height: "100%",
                            borderRadius: 999,
                            background: "linear-gradient(90deg, #059669, #34D399)",
                          }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </DesktopBrowser>
        </div>
      ) : (
        <div
          style={{
            position: "absolute",
            top: 175,
            left: THEME.spacing.safeX,
            right: THEME.spacing.safeX,
            opacity: unifiedIn,
            scale: interpolate(unifiedIn, [0, 1], [0.95, 1]),
            display: "flex",
            flexDirection: "column",
            gap: 28,
          }}
        >
          {/* 3-Pillar Cards */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 26 }}>
            {[
              {
                num: "01",
                title: "Distinctive Branding",
                desc: "Packaging, A+ visuals, and identity that earns instant shelf & feed trust.",
              },
              {
                num: "02",
                title: "Responsive Web Builds",
                desc: "Fast desktop & thumb-friendly mobile storefronts built to convert.",
              },
              {
                num: "03",
                title: "Data-Backed Growth",
                desc: "Search ads, social reels, and SEO tracking under one accountable roof.",
              },
            ].map((p) => (
              <div
                key={p.num}
                style={{
                  padding: 32,
                  borderRadius: 24,
                  backgroundColor: "rgba(255,255,255,0.06)",
                  border: `1.5px solid ${THEME.colors.surfaceBorderDark}`,
                }}
              >
                <div style={{ fontSize: 20, fontWeight: 800, color: THEME.colors.amber }}>
                  PILLAR {p.num}
                </div>
                <div style={{ fontSize: 32, fontWeight: 800, color: "#FFFFFF", margin: "10px 0 12px" }}>
                  {p.title}
                </div>
                <div style={{ fontSize: 21, color: THEME.colors.inkLightMuted, lineHeight: 1.45 }}>
                  {p.desc}
                </div>
              </div>
            ))}
          </div>

          {/* Award + Client Proof Banner */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "24px 36px",
              borderRadius: 24,
              backgroundColor: "rgba(16, 185, 129, 0.12)",
              border: `1.5px solid ${THEME.colors.emerald}`,
            }}
          >
            <div>
              <div style={{ fontSize: 18, fontWeight: 700, color: THEME.colors.amber }}>
                🏆 WINNER — GLOBAL ICON AWARD 2025
              </div>
              <div style={{ fontSize: 30, fontWeight: 800, color: "#FFFFFF", marginTop: 6 }}>
                Trusted by Adani, Bondada, JRR Industries, bigbasket & Muthoot Finance
              </div>
            </div>
            <div
              style={{
                width: 220,
                height: 120,
                borderRadius: 16,
                overflow: "hidden",
                border: `2px solid ${THEME.colors.amber}`,
              }}
            >
              <Img
                src={staticFile("images/award_popup.png")}
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
            </div>
          </div>
        </div>
      )}

      {/* Presenter PIP bottom-left */}
      <div style={{ position: "absolute", left: 48, bottom: 44, zIndex: 35 }}>
        <CartoonPresenter audioFile={meta.audioFile} pose="celebrate" variant="pip" />
      </div>

      <CaptionsOverlay phrases={meta.phrases} />
    </AbsoluteFill>
  );
};
