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
import { ding, whoosh } from "@remotion/sfx";
import { SCENES_META } from "../captions";
import { CaptionsOverlay } from "../components/CaptionsOverlay";
import { CartoonPresenter } from "../components/CartoonPresenter";
import { DesktopBrowser } from "../components/DeviceMockups";
import { THEME } from "../theme";

export const HookScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const meta = SCENES_META["01-Hook"];

  const problemReveal = spring({ frame, fps, config: THEME.springs.smooth });
  const brandReveal = spring({
    frame: Math.max(0, frame - Math.round(14.5 * fps)),
    fps,
    config: THEME.springs.snappy,
  });

  const showBrand = frame >= Math.round(14.5 * fps);
  const problemFade = interpolate(
    frame,
    [Math.round(13.8 * fps), Math.round(15 * fps)],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(circle at 20% 20%, ${THEME.colors.bgDeep} 0%, ${THEME.colors.bgDark} 75%)`,
        fontFamily: THEME.fonts.display,
        overflow: "hidden",
      }}
    >
      <Audio src={staticFile(meta.audioFile)} />
      <Audio src={whoosh} volume={0.16} />
      {frame >= Math.round(14.5 * fps) && (
        <Audio src={ding} volume={0.15} />
      )}

      {/* Top studio header bar */}
      <div
        style={{
          position: "absolute",
          top: 44,
          left: THEME.spacing.safeX,
          right: THEME.spacing.safeX,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 14,
            padding: "10px 20px",
            borderRadius: 999,
            backgroundColor: "rgba(16, 185, 129, 0.14)",
            border: `1px solid ${THEME.colors.surfaceBorderDark}`,
          }}
        >
          <div
            style={{
              width: 10,
              height: 10,
              borderRadius: "50%",
              backgroundColor: THEME.colors.emeraldBright,
            }}
          />
          <span
            style={{
              color: THEME.colors.emeraldBright,
              fontSize: 18,
              fontWeight: 700,
              letterSpacing: "0.06em",
              textTransform: "uppercase",
            }}
          >
            Creative Vasishtha • Bengaluru
          </span>
        </div>
      </div>

      {/* Presenter large at center-left */}
      <div
        style={{
          position: "absolute",
          left: 110,
          bottom: 130,
          scale: interpolate(problemReveal, [0, 1], [0.9, 1]),
          opacity: problemReveal,
        }}
      >
        <CartoonPresenter
          audioFile={meta.audioFile}
          pose={showBrand ? "pointRight" : "wave"}
          variant="hero"
          scale={1.32}
        />
      </div>

      {/* Right side: Problem cards first, then Brand Hero Reveal */}
      {!showBrand ? (
        <div
          style={{
            position: "absolute",
            right: THEME.spacing.safeX,
            top: 165,
            width: 1040,
            opacity: problemFade,
            display: "flex",
            flexDirection: "column",
            gap: 28,
          }}
        >
          <div
            style={{
              fontSize: 64,
              fontWeight: 800,
              color: THEME.colors.inkLight,
              lineHeight: 1.1,
              letterSpacing: "-0.025em",
            }}
          >
            Great products get{" "}
            <span style={{ color: THEME.colors.amber }}>scrolled past</span>{" "}
            every day.
          </div>

          <div style={{ display: "flex", gap: 22 }}>
            {[
              {
                tag: "01 • Packaging",
                title: "Unfinished Identity",
                desc: "Plain pouches & weak shelf contrast fail to stop the eye.",
              },
              {
                tag: "02 • Mobile Web",
                title: "Slow Storefronts",
                desc: "Cluttered pages lose buyers in the first 3 seconds.",
              },
              {
                tag: "03 • Paid Ads",
                title: "Disconnected Clicks",
                desc: "Ad spend leaks when landing pages & brand story don't match.",
              },
            ].map((card, i) => {
              const cardIn = spring({
                frame: Math.max(0, frame - i * 18),
                fps,
                config: THEME.springs.snappy,
              });
              return (
                <div
                  key={card.tag}
                  style={{
                    flex: 1,
                    padding: 28,
                    borderRadius: THEME.spacing.cardRadius,
                    backgroundColor: "rgba(255, 255, 255, 0.06)",
                    border: "1px solid rgba(255, 255, 255, 0.12)",
                    opacity: cardIn,
                    translate: `0px ${interpolate(cardIn, [0, 1], [28, 0])}px`,
                  }}
                >
                  <div
                    style={{
                      color: THEME.colors.amber,
                      fontSize: 16,
                      fontWeight: 700,
                      marginBottom: 10,
                    }}
                  >
                    {card.tag}
                  </div>
                  <div
                    style={{
                      color: THEME.colors.inkLight,
                      fontSize: 28,
                      fontWeight: 700,
                      marginBottom: 10,
                    }}
                  >
                    {card.title}
                  </div>
                  <div
                    style={{
                      color: THEME.colors.inkLightMuted,
                      fontSize: 20,
                      lineHeight: 1.45,
                    }}
                  >
                    {card.desc}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        <div
          style={{
            position: "absolute",
            right: THEME.spacing.safeX,
            top: 135,
            width: 1060,
            opacity: brandReveal,
            scale: interpolate(brandReveal, [0, 1], [0.94, 1]),
            display: "flex",
            flexDirection: "column",
            gap: 24,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div>
              <div
                style={{
                  color: THEME.colors.emeraldBright,
                  fontSize: 20,
                  fontWeight: 700,
                  letterSpacing: "0.04em",
                  textTransform: "uppercase",
                  marginBottom: 8,
                }}
              >
                One Studio. Launch-Ready Execution.
              </div>
              <div
                style={{
                  color: THEME.colors.inkLight,
                  fontSize: 54,
                  fontWeight: 800,
                  letterSpacing: "-0.02em",
                }}
              >
                Meet Creative Vasishtha
              </div>
            </div>
            <div
              style={{
                backgroundColor: "#FFFFFF",
                padding: "14px 24px",
                borderRadius: 18,
                boxShadow: "0 16px 36px rgba(0,0,0,0.28)",
              }}
            >
              <Img
                src={staticFile("images/cv_logo_full.png")}
                style={{ height: 54, width: "auto" }}
              />
            </div>
          </div>

          <DesktopBrowser
            url="creativevasishtha.com"
            width={1040}
            height={520}
            perspective="angledRight"
          >
            <Img
              src={staticFile("images/homepage_hero.png")}
              style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top" }}
            />
          </DesktopBrowser>
        </div>
      )}

      <CaptionsOverlay phrases={meta.phrases} />
    </AbsoluteFill>
  );
};
