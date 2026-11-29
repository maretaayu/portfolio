import type { GetStaticProps } from "next";
import Image from "next/image";
import { Layout } from "../components/Layout";
import { Recognition } from "../components/Home/Recognition";
import { seo } from "../data/content";
import { aboutPage, education, Entry, experience, skills, teaching } from "../data/about";
import { useCopy } from "../hooks/useCopy";
import { getPhotos, Photos } from "../lib/photos";

function Timeline({ id, title, entries }: { id: string; title: string; entries: Entry[] }) {
  const tr = useCopy();

  return (
    <section aria-labelledby={id} className="grid gap-6 border-t border-zinc-300/70 py-12 dark:border-white/10 lg:grid-cols-12">
      <h2 id={id} className="font-display text-2xl font-bold tracking-tight text-zinc-950 dark:text-white lg:col-span-4">
        {title}
      </h2>
      <ol className="space-y-9 lg:col-span-8">
        {entries.map((entry) => (
          <li key={`${entry.title}-${entry.organization}`} className={entry.period ? "grid gap-1 md:grid-cols-[8.5rem_1fr] md:gap-6" : ""}>
            {entry.period && <p className="pt-0.5 text-[13px] tabular-nums text-zinc-500 dark:text-zinc-400">{tr(entry.period)}</p>}
            <div>
              <h3 className="font-display text-lg font-semibold leading-snug tracking-tight text-zinc-950 dark:text-white">{entry.title}</h3>
              <p className="text-sm font-medium text-brand dark:text-brand-light">{entry.organization}</p>
              <p className="text-body mt-2">{tr(entry.detail)}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

export default function AboutPage({ photos }: { photos: Photos }) {
  const tr = useCopy();

  return (
    <Layout
      pageTitle={tr(seo.about.title)}
      description={tr(seo.about.description)}
      path="/about"
      localized
      contactPhoto={photos.contact}
    >
      <header className="stage-light text-white">
        <div className="container-page grid gap-10 pb-16 pt-32 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="text-sm font-medium text-white/70">{tr(aboutPage.label)}</p>
            <h1 className="mt-3 font-display text-4xl font-bold leading-[1.08] tracking-[-0.035em] sm:text-5xl">
              {tr(aboutPage.title)}
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/75">{tr(aboutPage.intro)}</p>
          </div>
          <div className="relative aspect-[4/5] w-48 overflow-hidden rounded-3xl border border-white/15 lg:col-span-4 lg:w-64 lg:justify-self-end">
            <Image src={photos.about ?? "/images/portrait.jpg"} alt="Mareta Ayu Handanari" fill priority sizes="256px" className="object-cover" />
          </div>
        </div>
      </header>

      <div className="container-page py-8">
        <Timeline id="experience" title={tr(aboutPage.experienceTitle)} entries={experience} />
        <Timeline id="teaching" title={tr(aboutPage.teachingTitle)} entries={teaching} />
        <Timeline id="education" title={tr(aboutPage.educationTitle)} entries={education} />

        <section aria-labelledby="skills" className="grid gap-6 border-t border-zinc-300/70 py-12 dark:border-white/10 lg:grid-cols-12">
          <h2 id="skills" className="font-display text-2xl font-bold tracking-tight text-zinc-950 dark:text-white lg:col-span-4">
            {tr(aboutPage.skillsTitle)}
          </h2>
          <dl className="space-y-6 lg:col-span-8">
            {skills.map((skill) => (
              <div key={skill.group.en}>
                <dt className="text-sm font-semibold text-zinc-950 dark:text-white">
                  {tr(skill.group)}
                </dt>
                <dd className="text-body mt-1">{skill.items}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>

      <div className="pb-20">
        <Recognition photos={photos} />
      </div>
    </Layout>
  );
}

export const getStaticProps: GetStaticProps = async () => ({
  props: { photos: getPhotos() },
});
