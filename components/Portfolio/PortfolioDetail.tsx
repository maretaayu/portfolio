import { Card } from "../Card";
import type { CardProps } from "../Card";

type PortfolioDetailProps = {
  portfolioItems: CardProps[];
  portfolioTitle: string;
};

function PortfolioDetail({ portfolioItems, portfolioTitle }: PortfolioDetailProps) {
  return (
    <section className="container-page pb-20 pt-32">
      <h1 className="heading-section">{portfolioTitle} projects</h1>
      <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {portfolioItems.map((item) => (
          <Card key={item.title} {...item} />
        ))}
      </div>
    </section>
  );
}

export { PortfolioDetail };
