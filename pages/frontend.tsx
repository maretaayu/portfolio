import React from "react";
import { Layout } from "../components";
import { PortfolioDetailFrontend } from "../components/Portfolio/PortfolioDetailFrontend";

export default function FrontendPage() {
  return (
    <Layout
      pageTitle="Frontend Engineering Projects"
      description="Frontend and AI product work by Mareta Ayu Handanari, including AiRIS by Ruangguru and a design system."
      path="/frontend"
    >
      <PortfolioDetailFrontend />
    </Layout>
  );
}
