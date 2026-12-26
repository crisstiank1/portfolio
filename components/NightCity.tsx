import { useId } from "react";
import Image from "next/image";

// The light winds down the spire in perspective. Each stroke continues
// behind the skyline or in front of it, according to its depth.
const rings = [
  {
    rear: "M 534 151 C 449 130 523 123 600 129 S 682 161 594 171",
    front: "M 595 171 C 481 179 360 198 444 219 Q 462 224 498 227",
    flare: [656, 154],
    speed: 6.5,
  },
  {
    rear: "M 481 242 C 278 202 405 190 522 186 S 830 203 681 238 Q 619 252 539 257",
    front: "M 469 249 C 405 222 696 205 663 237 Q 654 245 609 250",
    flare: [733.25, 218.42],
    speed: 9,
  },
  {
    rear: "M 695 225 C 799 192 515 188 506 218 Q 502 224 538 228",
    front: "M 611 234 C 672 259 364 238 539 270",
    flare: [507.46, 215.48],
    speed: 8,
  },
  {
    rear: "M 368 298 C 217 273 412 266 506 254 S 763 206 777 225",
    front: "M 475 268 C 445 244 576 241 644 261",
    flare: [340.91, 292.94],
    speed: 11,
  },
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

function OrbitLayer({ front = false }: { front?: boolean }) {
  const id = useId();
  return (
    <g className="energy">
      <defs>
        <linearGradient id={id}>
          <stop stopColor="#e978ff" stopOpacity=".08" />
          <stop offset=".1" stopColor="#ffbaff" />
          <stop offset=".42" stopColor="#a52aff" stopOpacity=".56" />
          <stop offset=".75" stopColor="#f689ff" />
          <stop offset=".965" stopColor="#fff6ff" />
          <stop offset="1" stopColor="#ff73ff" stopOpacity=".88" />
        </linearGradient>
      </defs>
      {rings.map((ring, i) => {
        const curve = front ? ring.front : ring.rear;
        const [x, y] = ring.flare;
        return (
          <g
            key={ring.speed}
            className="orbit"
            style={{
              animationDuration: ring.speed * 2 + "s",
              animationDelay: -i * 3.7 + "s",
            }}
          >
            <g stroke={`url(#${id})`}>
              <path d={curve} className="glow" />
              <path d={curve} className="bloom" />
              <path d={curve} className="halo" />
              <path d={curve} className="filament" transform="translate(2 2)" />
            </g>
            <path
              d={curve}
              className="spray"
              pathLength={100}
              transform="translate(-1 -2.3)"
              style={{ animationDuration: ring.speed * 2 + "s" }}
            />
            <path
              className="ion"
              d={curve}
              pathLength={100}
              style={{ animationDuration: ring.speed * 1.5 + "s" }}
            />
            <path
              d={curve}
              pathLength={100}
              className="wake"
              style={{
                animationDuration: ring.speed + "s",
                animationDelay: -(i + 1) * 1.4 + "s",
              }}
            />
            <path
              d={curve}
              pathLength={100}
              className="stream"
              style={{
                animationDuration: ring.speed + "s",
                animationDelay: -(i + 1) * 1.4 + "s",
              }}
            />
            {!front && (
              <g transform={`translate(${x} ${y})`}>
                <path
                  className="spark"
                  d="M-11 0 Q-.8 -.55 0 -8 Q.55 -.7 11 0 Q.7 .5 0 8 Q-.65 .65 -11 0"
                  style={{ animationDelay: -i * 1.6 + "s" }}
                />
              </g>
            )}
          </g>
        );
      })}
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
