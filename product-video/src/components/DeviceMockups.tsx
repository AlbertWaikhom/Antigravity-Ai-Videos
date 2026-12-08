import React from "react";
import { THEME } from "../theme";

interface DesktopBrowserProps {
  url?: string;
  width?: number;
  height?: number;
  perspective?: "flat" | "angledLeft" | "angledRight";
  children: React.ReactNode;
}

export const DesktopBrowser: React.FC<DesktopBrowserProps> = ({
  url = "creativevasishtha.com",
  width = 1120,
  height = 680,
  perspective = "flat",
  children,
}) => {
  const transformStyle =
    perspective === "angledLeft"
      ? "perspective(1500px) rotateY(10deg) rotateX(2deg)"
      : perspective === "angledRight"
        ? "perspective(1500px) rotateY(-10deg) rotateX(2deg)"
        : "none";

  return (
    <div
      style={{
        width,
        height,
        borderRadius: 20,
        overflow: "hidden",
        backgroundColor: "#FFFFFF",
        border: "1px solid rgba(15, 23, 42, 0.14)",
        boxShadow:
          "0 32px 80px rgba(4, 18, 13, 0.42), 0 4px 16px rgba(0, 0, 0, 0.16)",
        display: "flex",
        flexDirection: "column",
        transform: transformStyle,
      }}
    >
      {/* Browser chrome */}
      <div
        style={{
          height: 46,
          backgroundColor: "#0F172A",
          padding: "0 18px",
          display: "flex",
          alignItems: "center",
          gap: 14,
          flexShrink: 0,
        }}
      >
        <div style={{ display: "flex", gap: 8 }}>
          <div style={{ width: 12, height: 12, borderRadius: "50%", backgroundColor: "#EF4444" }} />
          <div style={{ width: 12, height: 12, borderRadius: "50%", backgroundColor: "#F59E0B" }} />
          <div style={{ width: 12, height: 12, borderRadius: "50%", backgroundColor: "#10B981" }} />
        </div>
        <div
          style={{
            flex: 1,
            height: 28,
            borderRadius: 8,
            backgroundColor: "rgba(255, 255, 255, 0.10)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#E2E8F0",
            fontFamily: THEME.fonts.mono,
            fontSize: 15,
            letterSpacing: "0.01em",
          }}
        >
          {url}
        </div>
      </div>

      {/* Viewport */}
      <div style={{ flex: 1, position: "relative", overflow: "hidden" }}>
        {children}
      </div>
    </div>
  );
};

interface MobilePhoneProps {
  width?: number;
  height?: number;
  perspective?: "flat" | "angledLeft" | "angledRight";
  children: React.ReactNode;
}

export const MobilePhone: React.FC<MobilePhoneProps> = ({
  width = 360,
  height = 720,
  perspective = "flat",
  children,
}) => {
  const transformStyle =
    perspective === "angledLeft"
      ? "perspective(1400px) rotateY(14deg) rotateX(3deg)"
      : perspective === "angledRight"
        ? "perspective(1400px) rotateY(-12deg) rotateX(2deg)"
        : "none";

  return (
    <div
      style={{
        width,
        height,
        borderRadius: 46,
        padding: 12,
        backgroundColor: "#0F172A",
        border: "3px solid #334155",
        boxShadow:
          "0 36px 80px rgba(0, 0, 0, 0.48), 0 0 0 1px rgba(255,255,255,0.08) inset",
        display: "flex",
        flexDirection: "column",
        transform: transformStyle,
        position: "relative",
      }}
    >
      {/* Dynamic Island notch */}
      <div
        style={{
          position: "absolute",
          top: 22,
          left: "50%",
          transform: "translateX(-50%)",
          width: 104,
          height: 24,
          borderRadius: 999,
          backgroundColor: "#020617",
          zIndex: 10,
        }}
      />
      <div
        style={{
          flex: 1,
          borderRadius: 34,
          overflow: "hidden",
          backgroundColor: "#FFFFFF",
          position: "relative",
        }}
      >
        {children}
      </div>
    </div>
  );
};
