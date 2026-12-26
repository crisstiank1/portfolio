import "./style.css";
import { cookies } from "next/headers";
import { messages } from "../content/messages";
export async function language() {
  return (await cookies()).get("language")?.value === "en" ? "en" : "es";
}
export async function generateMetadata() {
  const lang = await language();
  const title = "Cristian Rueda | Full Stack Developer";
  const description = messages[lang].tag;
  return {
    title,
    description,
    robots: { index: false, follow: false },
    metadataBase: new URL(
      "https://" + (process.env.VERCEL_URL || "localhost:3000"),
    ),
    openGraph: {
      title,
      description,
      locale: lang === "es" ? "es_CO" : "en_US",
      images: ["/share.jpg"],
    },
  };
}
export default async function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang={await language()}>
      <body>{children}</body>
    </html>
  );
}
