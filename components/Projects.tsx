import DocuCloudCover from "./DocuCloudCover";
import styles from "./ProjectGallery.module.css";
import { useState, useRef } from "react";
import Image from "next/image";
import {
  ArrowRight,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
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
        {item.name === "DocuCloud" ? (
          <DocuCloudCover lang={lang} />
        ) : (
          <Image
            unoptimized
            style={item.coverAlt ? { height: "auto" } : undefined}
            width={item.coverAlt ? 480 : 260}
            height={item.coverAlt ? 270 : item.gallery ? 146 : 130}
            src={item.image}
            alt={
              item.coverAlt?.[lang] ?? item.gallery?.[0].alt[lang] ?? t.preview
            }
          />
        )}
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
function Gallery({
  images,
  lang,
}: {
  images: NonNullable<(typeof projects)[number]["gallery"]>;
  lang: Language;
}) {
  const [current, choose] = useState(0);
  const shot = images[current];
  return (
    <figure className={styles.gallery}>
      <a
        className={styles.screen}
        href={typeof shot.src === "string" ? shot.src : shot.src[lang]}
        target="_blank"
        rel="noopener noreferrer"
      >
        {shot.cover ? (
          <DocuCloudCover lang={lang} />
        ) : (
          <Image
            src={typeof shot.src === "string" ? shot.src : shot.src[lang]}
            alt={shot.alt[lang]}
            unoptimized
            fill
          />
        )}
      </a>
      <div className={styles.thumbs} data-wrap={images.length > 6 || undefined}>
        {images.map((photo, i) => (
          <button
            key={photo.alt.es}
            aria-label={photo.alt[lang]}
            aria-pressed={i === current}
            onClick={() => choose(i)}
          >
            <Image
              src={
                typeof photo.thumbnail === "string"
                  ? photo.thumbnail
                  : photo.thumbnail[lang]
              }
              alt=""
              unoptimized
              fill
            />
          </button>
        ))}
      </div>
      <figcaption aria-live="polite">
        <span>
          {current + 1} / {images.length}
        </span>
        {shot.caption[lang]}
      </figcaption>
    </figure>
  );
}
function revealTechnology(button: HTMLButtonElement) {
  delete button.dataset.dismissed;
  const label = button.querySelector("span")!;
  const center = button.getBoundingClientRect().left + button.offsetWidth / 2;
  const edge = label.offsetWidth / 2 + 8;
  const shift = Math.max(
    edge - center,
    Math.min(0, innerWidth - edge - center),
  );
  button.style.setProperty("--shift", shift + "px");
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
        {p.overview ? (
          <>
            <strong>{p.status?.[lang]}</strong>
            {p.repoCreatedAt && (
              <div className={styles.created}>
                <CalendarDays aria-hidden="true" />
                <span>
                  {t.repoCreated}{" "}
                  <time dateTime={p.repoCreatedAt}>
                    {new Intl.DateTimeFormat(lang, {
                      dateStyle: "long",
                      timeZone: "UTC",
                    }).format(new Date(p.repoCreatedAt))}
                  </time>
                </span>
              </div>
            )}
            <p>{p.overview[lang]}</p>
            <p>{p.role?.[lang]}</p>
            {p.contributions?.map(({ area, text }) => (
              <p key={typeof area === "string" ? area : area.es}>
                <b>{typeof area === "string" ? area : area[lang]}.</b>{" "}
                {text[lang]}
              </p>
            ))}
            <h3>{t.tech}</h3>
            <ul className={styles.stack}>
              {p.technologies?.map(({ name, icon }) => (
                <li key={name}>
                  <button
                    type="button"
                    aria-label={name}
                    onKeyDown={(e) => {
                      if (e.key === "Escape") {
                        e.stopPropagation();
                        e.currentTarget.dataset.dismissed = "true";
                      }
                    }}
                    onPointerEnter={(e) => revealTechnology(e.currentTarget)}
                    onFocus={(e) => revealTechnology(e.currentTarget)}
                    onClick={(e) => {
                      e.currentTarget.focus();
                      revealTechnology(e.currentTarget);
                    }}
                  >
                    <Image
                      src={icon}
                      width={24}
                      height={24}
                      alt=""
                      unoptimized
                    />
                    <span aria-hidden="true">{name}</span>
                  </button>
                </li>
              ))}
            </ul>
          </>
        ) : (
          <>
            <p>{p.description?.[lang] || t.description + " · " + t.pending}</p>
            <p>{p.stack?.join(", ") || t.tech + " · " + t.pending}</p>
            <p>{p.status?.[lang] || t.preview}</p>
          </>
        )}
        {p.repo && (
          <a href={p.repo} target="_blank" rel="noopener noreferrer">
            {t.repository}
          </a>
        )}
        {p.url && (
          <a href={p.url} target="_blank" rel="noopener noreferrer">
            {t.visit}
          </a>
        )}
        {p.upcoming && (
          <small className={styles.upcoming}>{p.upcoming[lang]}</small>
        )}
      </div>
      {p.gallery?.length ? (
        <Gallery key={p.name} images={p.gallery} lang={lang} />
      ) : (
        <div>
          <Image
            width={920}
            height={460}
            src={p.image}
            alt={p.name}
            unoptimized
          />
        </div>
      )}
    </>
  );
}
