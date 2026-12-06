import type { Metadata } from "next";

import BlogDetailClient from "../BlogDetailClient";
import { allBlogPostsSorted } from "@/lib/data/blog-posts-complete";
import { getBlogImageUrl } from "@/utils/blog-images";
import { SITE_URL } from "@/lib/seo";

export async function generateStaticParams() {
  return allBlogPostsSorted.map((post) => ({ slug: post.slug }));
}

<<<<<<< HEAD
export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const post = allBlogPostsSorted.find((entry) => entry.slug === params.slug);

  if (!post) {
    return {
      title: "Blog post not found | Rima Cosmetics",
      description: "This blog post could not be found.",
      alternates: {
        canonical: new URL(`/blogs/${params.slug}`, SITE_URL),
      },
    };
  }

  const imageUrl = getBlogImageUrl(post.slug);
=======
  useEffect(() => {
    const rawSlug = params?.slug;

    if (!rawSlug) {
      setPost(null);
      setLoading(false);
      return;
    }

    // ✅ FIX: Ensure slug is always a string
    const slug = Array.isArray(rawSlug) ? rawSlug[0] : rawSlug;

    const storedPosts = loadAdminBlogPosts();
    const allPosts = new Map<string, BlogPost>();

    allBlogPostsSorted.forEach((entry) => allPosts.set(entry.slug, entry));
    storedPosts.forEach((entry) => allPosts.set(entry.slug, entry));

    setPost(allPosts.get(slug) ?? null);
    setLoading(false);
  }, [params?.slug]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#e8fef4] px-4">
        <p className="text-gray-600">Loading blog post...</p>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="min-h-screen bg-[#e8fef4] px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl rounded-3xl bg-white p-10 shadow-[0_8px_24px_rgba(16,24,40,0.08)] text-center">
          <p className="text-xl font-semibold text-gray-900">Blog post not found.</p>
          <p className="mt-3 text-gray-500">
            It may have been deleted or the slug is invalid.
          </p>
          <Link href="/blogs">
            <Button className="mt-6">Back to blog list</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#e8fef4]">
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <Link href="/blogs">
                  <Button variant="outline" className="inline-flex items-center gap-2">
                    <ArrowLeft className="h-4 w-4" /> Back to Blog
                  </Button>
                </Link>
              </div>
              <span className="inline-flex rounded-full bg-green-100 px-4 py-2 text-sm font-semibold text-green-800">
                {post.category}
              </span>
            </div>
>>>>>>> be8b383e6acb5b0c06505512d53c965a576955b5

  return {
    title: `${post.title} | Rima Cosmetics`,
    description: post.metaDescription,
    keywords: post.keywords,
    openGraph: {
      title: post.title,
      description: post.metaDescription,
      url: new URL(`/blogs/${post.slug}`, SITE_URL),
      siteName: "Rima Cosmetics",
      type: "article",
      images: [
        {
          url: imageUrl,
          alt: post.title,
          width: 1200,
          height: 630,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.metaDescription,
      images: [imageUrl],
    },
    alternates: {
      canonical: new URL(`/blogs/${post.slug}`, SITE_URL),
    },
  };
}

export default function BlogDetailPage({ params }: { params: { slug: string } }) {
  const post = allBlogPostsSorted.find((entry) => entry.slug === params.slug) ?? null;

  const schema = post
    ? {
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        headline: post.title,
        description: post.metaDescription,
        image: [getBlogImageUrl(post.slug)],
        author: {
          "@type": "Person",
          name: post.author,
        },
        datePublished: post.publishDate,
        url: new URL(`/blogs/${post.slug}`, SITE_URL).toString(),
        publisher: {
          "@type": "Organization",
          name: "Rima Cosmetics",
        },
      }
    : null;

  return (
    <>
      {schema && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      )}
      <BlogDetailClient slug={params.slug} initialPost={post} />
    </>
  );
}