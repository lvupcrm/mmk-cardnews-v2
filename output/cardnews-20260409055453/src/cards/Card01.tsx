import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { POPEYE } from "../magazine-styles";

interface CardProps {
  durationInFrames: number;
}

export const Card01: React.FC<CardProps> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();

  const FADE_IN = 9;
  const TITLE_IN = 15;
  const BODY_IN = 24;
  const FADE_OUT = 15;

  const bgOpacity = interpolate(frame, [0, FADE_IN], [0, 1], { extrapolateRight: "clamp" });
  const titleOpacity = interpolate(frame, [TITLE_IN, TITLE_IN + 12], [0, 1], { extrapolateRight: "clamp" });
  const bodyOpacity = interpolate(frame, [BODY_IN, BODY_IN + 12], [0, 1], { extrapolateRight: "clamp" });
  const fadeOut = interpolate(frame, [durationInFrames - FADE_OUT, durationInFrames], [1, 0], { extrapolateLeft: "clamp" });

  const titleY = interpolate(frame, [TITLE_IN, TITLE_IN + 18], [20, 0], { extrapolateRight: "clamp" });
  const bodyY = interpolate(frame, [BODY_IN, BODY_IN + 18], [16, 0], { extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ opacity: fadeOut }}>
      {/* Background image */}
      <AbsoluteFill style={{ opacity: bgOpacity }}>
        <Img
          src={staticFile("card-01.png")}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
      </AbsoluteFill>

      {/* POPEYE cover overlay — gentle warm gradient */}
      <AbsoluteFill
        style={{ background: POPEYE.overlay.cover }}
      />

      {/* Tag — top left */}
      <div
        style={{
          position: "absolute",
          top: 60,
          left: 64,
          opacity: titleOpacity,
        }}
      >
        <span
          style={{
            fontFamily: POPEYE.typography.body.fontFamily,
            fontWeight: 300,
            fontSize: 30,
            letterSpacing: "0.18em",
            textTransform: "uppercase" as const,
            color: "rgba(255,255,255,0.65)",
          }}
        >
          용인 처인구
        </span>
      </div>

      {/* Bottom text zone */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          padding: "80px 64px 100px",
        }}
      >
        {/* Main title */}
        <h2
          style={{
            ...POPEYE.typography.headline,
            fontSize: 56,
            color: "#FFFFFF",
            margin: 0,
            lineHeight: 1.15,
            opacity: titleOpacity,
            transform: `translateY(${titleY}px)`,
          }}
        >
          제대로 된
          <br />
          한 끼의 주소
        </h2>

        {/* Subtitle */}
        <p
          style={{
            fontFamily: POPEYE.typography.body.fontFamily,
            fontWeight: 400,
            fontSize: 36,
            color: "rgba(255,255,255,0.85)",
            margin: "24px 0 0",
            lineHeight: 1.55,
            opacity: bodyOpacity,
            transform: `translateY(${bodyY}px)`,
          }}
        >
          백암 순대국부터 10년 묵은지 갈비찜,
          <br />
          숙성 한우까지 — 경기도 향토의 맛
        </p>
      </div>

      {/* Page number */}
      <div
        style={{
          position: "absolute",
          bottom: 40,
          left: "50%",
          transform: "translateX(-50%)",
          fontSize: 28,
          fontWeight: 300,
          letterSpacing: 3,
          color: "rgba(255,255,255,0.4)",
          fontFamily: POPEYE.typography.body.fontFamily,
        }}
      >
        1 / 1
      </div>
    </AbsoluteFill>
  );
};
