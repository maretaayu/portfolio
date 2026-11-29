import { GetServerSideProps } from "next";
import { Layout } from "../../components/Layout";
import { BlogArticle } from "../../components/Blog/BlogArticle";
import { BlogPost } from "../../types/blog";
import { getPostBySlug } from "../../services/serverBlogService";
import { SITE_URL } from "../../data/links";

interface ArticlePageProps {
  post: BlogPost;
}

export default function ArticlePage({ post }: ArticlePageProps) {
  const path = `/story/${post.slug}`;

  return (
    <Layout
      pageTitle={post.title}
      description={post.excerpt}
      path={path}
      ogType="article"
      jsonLd={{
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        headline: post.title,
        description: post.excerpt,
        datePublished: post.publishedAt || post.createdAt,
        dateModified: post.updatedAt || post.createdAt,
        keywords: post.tags.join(", "),
        inLanguage: post.language,
        mainEntityOfPage: `${SITE_URL}${path}`,
        author: { "@type": "Person", name: "Mareta Ayu Handanari", url: SITE_URL },
      }}
    >
      <div className="container-page pb-16 pt-28">
        <BlogArticle post={post} />
      </div>
    </Layout>
  );
}

export const getServerSideProps: GetServerSideProps = async ({ params }) => {
  if (!params?.slug) {
    return { notFound: true };
  }

  try {
    const post = await getPostBySlug(params.slug as string);

    if (!post) {
      return { notFound: true };
    }

    return {
      props: { post },
    };
  } catch (error) {
    console.error("Error fetching post:", error);
    return { notFound: true };
  }
};
