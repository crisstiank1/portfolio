import { useId, useRef } from "react";
import { useInView } from "motion/react";
import type { Language } from "../content/messages";
import styles from "./ProjectCover.module.css";

function wave(y: number, amplitude: number, phase: number) {
  const period = `c 66.67 ${-amplitude} 133.33 ${-amplitude} 200 0 s 133.33 ${amplitude} 200 0 `;
  return `M ${-phase} ${y} ` + period.repeat(3);
}

export default function ProjectCover({
  lang,
  finance = false,
  thumbnail = false,
}: {
  lang: Language;
  finance?: boolean;
  thumbnail?: boolean;
}) {
  const id = useId();
  const ref = useRef<SVGSVGElement>(null);
  const visible = useInView(ref);
  const subtitle = finance
    ? lang === "es"
      ? "Finanzas personales"
      : "Personal finance"
    : lang === "es"
      ? "Archivos en la nube"
      : "Files in the cloud";
  return (
    <svg
      ref={ref}
      viewBox="0 0 520 292"
      role="img"
      aria-label={`${finance ? "FinTrack" : "DocuCloud"} · ${subtitle}`}
      className={styles.cover}
      data-visible={visible && !thumbnail}
      data-finance={finance || undefined}
    >
      <defs>
        <radialGradient id={id + "-sky"} cx="77%" cy="45%" r="82%">
          <stop stopColor={finance ? "#78207a" : "#074ab3"} />
          <stop offset=".55" stopColor={finance ? "#301034" : "#031c49"} />
          <stop offset="1" stopColor={finance ? "#0d0814" : "#020819"} />
        </radialGradient>
        <linearGradient id={id + "-light"}>
          <stop stopColor={finance ? "#a445ed" : "#185fff"} />
          <stop offset=".45" stopColor={finance ? "#ffbce7" : "#80edff"} />
          <stop offset="1" stopColor={finance ? "#f343a0" : "#147aff"} />
        </linearGradient>
        <pattern
          id={id + "-grid"}
          width="34"
          height="34"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M34 0H0V34"
            fill="none"
            stroke={finance ? "#ef84ef" : "#519fff"}
            opacity=".16"
          />
        </pattern>
      </defs>
      <rect width="520" height="292" fill={"url(#" + id + "-sky)"} />
      <rect width="520" height="292" fill={"url(#" + id + "-grid)"} />
      <g fill="none" stroke={finance ? "#c150dc" : "#388afc"} opacity=".6">
        <path d="M0 36H99l13 13h53M0 46h94l13 13h23M520 34h-55l-16 16h-21M520 246h-46l-14 14h-75" />
        <g fill={finance ? "#ffabe0" : "#8ddcff"}>
          {[
            [165, 49],
            [130, 59],
            [428, 50],
            [385, 260],
          ].map(([cx, cy]) => (
            <circle key={cx} cx={cx} cy={cy} r="2.6" />
          ))}
        </g>
      </g>
      <g fill="none" stroke={finance ? "#e470ef" : "#43baff"}>
        <g className={styles.far}>
          {Array.from({ length: 8 }, (_, i) => (
            <path
              key={i}
              opacity={0.12 + i * 0.04}
              d={wave(227 + i * 2, 34 - i * 2, 35 + i * 7)}
            />
          ))}
        </g>
        <g className={styles.near}>
          {Array.from({ length: 7 }, (_, i) => (
            <path
              key={i}
              strokeWidth={i === 0 ? 2.7 : 1}
              opacity={i === 0 ? 1 : 0.4}
              stroke={
                i === 0
                  ? finance
                    ? "#ffa3e3"
                    : "#9aedff"
                  : finance
                    ? "#d43da9"
                    : "#228cff"
              }
              d={wave(250 + i * 2, 42 - i * 3, 60 - i * 8)}
            />
          ))}
        </g>
      </g>
      <image
        href={finance ? "/fintrack/brand.webp" : "/docucloud/brand.webp"}
        x={finance ? 329 : 316}
        y="57"
        width="192"
        height="161"
      />
      <text
        x="24"
        y="130"
        fill="white"
        fontSize="57"
        letterSpacing="-3"
        fontWeight="700"
        fontStyle="italic"
        textLength="276"
        lengthAdjust="spacingAndGlyphs"
      >
        {finance ? (
          <>
            Fin<tspan fill="#f17cda">Track</tspan>
          </>
        ) : (
          <>
            Docu<tspan fill="#40aaff">Cloud</tspan>
          </>
        )}
      </text>
      <rect
        x="29"
        y="150"
        width="265"
        height="2"
        rx="1"
        fill={finance ? "#ca409a" : "#166ac9"}
        opacity=".45"
      />
      <rect
        className={styles.line}
        x="29"
        y="148"
        width="57"
        height="6"
        rx="3"
        fill={"url(#" + id + "-light)"}
      />
      <text
        x="28"
        y="195"
        fill={finance ? "#fff2ff" : "#ecf7ff"}
        fontSize="26"
        fontWeight="600"
      >
        {subtitle}
      </text>
    </svg>
  );
}
