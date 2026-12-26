import { useRef } from "react";
import Image from "next/image";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { motion } from "motion/react";
import { projects } from "../content/data";
import type { Copy, Language } from "../content/messages";
export function Carousel({
  lang,
  t,
  index,
  select,
  open,
}: {
  lang: Language;
  t: Copy;
  index: number;
  select: (n: number) => void;
  open: () => void;
}) {
  const start = useRef(0);
  const item = projects[index];
  function change(step: number) {
    select((index + step + projects.length) % projects.length);
  }
  return (
    <div
      className="carousel"
      role="group"
      aria-label={t.work}
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") change(1);
        if (e.key === "ArrowLeft") change(-1);
      }}
      onTouchStart={(e) => (start.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        const dx = e.changedTouches[0].clientX - start.current;
        if (Math.abs(dx) > 40) change(dx < 0 ? 1 : -1);
      }}
    >
      <button aria-label={t.prev} onClick={() => change(-1)}>
        <ChevronLeft />
      </button>
      <motion.div
        className="slide"
        key={index}
        initial={{ opacity: 0.5, x: 5 }}
        animate={{ opacity: 1, x: 0 }}
      >
        <Image
          unoptimized
          width={260}
          height={130}
          src={item.image}
          alt={t.preview}
        />
        <div>
          <h3 aria-live="polite">{item.name}</h3>
          <p>{item.description?.[lang] || t.preview}</p>
          <small>{item.stack?.join(" · ") || t.tech + " · " + t.pending}</small>
          <button className="primary" onClick={open}>
            {t.details}
            <ArrowRight />
          </button>
        </div>
      </motion.div>
      <button aria-label={t.next} onClick={() => change(1)}>
        <ChevronRight />
      </button>
      <div className="dots">
        {projects.map((p, i) => (
          <button
            key={p.name}
            aria-label={p.name}
            aria-pressed={i === index}
            onClick={() => select(i)}
          />
        ))}
      </div>
    </div>
  );
}
export function Details({
  index,
  t,
  lang,
}: {
  index: number;
  t: Copy;
  lang: Language;
}) {
  const p = projects[index];
  return (
    <>
      <div>
        <h2>{p.name}</h2>
        <p>{p.description?.[lang] || t.description + " · " + t.pending}</p>
        <p>{p.stack?.join(", ") || t.tech + " · " + t.pending}</p>
        <p>{p.status?.[lang] || t.preview}</p>

        {p.repo && (
          <a href={p.repo} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
        )}
        {p.url && (
          <a href={p.url} target="_blank" rel="noopener noreferrer">
            {t.visit}
          </a>
        )}
      </div>
      <div>
        {(p.gallery || [p.image]).map((src) => (
          <Image
            key={src}
            width={920}
            height={460}
            src={src}
            alt={p.name}
            unoptimized
          />
        ))}
      </div>
    </>
  );
}
