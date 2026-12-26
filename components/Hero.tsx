import { ArrowRight, Mail, Mouse, ChevronDown } from "lucide-react";
import Image from "next/image";
import type { Copy } from "../content/messages";
export default function Hero({ t }: { t: Copy }) {
  return (
    <section id="inicio" className="hero frame">
      <div className="scene">
        <Image src="/sky.webp" alt="" fill preload unoptimized />
      </div>
      <div className="avatar">
        <Image src="/cristian.webp" alt={t.portrait} fill preload unoptimized />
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
      <a className="scroll" href="#sobre">
        <Mouse />
        {t.scroll}
        <ChevronDown />
      </a>
    </section>
  );
}
