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
import { whoosh } from "@remotion/sfx";
import { SCENES_META } from "../captions";
import { CaptionsOverlay } from "../components/CaptionsOverlay";
import { CartoonPresenter } from "../components/CartoonPresenter";
import { DesktopBrowser, MobilePhone } from "../components/DeviceMockups";
import { THEME } from "../theme";

export const OverviewScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const meta = SCENES_META["02-Overview"];

  const desktopIn = spring({ frame, fps, config: THEME.springs.smooth });
  const mobileIn = spring({
    frame: Math.max(0, frame - 18),
    fps,
    config: THEME.springs.snappy,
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
      <Audio src={whoosh} volume={0.14} />

      {/* Top headline */}
      <div
        style={{
          position: "absolute",
          top: 46,
          left: THEME.spacing.safeX,
          right: THEME.spacing.safeX,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-end",
        }}
      >
        <div>
          <div
            style={{
              color: THEME.colors.emeraldDeep,
              fontSize: 18,
              fontWeight: 700,
              letterSpacing: "0.06em",
              textTransform: "uppercase",
              marginBottom: 8,
            }}
          >
            Unified Brand + Web + Growth
          </div>
          <div
            style={{
              color: THEME.colors.inkDark,
              fontSize: 50,
              fontWeight: 800,
              letterSpacing: "-0.025em",
            }}
          >
            From Kaveri Roast to Every Screen
          </div>
        </div>

        <div style={{ display: "flex", gap: 12 }}>
          {["Brand Identity", "Web Engineering", "Performance Ads"].map((pill) => (
            <div
              key={pill}
              style={{
                padding: "10px 20px",
                borderRadius: 999,
                backgroundColor: "#E6F7F0",
                color: THEME.colors.emeraldDeep,
                fontSize: 18,
                fontWeight: 700,
                border: "1px solid rgba(4, 120, 87, 0.18)",
              }}
            >
              {pill}
            </div>
          ))}
        </div>
      </div>

      {/* Desktop + Mobile side-by-side */}
      <div
        style={{
          position: "absolute",
          top: 175,
          left: 110,
          opacity: desktopIn,
          translate: `${interpolate(desktopIn, [0, 1], [-40, 0])}px 0px`,
        }}
      >
        <DesktopBrowser
          url="creativevasishtha.com/work-board"
          width={1180}
          height={680}
          perspective="angledLeft"
        >
          <Img
            src={staticFile("images/services_cards.png")}
            style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top" }}
          />
        </DesktopBrowser>
      </div>

      <div
        style={{
          position: "absolute",
          right: 120,
          top: 190,
          opacity: mobileIn,
          translate: `0px ${interpolate(mobileIn, [0, 1], [50, 0])}px`,
        }}
      >
        <MobilePhone width={350} height={680} perspective="angledRight">
          <div
            style={{
              width: "100%",
              height: "100%",
              backgroundColor: "#081C15",
              color: "#FFFFFF",
              padding: "54px 22px 24px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            <div>
              <div
                style={{
                  fontSize: 13,
                  fontWeight: 700,
                  color: THEME.colors.emeraldBright,
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                }}
              >
                Kaveri Roast • Mobile
              </div>
              <div style={{ fontSize: 30, fontWeight: 800, marginTop: 8, lineHeight: 1.15 }}>
                Single-Origin Chikmagalur
              </div>
              <div
                style={{
                  marginTop: 18,
                  borderRadius: 20,
                  background: "linear-gradient(145deg, #123528, #0B241B)",
                  border: "1px solid rgba(52, 211, 153, 0.25)",
                  padding: 20,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 12,
                }}
              >
                {/* Illustrated coffee bag preview */}
                <div
                  style={{
                    width: 124,
                    height: 162,
                    borderRadius: 16,
                    background: "linear-gradient(160deg, #F3E5D0, #DFC5A0)",
                    color: "#0F172A",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    boxShadow: "0 14px 28px rgba(0,0,0,0.35)",
                    padding: 12,
                  }}
                >
                  <div
                    style={{
                      width: 34,
                      height: 34,
                      borderRadius: "50%",
                      backgroundColor: "#047857",
                      marginBottom: 8,
                    }}
                  />
                  <div style={{ fontSize: 16, fontWeight: 900, letterSpacing: "0.03em" }}>
                    KAVERI
                  </div>
                  <div style={{ fontSize: 11, fontWeight: 700, color: "#475569" }}>
                    ROAST • 250G
                  </div>
                </div>
                <div style={{ fontSize: 16, color: "#CBD5E1", textAlign: "center" }}>
                  Dark Chocolate • Roasted Hazelnut
                </div>
              </div>
            </div>

            <div
              style={{
                backgroundColor: THEME.colors.emerald,
                color: "#042419",
                borderRadius: 16,
                padding: "16px 20px",
                textAlign: "center",
                fontSize: 20,
                fontWeight: 800,
              }}
            >
              Order Now — ₹499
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
