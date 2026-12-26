import { useId } from "react";
import Image from "next/image";

const rings = [
  { y: 151, rx: 84, ry: 18, angle: 4, speed: 6 },
  { y: 200, rx: 171, ry: 27, angle: -4, speed: 10 },
  { y: 217, rx: 113, ry: 19, angle: 3, speed: 8 },
  { y: 239, rx: 49, ry: 10, angle: -3, speed: 5 },
];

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

// Both halves use the same timeline. Only the front half crosses the building.
function OrbitLayer({
  front = false,
  clip,
}: {
  front?: boolean;
  clip: string;
}) {
  return (
    <g className="energy">
      {rings.map(({ y, rx, ry, angle, speed }) => (
        <g key={y} transform={`translate(574 ${y}) rotate(${angle})`}>
          <g
            className="orbit"
            style={{
              animationDuration: speed * 1.6 + "s",
              animationDelay: -y / 29 + "s",
            }}
          >
            <g clipPath={front ? "url(#" + clip + ")" : undefined}>
              <ellipse rx={rx} ry={ry} pathLength={100} className="halo" />
              <ellipse
                rx={rx}
                ry={ry}
                pathLength={100}
                className="stream"
                style={{ animationDuration: speed + "s" }}
              />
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
          <OrbitLayer clip={id + "-front"} />
        </svg>
        <div className="skyline" />
        <svg
          className="city"
          viewBox="0 0 1200 400"
          preserveAspectRatio="none"
          fill="none"
        >
          <defs>
            <clipPath id={id + "-front"}>
              <rect x="-210" y="0" width="420" height="60" />
            </clipPath>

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
          <OrbitLayer clip={id + "-front"} front />
        </svg>
        <div className="beacon" />
        <div className="reflection" />
      </div>
    </div>
  );
}
