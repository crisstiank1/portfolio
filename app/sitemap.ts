export default function sitemap() {
  return process.env.VERCEL_URL
    ? [{ url: "https://" + process.env.VERCEL_URL }]
    : [];
}
