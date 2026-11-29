import Image from "next/image";
import { ArrowUpRightIcon } from "@heroicons/react/20/solid";
import { photoAlt, story } from "../../data/content";
import { STORY_POST_URL } from "../../data/links";
import { useCopy } from "../../hooks/useCopy";
import type { Photos } from "../../lib/photos";
import { PillLink } from "../ui/PillLink";
import { Reveal } from "../ui/Reveal";
import { SectionLabel } from "../ui/SectionLabel";

export function Story({ photos }: { photos: Photos }) {
  const tr = useCopy();

  return (
    <section id="story" aria-labelledby="story-heading" className="gap-top scroll-mt-20">
      <div className="container-page">
        <Reveal className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionLabel>{tr(story.label)}</SectionLabel>
            <h2 id="story-heading" className="heading-section mt-3 max-w-md">
              {tr(story.title)}
            </h2>
          </div>

          <div className="lg:col-span-6 lg:col-start-7 lg:pt-8">
            <div className="space-y-4">
              {story.paragraphs.map((paragraph) => (
                <p key={paragraph.en} className="text-base leading-relaxed text-zinc-700 dark:text-zinc-300 sm:text-lg">
                  {tr(paragraph)}
                </p>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
              <PillLink href="/about">{tr(story.cta)}</PillLink>
              <a
                href={STORY_POST_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-sm font-semibold text-brand hover:underline dark:text-brand-light"
              >
                {tr(story.instagram)}
                <ArrowUpRightIcon className="h-4 w-4" aria-hidden />
              </a>
            </div>
          </div>

          {photos.story && (
            <div className="relative aspect-[16/9] overflow-hidden rounded-3xl lg:col-span-12">
              <Image src={photos.story} alt={tr(photoAlt.story)} fill sizes="(min-width: 976px) 1100px, 100vw" className="object-cover" />
            </div>
          )}
        </Reveal>
      </div>
    </section>
  );
}
