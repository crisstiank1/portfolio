import { ArrowRight, Mail, Mouse, ChevronDown } from "lucide-react";
import { useEffect, useRef } from "react";
import Image from "next/image";
import type { Copy } from "../content/messages";
export default function Hero({ t }: { t: Copy }) {
  const hero = useRef<HTMLElement>(null);
  useEffect(() => {
    const element = hero.current!;
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries)
        entry.target.classList.toggle("in-view", entry.isIntersecting);
    });
    observer.observe(element);
    document
      .querySelectorAll(".logo")
      .forEach((logo) => observer.observe(logo));
    const desktop = matchMedia(
      "(pointer:fine) and (min-width:961px) and (prefers-reduced-motion:no-preference)",
    );
    function reset() {
      element.style.removeProperty("--depth");
      element.style.removeProperty("--lift");
    }
    function move(e: PointerEvent) {
      if (!desktop.matches) return;
      const rect = element.getBoundingClientRect();
      element.style.setProperty(
        "--depth",
        ((e.clientX - rect.left) / rect.width - 0.5) * 15 + "px",
      );
      element.style.setProperty(
        "--lift",
        ((e.clientY - rect.top) / rect.height - 0.5) * 5 + "px",
      );
    }
    desktop.addEventListener("change", reset);
    element.addEventListener("pointermove", move);
    element.addEventListener("pointerleave", reset);
    return () => {
      observer.disconnect();
      desktop.removeEventListener("change", reset);
      element.removeEventListener("pointermove", move);
      element.removeEventListener("pointerleave", reset);
    };
  }, []);
  return (
    <section ref={hero} id="inicio" className="hero frame">
      <div className="scene" aria-hidden="true">
        <div className="panorama">
          <Image src="/sky.webp" alt="" fill preload unoptimized />

          <div className="moon" />
          <div className="cloud far" />
          <div className="cloud near" />
          <div className="windows" />
          <div className="energy" />
          <div className="reflection" />
        </div>
        <div className="dust">
          {Array.from({ length: 22 }, (_, i) => (
            <span
              key={i}
              style={{
                left: ((i * 37 + 9) % 99) + "%",
                bottom: ((i * 23 + 2) % 78) + "%",
                animationDelay: -i * 1.7 + "s",
                animationDuration: 9 + (i % 7) * 2 + "s",
              }}
            />
          ))}
        </div>
      </div>
      <div className="avatar">
        <picture>
          <source media="(max-width: 960px)" srcSet="/avatar-small.webp" />
          <Image
            src="/avatarportfolio.webp"
            alt={t.portrait}
            fill
            loading="eager"
            fetchPriority="high"
            unoptimized
          />
        </picture>
      </div>
      <div className="intro">
        <h1>
          Cristian <em>Rueda</em>
        </h1>
        <h2>
          Full Stack <em>Developer</em>
        </h2>
        <p>{t.tag}</p>
        <div className="flex gap-4">
          <a className="primary" href="#proyectos">
            {t.projects}
            <ArrowRight />
          </a>
          <a className="pill" href="#contacto">
            <Mail />
            {t.contact}
          </a>
        </div>
      </div>
      <div className="editor" aria-hidden="true">
        <div>● ● ●</div>
        <pre>
          &lt;<span>Code</span>&gt;{"\n    "}&lt;<span>Innovate</span> /&gt;
          {"\n    "}&lt;<span>Build</span> /&gt;{"\n"}&lt;/<span>Code</span>&gt;
          <b>▏</b>
        </pre>
      </div>
      <a className="scroll" href="#resumen">
        <Mouse />
        {t.scroll}
        <ChevronDown />
      </a>
    </section>
  );
}
