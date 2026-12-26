import { existsSync } from "node:fs";
import { language } from "./layout";
import Portfolio from "../components/Portfolio";
export default async function Page() {
  return (
    <Portfolio
      lang={await language()}
      cv={existsSync("public/cv/Cristian-Rueda.pdf")}
      year={new Date().getFullYear()}
    />
  );
}
