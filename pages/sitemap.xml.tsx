import type { GetServerSideProps } from "next";
import { SITE_URL } from "../data/links";

/** Pages with both an Indonesian and an English version. */
const LOCALIZED = ["/", "/about", "/vibe-coding"];
const SINGLE = ["/uiux", "/frontend", "/ebooks"];

function localizedEntries(path: string) {
  const suffix = path === "/" ? "" : path;
  const id = `${SITE_URL}${suffix || "/"}`;
  const en = `${SITE_URL}/en${suffix}`;
  const alternates = [
    ["id", id],
    ["en", en],
    ["x-default", id],
  ]
    .map(([lang, href]) => `<xhtml:link rel="alternate" hreflang="${lang}" href="${href}"/>`)
    .join("");

  return [id, en].map((url) => `<url><loc>${url}</loc>${alternates}</url>`);
}

export const getServerSideProps: GetServerSideProps = async ({ res }) => {
  const entries = [
    ...LOCALIZED.flatMap(localizedEntries),
    ...SINGLE.map((path) => `<url><loc>${SITE_URL}${path}</loc></url>`),
  ];

  res.setHeader("Content-Type", "application/xml; charset=utf-8");
  res.setHeader("Cache-Control", "public, s-maxage=3600, stale-while-revalidate=86400");
  res.end(
    `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">${entries.join("")}</urlset>`
  );

  return { props: {} };
};

export default function Sitemap() {
  return null;
}
