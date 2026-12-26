import Image from "next/image";
import { categories, featured } from "../content/data";
import type { Copy } from "../content/messages";
const icons: Record<string, string> = {
  "Spring Boot": "spring",
  "C#": "csharp",
  SQL: "azuresqldatabase",
  "Vue.js": "vuejs",
  AWS: "amazonwebservices",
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
