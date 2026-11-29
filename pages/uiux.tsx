import React from "react";
import { Layout } from "../components";
import { PortfolioDetailUIUX } from "../components/Portfolio/PortfolioDetailUIUX";

export default function UIUXPage() {
  return (
    <Layout
      pageTitle="UI/UX Design Projects"
      description="UI/UX and web design projects by Mareta Ayu Handanari for Ruangguru, Usetada and other teams."
      path="/uiux"
    >
      <PortfolioDetailUIUX />
    </Layout>
  );
}
