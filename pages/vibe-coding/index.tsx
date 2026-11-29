import type { GetStaticProps } from "next";
import { useState } from "react";
import { Layout } from "../../components/Layout";
import { Testimonials } from "../../components/Home/Testimonials";
import { BookingForm } from "../../components/VibeCoding/BookingForm";
import { Faq } from "../../components/VibeCoding/Faq";
import { Pricing } from "../../components/VibeCoding/Pricing";
import { ProgramHero } from "../../components/VibeCoding/ProgramHero";
import { Steps } from "../../components/VibeCoding/Steps";
import { program } from "../../data/vibeCoding";
import { useCopy } from "../../hooks/useCopy";
import type { PlanId } from "../../lib/vibeCodingDb";
import { getPhotos, Photos } from "../../lib/photos";

export default function VibeCodingPage({ photos }: { photos: Photos }) {
  const tr = useCopy();
  const [plan, setPlan] = useState<PlanId | "">("");

  const choose = (selected: PlanId) => {
    setPlan(selected);
    document.getElementById("booking")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <Layout
      pageTitle={tr(program.seo.title)}
      description={tr(program.seo.description)}
      path="/vibe-coding"
      localized
      contactPhoto={photos.contact}
    >
      <ProgramHero photo={photos.mentoring ?? photos.creator} />
      <Steps />
      <Pricing onSelect={choose} />
      <Testimonials variant="program" />
      <Faq />
      <BookingForm plan={plan} onPlanChange={setPlan} />
    </Layout>
  );
}

export const getStaticProps: GetStaticProps = async () => ({
  props: { photos: getPhotos() },
});
