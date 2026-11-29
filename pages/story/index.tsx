import { GetServerSideProps } from "next";
import { useState } from "react";
import Link from "next/link";
import { MagnifyingGlassIcon } from "@heroicons/react/20/solid";
import { Layout } from "../../components/Layout";
import { BlogGrid } from "../../components/Blog/BlogGrid";
import { BlogPost, BlogTag } from "../../types/blog";
import { getAllPosts, getAllTags } from "../../services/serverBlogService";
import { seo } from "../../data/content";
import { useCopy } from "../../hooks/useCopy";

interface StoryPageProps {
  posts: BlogPost[];
  tags: BlogTag[];
}

const text = {
  title: { en: "Stories", id: "Tulisan" },
  intro: {
    en: "Writing on technology, AI, careers and learning.",
    id: "Catatan seputar teknologi, AI, karier, dan proses belajar.",
  },
  search: { en: "Search stories", id: "Cari tulisan" },
  all: { en: "All", id: "Semua" },
  empty: { en: "No stories match yet.", id: "Belum ada tulisan yang cocok." },
  topics: { en: "Browse by topic", id: "Jelajahi topik" },
};

export default function StoryPage({ posts, tags }: StoryPageProps) {
  const tr = useCopy();
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  const query = searchQuery.toLowerCase();
  const filteredPosts = posts.filter((post) => {
    const matchesTag = !selectedTag || post.tags.some((tag) => tag.toLowerCase() === selectedTag.toLowerCase());
    const matchesSearch =
      !query ||
      post.title.toLowerCase().includes(query) ||
      post.excerpt.toLowerCase().includes(query) ||
      post.tags.some((tag) => tag.toLowerCase().includes(query));
    return matchesTag && matchesSearch;
  });

  const chip = (active: boolean) =>
    `rounded-full px-4 py-2 text-[13px] font-medium transition-colors ${
      active
        ? "bg-brand text-white"
        : "bg-white text-zinc-600 hover:text-zinc-950 dark:bg-white/5 dark:text-zinc-300 dark:hover:text-white"
    }`;

  return (
    <Layout pageTitle={tr(seo.stories.title)} description={tr(seo.stories.description)} path="/story">
      <div className="container-page pb-20 pt-32">
        <h1 className="heading-section">{tr(text.title)}</h1>
        <p className="text-body mt-3 max-w-xl">{tr(text.intro)}</p>

        <div className="mt-8 flex flex-col gap-4 md:flex-row md:items-center">
          <label className="relative flex-1">
            <span className="sr-only">{tr(text.search)}</span>
            <MagnifyingGlassIcon className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" aria-hidden />
            <input
              type="search"
              placeholder={tr(text.search)}
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              className="w-full rounded-full border border-black/10 bg-white py-3 pl-11 pr-4 text-sm text-zinc-950 focus:border-brand focus:outline-none dark:border-white/10 dark:bg-white/5 dark:text-white"
            />
          </label>
          <div className="flex flex-wrap gap-2">
            <button type="button" aria-pressed={!selectedTag} onClick={() => setSelectedTag(null)} className={chip(!selectedTag)}>
              {tr(text.all)} {posts.length}
            </button>
            {tags.slice(0, 5).map((tag) => (
              <button key={tag.name} type="button" aria-pressed={selectedTag === tag.name} onClick={() => setSelectedTag(tag.name)} className={chip(selectedTag === tag.name)}>
                {tag.name} {tag.count}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-12">
          {filteredPosts.length > 0 ? <BlogGrid posts={filteredPosts} /> : <p className="text-body">{tr(text.empty)}</p>}
        </div>

        {tags.length > 0 && (
          <div className="mt-16 border-t border-zinc-300/70 pt-10 dark:border-white/10">
            <h2 className="font-display text-xl font-bold tracking-tight text-zinc-950 dark:text-white">{tr(text.topics)}</h2>
            <div className="mt-5 flex flex-wrap gap-2">
              {tags.map((tag) => (
                <Link key={tag.name} href={`/tag/${tag.slug || tag.name.toLowerCase().replace(/\s+/g, "-")}`} className={chip(false)}>
                  #{tag.name} {tag.count}
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
}

export const getServerSideProps: GetServerSideProps = async () => {
  try {
    const posts = await getAllPosts();
    const tags = await getAllTags();
    return { props: { posts, tags } };
  } catch (error) {
    console.error("Error fetching blog data:", error);
    return { props: { posts: [], tags: [] } };
  }
};
