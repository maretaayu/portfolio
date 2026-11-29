import { Layout } from "../components";
import { EbookSection } from "../components/Ebook/EbookSection";

export default function EbooksPage() {
  return (
    <Layout
      pageTitle="E-book Fullstack Design & Development"
      description="A practical e-book by Mareta Ayu Handanari on HTML, CSS, JavaScript, React and UI/UX for people who learn by building."
      path="/ebooks"
    >
      <div className="pt-[72px]">
        <EbookSection />
      </div>
    </Layout>
  );
}
