import Image from "next/image";
import { categories, featured } from "../content/data";
import type { Copy } from "../content/messages";
const icons: Record<string, string> = {
  "Spring Boot": "spring",
  "C#": "csharp",
  SQL: "azuresqldatabase",
  "Vue.js": "vuejs",
  AWS: "amazonwebservices",
  ".NET": "skills/dotnetcore",
  Kotlin: "skills/kotlin",
  HTML: "skills/html5",
  CSS: "skills/css3",
  Bootstrap: "skills/bootstrap",
  "Tailwind CSS": "docucloud/tailwindcss",
  Postman: "skills/postman",
  Figma: "skills/figma",
  Git: "skills/git",
  MySQL: "skills/mysql",
  NoSQL: "skills/nosql",
  MongoDB: "skills/mongodb",
  Linux: "skills/linux",
  "VS Code": "skills/vscode",
  React: "fintrack/react",
  "Roblox Studio": "skills/robloxstudio",
  Unity: "skills/unity",
  Ubuntu: "skills/ubuntu",
};
export function Row({ items = featured }: { items?: string[] }) {
  return (
    <ul className="tech flex">
      {items.map((name) => (
        <li key={name}>
          <button
            type="button"
            aria-label={name}
            onClick={(e) => e.currentTarget.focus()}
            onKeyDown={(e) => {
              if (
                e.key === "Escape" &&
                e.currentTarget.querySelector("span")?.checkVisibility()
              ) {
                e.stopPropagation();
                e.currentTarget.dataset.dismissed = "true";
              }
            }}
            onFocus={(e) => delete e.currentTarget.dataset.dismissed}
            onPointerEnter={(e) => delete e.currentTarget.dataset.dismissed}
          >
            <Image
              unoptimized
              width={46}
              height={46}
              alt=""
              src={"/" + (icons[name] || name.toLowerCase()) + ".svg"}
            />
            <span aria-hidden="true">{name}</span>
          </button>
        </li>
      ))}
    </ul>
  );
}
export function Skills({ t }: { t: Copy }) {
  return categories.map((items, i) => (
    <div key={i}>
      <h3>{t.groups[i]}</h3>
      <Row items={items} />
    </div>
  ));
}
