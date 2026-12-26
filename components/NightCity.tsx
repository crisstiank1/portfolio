import { useId } from "react";
import Image from "next/image";

// Each track is drawn face-on at radius 100. Rotate it first, then
// project it onto the skyline so the lights slow down at the turns.
const rings = [
  { height: 147, radius: 88, depth: 19, tilt: 5, seconds: 7, phase: -1.2 },
  { height: 198, radius: 163, depth: 33, tilt: -7, seconds: 11, phase: -5.8 },
  { height: 225, radius: 112, depth: 21, tilt: 4, seconds: 8, phase: -2.7 },
  { height: 243, radius: 56, depth: 11, tilt: -3, seconds: 6, phase: -4.2 },
];

// Tangent fins break away from the luminous rail and merge back into it.
function Rotor() {
  return (
    <>
      <circle r="100" className="track" />
      <circle r="106" pathLength="100" className="telemetry" />
      <circle r="94" pathLength="100" className="induction" />
      {[0, 180].map((angle) => (
        <g key={angle} transform={`rotate(${angle})`}>
          <path
            className="wing"
            d="M-81 -59 A100 100 0 0 1 65 -76 Q46 -92 12 -96 Q-39 -103 -81 -59Z"
          />
          <path
            className="rail"
            d="M-92 -39 A100 100 0 0 1 70 -71 M78 -62 A100 100 0 0 1 88 -47"
          />
          <path
            className="inlay"
            d="M-58 -81 Q7 -135 67 -74 M-32 -94 Q17 -106 38 -92 M-70 -72 Q-43 -105 -5 -111"
          />
          <path className="core" d="M-44 -90 A100 100 0 0 1 51 -86" />
          <path
            className="spark"
            d="M-16 -100 Q-1 -101 0 -118 Q1 -101 16 -100 Q1 -99 0 -82 Q-1 -99 -16 -100"
          />
          <circle cx="74" cy="-67" r="1.35" fill="#fff" />
        </g>
      ))}
      <circle r="100" pathLength={100} className="stream" />
    </>
  );
}

// Positions follow the lit façades, and stay attached to the moving city.
const blocks = [
  [308, 307, 28],
  [392, 276, 15],
  [444, 299, 13],
  [484, 250, 24],
  [537, 255, 15],
  [606, 233, 15],
  [636, 275, 16],
  [681, 267, 14],
  [753, 292, 13],
  [795, 271, 18],
  [913, 263, 18],
  [960, 276, 17],
  [1039, 239, 22],
  [1097, 269, 13],
  [1136, 233, 28],
];

function OrbitLayer({ front = false }: { front?: boolean }) {
  const clip = useId();
  return (
    <g className="energy" opacity={front ? 1 : 0.82}>
      {front && (
        <defs>
          <clipPath id={clip}>
            <rect x="-128" width="256" height="128" />
          </clipPath>
        </defs>
      )}
      {rings.map(({ height, radius, depth, tilt, seconds, phase }) => (
        <g
          key={height}
          className="track-depth"
          transform={`translate(574 ${height}) rotate(${tilt}) scale(${radius / 100} ${depth / 100})`}
        >
          <g
            className="swivel"
            style={{
              animationDuration: seconds * 2 + "s",
              animationDelay: phase + "s",
            }}
          >
            {/* The skyline hides the rear half. Both projections share the same timing. */}
            <g clipPath={front ? `url(#${clip})` : undefined}>
              <g
                className="orbit"
                style={{
                  animationDuration: seconds + "s",
                  animationDelay: phase + "s",
                }}
              >
                <Rotor />
              </g>
            </g>
          </g>
        </g>
      ))}
    </g>
  );
}
export default function NightCity() {
  const id = useId();
  return (
    <div className="panorama">
      <Image
        src="/sky.webp"
        alt=""
        fill
        preload
        unoptimized
        className="still-city"
      />
      <div className="night">
        <div className="stars" />
        <div className="cloud far" />
        <div className="moon" />
        <div className="cloud veil" />
        <div className="cloud near" />
        <svg
          className="city"
          viewBox="0 0 1200 400"
          preserveAspectRatio="none"
          fill="none"
        >
          <OrbitLayer />
        </svg>
        <div className="skyline" />
        <svg
          className="city"
          viewBox="0 0 1200 400"
          preserveAspectRatio="none"
          fill="none"
        >
          <defs>
            <pattern
              id={id + "-windows"}
              width="6"
              height="7"
              patternUnits="userSpaceOnUse"
            >
              <rect width="2.3" height="2" fill="#ffd6ff" />
              <rect y="4" x="3" width="1.6" height="1.2" fill="#d47aff" />
            </pattern>
          </defs>
          <g className="windows" fill={`url(#${id}-windows)`}>
            {blocks.map(([x, y, width], i) => (
              <rect
                key={x}
                x={x}
                y={y}
                width={width}
                height={Math.min(34, 345 - y)}
                style={{
                  animationDelay: -i * 2.1 + "s",
                  animationDuration: 5 + (i % 6) + "s",
                }}
              />
            ))}
          </g>
          <g className="traffic" strokeLinecap="round">
            <path
              d="M240 355 Q680 335 1200 286"
              pathLength="100"
              stroke="#f9d2ff"
            />
            <path
              d="M240 357 Q680 337 1200 288"
              pathLength="100"
              stroke="#cd99ff"
            />
          </g>
          <OrbitLayer front />
        </svg>
        <div className="beacon" />
        <div className="reflection" />
      </div>
    </div>
  );
}
