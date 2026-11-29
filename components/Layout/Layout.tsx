import { ReactNode } from "react";
import Head from "next/head";
import Script from "next/script";
import { useRouter } from "next/router";
import { Analytics } from "@vercel/analytics/react";
import { Header } from "../Header";
import { SectionFooter } from "../Section/SectionFooter";
import { SITE_URL } from "../../data/links";

type LayoutProps = {
  children: ReactNode;
  pageTitle: string;
  description?: string;
  /** Path without the language prefix, e.g. "/about". Enables the canonical URL. */
  path?: string;
  /** True when the page has real Indonesian and English versions. */
  localized?: boolean;
  noindex?: boolean;
  ogImage?: string;
  ogType?: "website" | "article";
  jsonLd?: object;
  withHeader?: boolean;
  contactPhoto?: string;
};

const DEFAULT_DESCRIPTION =
  "Mareta Ayu Handanari is a software engineer who loves teaching, sharing education, technology and AI as @maretacodes.";

const absolute = (url: string) => (url.startsWith("http") ? url : `${SITE_URL}${url}`);

function Layout({
  children,
  withHeader = true,
  pageTitle,
  description = DEFAULT_DESCRIPTION,
  path,
  localized = false,
  noindex = false,
  ogImage = "/images/og.jpg",
  ogType = "website",
  jsonLd,
  contactPhoto,
}: LayoutProps) {
  const { locale } = useRouter();
  const fullTitle = pageTitle.includes("Mareta") ? pageTitle : `${pageTitle} | Mareta Ayu Handanari`;

  const suffix = path === "/" ? "" : path;
  const idUrl = `${SITE_URL}${suffix || "/"}`;
  const enUrl = `${SITE_URL}/en${suffix}`;
  const canonical = path === undefined ? undefined : localized && locale === "en" ? enUrl : idUrl;
  const image = absolute(ogImage);

  return (
    <>
      <Head>
        <title>{fullTitle}</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="description" content={description} />
        <meta name="author" content="Mareta Ayu Handanari" />
        <meta name="robots" content={noindex ? "noindex, follow" : "index, follow, max-image-preview:large"} />
        {canonical && <link rel="canonical" href={canonical} />}
        {path !== undefined && localized && (
          <>
            <link rel="alternate" hrefLang="id" href={idUrl} />
            <link rel="alternate" hrefLang="en" href={enUrl} />
            <link rel="alternate" hrefLang="x-default" href={idUrl} />
          </>
        )}

        <meta property="og:type" content={ogType} />
        <meta property="og:site_name" content="Mareta Ayu Handanari" />
        <meta property="og:locale" content={locale === "en" ? "en_US" : "id_ID"} />
        <meta property="og:title" content={fullTitle} />
        <meta property="og:description" content={description} />
        {canonical && <meta property="og:url" content={canonical} />}
        <meta property="og:image" content={image} />

        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={fullTitle} />
        <meta name="twitter:description" content={description} />
        <meta name="twitter:image" content={image} />

        {jsonLd && (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
          />
        )}
      </Head>
      {/* The id must not be "clarity": that would shadow window.clarity and break the tag. */}
      <Script id="ms-clarity" strategy="afterInteractive">
        {`(function(c,l,a,r,i,t,y){
            c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
            t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
            y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
        })(window, document, "clarity", "script", "myti20rwvy");`}
      </Script>
      {withHeader && <Header />}
      <main id="main-content">{children}</main>
      <SectionFooter photo={contactPhoto} />
      <Analytics />
    </>
  );
}

export { Layout };
