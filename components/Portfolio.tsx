"use client";
import { useEffect, useState, useRef } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Download,
  Mail,
  Copy,
  Menu,
  X,
  GraduationCap,
  Award,
  Check,
} from "lucide-react";
import { MotionConfig, motion, useReducedMotion } from "motion/react";
import Image from "next/image";
import { messages, type Language } from "../content/messages";
import {
  email,
  socials,
  projects,
  education,
  certificates,
} from "../content/data";
import Hero from "./Hero";
import { Row, Skills } from "./Skills";
import { Carousel, Details } from "./Projects";
const ids = [
  "inicio",
  "proyectos",
  "sobre",
  "skills",
  "contacto",
  "formacion",
  "certificaciones",
];
const sectionIds = [ids[2], ids[3], ids[1], ids[4], ids[5], ids[6]];
function Logo() {
  return (
    <a className="logo" href="#inicio" aria-label="Cristian Rueda">
      <Image src="/cr.webp" alt="" width={64} height={64} unoptimized />
      <Image
        className="hud"
        src="/hud.webp"
        alt=""
        width={64}
        height={64}
        unoptimized
      />
    </a>
  );
}
function CircuitLights() {
  return (
    <svg
      className="ambience traces"
      aria-hidden="true"
      viewBox="0 0 680 210"
      preserveAspectRatio="xMidYMid slice"
    >
      {[0, 180].map((angle) => (
        <g key={angle} transform={`rotate(${angle} 340 105)`}>
          {[
            "M0 1h230l21 21h102l17-17h230l27 27h53",
            "M45 8h162l35 35h124l29-29h168l57 57h60",
            "M102 27h98l33 33h152l34-34h85l52 52h124",
            "M0 40h95l56 56h529",
          ].map((d, i) => (
            <g
              key={d}

              style={{
                animationDelay: -(i * 2.7 + angle / 60) + "s",
                animationDuration: 8 + i + "s",
              }}
            >
              {[6, 3, 1, 0.06].map((length) => (
                <path
                  key={length}
                  d={d}
                  pathLength="100"
                  strokeDasharray={length + " " + (100 - length)}
                  style={{ "--tail": length - 0.06 } as React.CSSProperties}
                  strokeDashoffset={length - 0.06}
                />
              ))}
            </g>
          ))}
        </g>
      ))}
    </svg>
  );
}
function RiverScene({ filterId }: { filterId: string }) {
  return (
    <span className="riverScene" aria-hidden="true">
      <span className="branches" />

      <svg width="0" height="0" style={{ position: "absolute" }}>
        <defs>
          <filter id={filterId} colorInterpolationFilters="sRGB">
            <feTurbulence
              type="fractalNoise"
              baseFrequency=".014 .18"
              numOctaves="2"
              seed="7"
              result="waves"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="waves"
              scale="8"
              xChannelSelector="R"
              yChannelSelector="G"
            >
              <animate
                attributeName="scale"
                values="2;12;2"
                dur="4.8s"
                repeatCount="indefinite"
              />
            </feDisplacementMap>
          </filter>
        </defs>
      </svg>
      <span className="water">
        <span style={{ filter: "url(#" + filterId + ") brightness(1.22)" }} />
      </span>
      <span className="petals">
        {Array.from({ length: 10 }, (_, i) => (
          <i
            key={i}
            style={{
              left: 71 + i * 3 + "%",
              animationDelay: -i * 1.67 + "s",
              animationDuration: 6 + (i % 4) + "s",
            }}
          />
        ))}
      </span>
    </span>
  );
}
export default function Portfolio({
  lang,
  cv,
  year,
}: {
  lang: Language;
  cv: boolean;
  year: number;
}) {
  const t = messages[lang];
  const [menu, toggle] = useState(false);
  const [active, highlight] = useState("inicio");
  const [index, select] = useState(0);

  const [panel, setPanel] = useState(-1);
  const [notice, notify] = useState(false);
  const previous = useRef<{ button: HTMLElement; scroll: number } | null>(null);
  const heading = useRef<HTMLHeadingElement>(null);

  const [copied, mark] = useState(false);
  const reduced = useReducedMotion();

  const inDetail = panel >= 0;
  function show(id: string, button: HTMLElement) {
    previous.current = { button, scroll: window.scrollY };
    location.hash = id;
  }
  function back() {
    if (previous.current || history.state?.portfolioDetail) history.back();
    else location.hash = "inicio";
  }
  useEffect(() => {
    function navigate() {
      const [hash, project] = location.hash.slice(1).split("/");
      const section = sectionIds.indexOf(hash);
      const detail = section !== 3 ? section : -1;
      setPanel(detail);
      if (detail === 2) {
        const position = projects.findIndex(
          (item) => item.name.toLowerCase() === project,
        );
        select(Math.max(0, position));
      }
      if (detail >= 0 && previous.current)
        history.replaceState({ ...history.state, portfolioDetail: true }, "");
      toggle(false);
      notify(false);
    }
    navigate();
    window.addEventListener("hashchange", navigate);
    return () => window.removeEventListener("hashchange", navigate);
  }, []);
  useEffect(() => {
    if (panel >= 0) {
      window.scrollTo({ top: 0, behavior: "instant" });
      heading.current?.focus({ preventScroll: true });
      function escape(event: KeyboardEvent) {
        if (event.key === "Escape") back();
      }
      window.addEventListener("keydown", escape);
      return () => window.removeEventListener("keydown", escape);
    }
    const origin = previous.current;
    previous.current = null;
    const anchor = document.getElementById(location.hash.slice(1));
    if (origin && !anchor?.closest("#inicio,#contacto")) {
      window.scrollTo({ top: origin.scroll, behavior: "instant" });
      origin.button.focus({ preventScroll: true });
    } else if (anchor) anchor.scrollIntoView({ behavior: "instant" });
  }, [panel]);
  function change() {
    document.cookie =
      "language=" +
      (lang === "es" ? "en" : "es") +
      "; Path=/; Max-Age=31536000; SameSite=Lax";
    location.reload();
  }
  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      mark(true);
      setTimeout(() => mark(false), 2500);
    } catch {
      window.prompt(t.copy, email);
    }
  }
  useEffect(() => {
    function update() {
      if (panel >= 0) {
        highlight(sectionIds[panel]);
        return;
      }
      const y = window.scrollY + 90;
      const sectionNode = (id: string) =>
        document.getElementById("resumen-" + id) || document.getElementById(id);
      const current = ids
        .filter((id) => {
          const node = sectionNode(id);
          return node && node.offsetTop <= y;
        })
        .sort((a, b) => sectionNode(b)!.offsetTop - sectionNode(a)!.offsetTop);
      const hash = location.hash.slice(1);
      const currentTarget = document.getElementById(hash);
      const stuckAtEnd =
        window.scrollY + innerHeight >=
        document.documentElement.scrollHeight - 1;
      const selected =
        currentTarget &&
        (Math.abs(currentTarget.getBoundingClientRect().top - 82) < 4 ||
          (stuckAtEnd &&
            currentTarget.getBoundingClientRect().top < innerHeight));
      highlight(selected ? hash : current[0] || "inicio");
    }
    update();
    window.addEventListener("scroll", update);
    window.addEventListener("hashchange", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("hashchange", update);
    };
  }, [panel]);
  function label(i: number) {
    return (
      <strong>
        0{i + 1}.　{t.sections[i]}
      </strong>
    );
  }
  return (
    <MotionConfig reducedMotion="user">
      <a
        className="skip"
        href={inDetail ? "#heading" : "#inicio"}
        onClick={() => heading.current?.focus()}
      >
        {t.skip}
      </a>
      <header
        onKeyDown={(e) => {
          if (e.key === "Escape" && (notice || menu)) {
            e.stopPropagation();
            toggle(false);
            notify(false);
          }
        }}
      >
        <Logo />
        <i />
        <nav id="links" className={menu ? "open" : ""}>
          {t.nav.map((name, i) => (
            <a
              key={name}
              href={"#" + ids[i]}
              aria-current={active === ids[i] ? "location" : undefined}
              onClick={(e) => {
                toggle(false);
                if (
                  [1, 2, 3].includes(i) &&
                  !e.ctrlKey &&
                  !e.metaKey &&
                  !e.shiftKey
                ) {
                  e.preventDefault();
                  if (inDetail) location.replace("#" + ids[i]);
                  else show(ids[i], e.currentTarget);
                }
              }}
            >
              {name}
            </a>
          ))}
        </nav>
        <button
          className="pill lang"
          aria-label={lang === "es" ? "Switch to English" : "Cambiar a español"}
          onClick={change}
        >
          <span className={lang === "es" ? "selected" : ""}>ES</span> /{" "}
          <span className={lang === "en" ? "selected" : ""}>EN</span>
        </button>
        {notice && <output className="cv-status">{t.soon}</output>}
        {cv ? (
          <a className="pill" download href="/cv/Cristian-Rueda.pdf">
            {t.cv}
            <Download />
          </a>
        ) : (
          <button
            className="pill"
            onClick={() => notify(!notice)}
            aria-expanded={notice}
          >
            {t.cv}
            <Download />
          </button>
        )}
        <button
          aria-label={t.menu}
          aria-expanded={menu}
          aria-controls="links"
          className="menu"
          onClick={() => toggle(!menu)}
        >
          {menu ? <X /> : <Menu />}
        </button>
      </header>
      <main
        onClick={() => {
          toggle(false);
          notify(false);
        }}
      >
        <div hidden={panel >= 0}>
          <Hero t={t} />
          <div id="resumen" className="cards">
            <section className="frame about" id="resumen-sobre">
              <CircuitLights />
              {label(0)}
              <h2>{t.about}</h2>
              <p>{t.short}</p>
              <button
                className="pill"
                onClick={(e) => show(ids[2], e.currentTarget)}
              >
                {t.more}
                <ArrowRight />
              </button>
            </section>
            <section className="frame skills" id="resumen-skills">
              <CircuitLights />
              {label(1)}
              <h2>{t.stack}</h2>
              <button
                className="pill"
                onClick={(e) => show(ids[3], e.currentTarget)}
              >
                {t.all}
                <ArrowRight />
              </button>
              <Row />
            </section>
            <section
              id="resumen-proyectos"
              className="frame projects landscape"
            >
              <span aria-hidden="true" className="ambience" />
              <RiverScene filterId="projectWater" />
              {label(2)}
              <h2>{t.work}</h2>
              <Carousel
                index={index}
                select={select}
                t={t}
                lang={lang}
                open={() =>
                  show(
                    ids[1] + "/" + projects[index].name.toLowerCase(),
                    document.activeElement as HTMLElement,
                  )
                }
              />
            </section>
            <section id="contacto" className="frame contact landscape">
              <span aria-hidden="true" className="ambience" />
              <RiverScene filterId="contactWater" />
              {label(3)}
              <h2>{t.talk}</h2>
              <p>{t.question}</p>
              <a className="primary" href={"mailto:" + email}>
                {t.send}
                <ArrowRight />
              </a>
              <div className="social">
                {socials.map(([name, url]) => (
                  <a
                    key={name}
                    href={url}
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    <Image
                      width={20}
                      height={20}
                      src={"/" + name.toLowerCase() + ".svg"}
                      alt=""
                    />
                    {name} / {url.split("/").pop()}
                  </a>
                ))}
                <div>
                  <a href={"mailto:" + email}>
                    <Mail />
                    {email}
                  </a>
                  <button aria-label={t.copy} title={t.copy} onClick={copy}>
                    {copied ? <Check /> : <Copy />}
                  </button>
                </div>
                <output>{copied ? t.copied : ""}</output>
              </div>
            </section>
            {[education, certificates].map((list, i) => (
              <section key={i} id={ids[i + 5]} className="frame record">
                <span aria-hidden="true" className="ambience" />
                {label(i + 4)}
                <div className="flex items-center gap-5">
                  {i ? <Award /> : <GraduationCap />}
                  {list.length ? (
                    <button
                      className="pill"
                      onClick={(e) => show(ids[i + 5], e.currentTarget)}
                    >
                      {t.all}
                      <ArrowRight />
                    </button>
                  ) : (
                    <h2>{t.pending}</h2>
                  )}
                </div>
              </section>
            ))}
          </div>
        </div>
        {panel >= 0 && (
          <motion.section
            className="detail"
            key={panel}
            initial={reduced ? false : { opacity: 0.5, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            aria-labelledby="heading"
          >
            <button className="back" onClick={back}>
              <ArrowLeft />
              {t.back}
            </button>
            {label(panel)}
            <h1 ref={heading} tabIndex={-1} id="heading">
              {[t.nav[2], t.stack, t.nav[1]][panel] || t.sections[panel]}
            </h1>
            {panel === 0 && (
              <div className="story">
                <div>
                  <p>{t.bio}</p>
                  <p>{t.growth}</p>
                  <a className="primary" href="#contacto">
                    {t.contact}
                    <ArrowRight />
                  </a>
                </div>
                <Image
                  src="/avatar-small.webp"
                  alt={t.portrait}
                  unoptimized
                  width={640}
                  height={751}
                />
              </div>
            )}
            {panel === 1 && (
              <div className="catalog">
                <Skills t={t} />
              </div>
            )}
            {panel === 2 && (
              <>
                <div className="choices">
                  {projects.map((p, i) => (
                    <button
                      className="pill"
                      key={p.name}
                      aria-pressed={index === i}
                      onClick={() => {
                        select(i);
                        history.replaceState(
                          history.state,
                          "",
                          "#proyectos/" + p.name.toLowerCase(),
                        );
                      }}
                    >
                      {p.name}
                    </button>
                  ))}
                </div>
                <article className="case-study" aria-live="polite">
                  <Details lang={lang} index={index} t={t} />
                </article>
              </>
            )}
            {(panel === 4 || panel === 5) &&
              (panel === 4 ? education : certificates).map((item) => (
                <article key={item.name}>
                  <h3>{item.name}</h3>
                  {"earned" in item && t.state[item.earned ? 0 : 1]}{" "}
                  {item.institution} · {item.date} · {item.status[lang]}
                  <p>{item.description?.[lang]}</p>
                  {item.logo && (
                    <Image src={item.logo} width={46} height={46} alt="" />
                  )}
                  {item.url && (
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {item.credential || item.name}
                    </a>
                  )}
                </article>
              ))}
          </motion.section>
        )}
      </main>
      <footer>
        <Logo />
        <i />
        Cristian Rueda <span className="ml-auto">© {year}</span>
      </footer>
    </MotionConfig>
  );
}
