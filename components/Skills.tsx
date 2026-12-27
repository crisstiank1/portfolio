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
          <Image
            unoptimized
            width={46}
            height={46}
            alt=""
            src={"/" + (icons[name] || name.toLowerCase()) + ".svg"}
          />
          {name}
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
