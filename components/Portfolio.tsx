"use client";
import { useEffect, useState, useRef } from "react";
import {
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
import { email, socials, education, certificates } from "../content/data";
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
  const [panel, setPanel] = useState(0);
  const [copied, mark] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const reduced = useReducedMotion();
  function show(id: number) {
    setPanel(id);
    dialog.current?.showModal();
  }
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
      const y = window.scrollY + 90;
      const current = ids
        .filter((id) => {
          const node = document.getElementById(id);
          return node && node.offsetTop <= y;
        })
        .sort(
          (a, b) =>
            document.getElementById(b)!.offsetTop -
            document.getElementById(a)!.offsetTop,
        );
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
  }, []);
  function label(i: number) {
    return (
      <strong>
        0{i + 1}.　{t.sections[i]}
      </strong>
    );
  }
  return (
    <MotionConfig reducedMotion="user">
      <a className="skip" href="#inicio">
        {t.skip}
      </a>
      <header
        onKeyDown={(e) => {
          if (e.key === "Escape") toggle(false);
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
              onClick={() => toggle(false)}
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
        {cv ? (
          <a className="pill" download href="/cv/Cristian-Rueda.pdf">
            {t.cv}
            <Download />
          </a>
        ) : (
          <button className="pill" onClick={() => show(6)}>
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
      <main onClick={() => toggle(false)}>
        <Hero t={t} />
        <div className="cards">
          <section className="frame about" id="sobre">
            {label(0)}
            <h2>{t.about}</h2>
            <p>{t.short}</p>
            <button className="pill" onClick={() => show(0)}>
              {t.more}
              <ArrowRight />
            </button>
          </section>
          <section className="frame skills" id="skills">
            {label(1)}
            <h2>{t.stack}</h2>
            <button className="pill" onClick={() => show(1)}>
              {t.all}
              <ArrowRight />
            </button>
            <Row />
          </section>
          <section id="proyectos" className="frame projects">
            {label(2)}
            <h2>{t.work}</h2>
            <Carousel
              index={index}
              select={select}
              t={t}
              lang={lang}
              open={() => show(2)}
            />
          </section>
          <section id="contacto" className="frame contact">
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
              {label(i + 4)}
              <div className="flex items-center gap-5">
                {i ? <Award /> : <GraduationCap />}
                {list.length ? (
                  <button className="pill" onClick={() => show(i + 4)}>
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
      </main>
      <footer>
        <Logo />
        <i />
        Cristian Rueda <span className="ml-auto">© {year}</span>
      </footer>
      <dialog
        ref={dialog}
        aria-labelledby="heading"
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close();
        }}
      >
        <motion.div
          key={panel}
          initial={reduced ? false : { y: 12, opacity: 0.3 }}
          animate={{ y: 0, opacity: 1 }}
        >
          <button
            aria-label={t.close}
            className="close"
            onClick={() => dialog.current?.close()}
          >
            <X />
          </button>
          <h2 id="heading">{t.sections[panel] || t.cv}</h2>
          {panel === 6 && <p>{t.soon}</p>}
          {panel === 0 && (
            <>
              <p>{t.bio}</p>
              <p>{t.growth}</p>
            </>
          )}
          {panel === 1 && <Skills t={t} />}
          {panel === 2 && <Details lang={lang} index={index} t={t} />}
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
                  <a href={item.url} target="_blank" rel="noopener noreferrer">
                    {item.credential || item.name}
                  </a>
                )}
              </article>
            ))}
        </motion.div>
      </dialog>
    </MotionConfig>
  );
}
