import type { GetStaticProps } from "next";
import { Layout } from "../components/Layout";
import { Hero } from "../components/Home/Hero";
import { Story } from "../components/Home/Story";
import { Creator } from "../components/Home/Creator";
import { Training } from "../components/Home/Training";
import { Work } from "../components/Home/Work";
import { Recognition } from "../components/Home/Recognition";
import { Testimonials } from "../components/Home/Testimonials";
import { Collaborate } from "../components/Home/Collaborate";
import { EMAIL, INSTAGRAM_URL, LINKEDIN_URL, SITE_URL, TIKTOK_URL } from "../data/links";
import { seo } from "../data/content";
import { useCopy } from "../hooks/useCopy";
import { getPhotos, Photos } from "../lib/photos";

const personStructuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "Mareta Ayu Handanari",
      alternateName: "maretacodes",
      inLanguage: ["id", "en"],
    },
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#mareta`,
      name: "Mareta Ayu Handanari",
      alternateName: ["Mareta Ayu", "maretacodes"],
      url: SITE_URL,
      image: `${SITE_URL}/images/portrait.jpg`,
      email: `mailto:${EMAIL}`,
      jobTitle: ["AI Corporate Trainer", "Software Engineer"],
      worksFor: { "@type": "Organization", name: "Ruangguru" },
      alumniOf: [
        { "@type": "CollegeOrUniversity", name: "Universitas Terbuka" },
        { "@type": "CollegeOrUniversity", name: "Politeknik Negeri Bandung" },
      ],
      sameAs: [LINKEDIN_URL, INSTAGRAM_URL, TIKTOK_URL],
      knowsLanguage: ["id", "en"],
      knowsAbout: [
        "Software Engineering",
        "Artificial Intelligence",
        "AI Corporate Training",
        "Vibe Coding",
        "Education Technology",
        "Mentoring",
        "UI/UX Design",
      ],
    },
  ],
};

export default function HomePage({ photos }: { photos: Photos }) {
  const tr = useCopy();

  return (
    <Layout
      pageTitle={tr(seo.home.title)}
      description={tr(seo.home.description)}
      path="/"
      localized
      jsonLd={personStructuredData}
      contactPhoto={photos.contact}
    >
      <Hero photos={photos} />
      <Story photos={photos} />
      <Creator photos={photos} />
      <Training photos={photos} />
      <Testimonials />
      <Recognition photos={photos} />
      <Work />
      <Collaborate photos={photos} />
    </Layout>
  );
}

export const getStaticProps: GetStaticProps = async () => ({
  props: { photos: getPhotos() },
});
