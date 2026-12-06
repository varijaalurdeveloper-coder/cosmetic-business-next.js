"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { allBlogPostsSorted } from "@/lib/data/blog-posts-complete";
import { loadAdminBlogPosts } from "@/lib/local-blog-store";
import { getBlogImageUrl } from "@/utils/blog-images";
import { Search, Calendar, User, Clock } from "lucide-react";
import type { BlogPost } from "@/lib/data/blog-posts";

export default function BlogListClient() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All Posts");
  const [posts, setPosts] = useState<BlogPost[]>(allBlogPostsSorted);

  useEffect(() => {
    const storedPosts = loadAdminBlogPosts();
    const mergedPosts = new Map<string, BlogPost>();

    allBlogPostsSorted.forEach((post) => mergedPosts.set(post.slug, post));
    storedPosts.forEach((post) => mergedPosts.set(post.slug, post));

    const merged = Array.from(mergedPosts.values()).sort((a, b) =>
      a.publishDate > b.publishDate ? -1 : a.publishDate < b.publishDate ? 1 : 0
    );

    setPosts(merged);
  }, []);

  const categories = useMemo(() => Array.from(new Set(posts.map((post) => post.category))), [posts]);
  const categoryTabs = useMemo(() => ["All Posts", ...categories], [categories]);

  const filteredPosts = useMemo(() => {
    return posts.filter((post) => {
      const matchesCategory = activeCategory === "All Posts" || post.category === activeCategory;
      const query = searchQuery.trim().toLowerCase();
      const matchesSearch =
        query.length === 0 ||
        post.title.toLowerCase().includes(query) ||
        post.excerpt.toLowerCase().includes(query) ||
        post.category.toLowerCase().includes(query) ||
        post.author.toLowerCase().includes(query);

      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery, posts]);

  return (
    <div className="min-h-screen bg-[#F8F1E3]">
      <section className="border-b border-[#DDC59A] bg-[#EDDAB4] text-[#3C4F22]">
        <div className="mx-auto flex min-h-[320px] max-w-7xl items-center justify-center px-5 py-14 text-center sm:px-6 lg:px-8">
          <div className="max-w-4xl">
            <h1 className="mx-auto max-w-4xl text-4xl font-medium leading-tight sm:text-5xl md:text-6xl">
              Natural Beauty &amp;
              <br />
              Skincare Blog
            </h1>
            <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-[#625B48] sm:text-xl">
              Expert advice, natural remedies, and organic beauty tips for healthy, glowing skin
            </p>
          </div>
        </div>
      </section>

      <section className="-mt-2 px-4 pb-10 pt-10 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="rounded-xl border border-[#DDC59A] bg-[#FCF8EF] p-5 shadow-sm sm:p-7">
            <div className="relative mb-6">
              <Search className="pointer-events-none absolute left-5 top-1/2 h-6 w-6 -translate-y-1/2 text-[#737220]" />
              <input
                type="text"
                placeholder="Search blog posts..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="h-14 w-full rounded-lg border border-[#DDC59A] bg-[#F8F1E3] pl-14 pr-4 text-lg text-[#263819] outline-none placeholder:text-[#746C59] focus:ring-2 focus:ring-[#85832B]/25"
              />
            </div>

            <div className="rounded-lg bg-[#F1E6D0] px-4 py-5 sm:px-6 sm:py-6">
              <div className="grid grid-cols-2 gap-x-4 gap-y-5 sm:grid-cols-3 lg:grid-cols-4">
                {categoryTabs.map((category) => {
                  const isActive = activeCategory === category;

                  return (
                    <button
                      key={category}
                      type="button"
                      onClick={() => setActiveCategory(category)}
                      className={`min-h-[54px] rounded-full px-4 text-center text-base font-medium transition-all sm:text-lg ${
                        isActive ? "bg-[#3C4F22] text-[#F8F1E3] shadow-sm" : "bg-transparent text-[#4E4C3D] hover:text-[#737220]"
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 pb-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-6 px-1">
            <p className="text-sm text-[#625B48] sm:text-base">
              {filteredPosts.length} articles{activeCategory !== "All Posts" ? ` in ${activeCategory}` : ""} • {categories.length} categories
            </p>
          </div>

          {filteredPosts.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
              {filteredPosts.map((post) => (
                <Card key={post.id} className="overflow-hidden rounded-xl border border-[#DDC59A] bg-[#FCF8EF] shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-lg">
                  <Link href={`/blogs/${post.slug}`} className="block">
                    <div className="h-56 overflow-hidden bg-[#F1E6D0]">
                      <Image
                        src={getBlogImageUrl(post.slug)}
                        alt={post.title}
                        width={400}
                        height={300}
                        className="h-full w-full object-cover"
                      />
                    </div>
                  </Link>

                  <CardContent className="flex h-full flex-col p-6">
                    <div className="mb-4">
                      <span className="inline-flex rounded-full bg-[#E8D6B2] px-4 py-1.5 text-xs font-semibold text-[#5F5E18]">
                        {post.category}
                      </span>
                    </div>

                    <Link href={`/blogs/${post.slug}`}>
                      <h3 className="mb-3 line-clamp-2 text-xl font-semibold leading-snug text-[#263819] transition-colors hover:text-[#737220]">
                        {post.title}
                      </h3>
                    </Link>

                    <p className="mb-5 line-clamp-3 text-sm leading-6 text-[#625B48]">{post.excerpt}</p>

                    <div className="mb-5 space-y-2 text-sm text-[#746C59]">
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4" />
                        <span>{post.publishDate}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <User className="h-4 w-4" />
                        <span>{post.author}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="h-4 w-4" />
                        <span>{post.readTime}</span>
                      </div>
                    </div>

                    <div className="mt-auto border-t border-[#DDC59A] pt-4">
                      <Link href={`/blogs/${post.slug}`} className="inline-flex items-center text-sm font-semibold text-[#3C4F22] transition-colors hover:text-[#A97630]">
                        Read Article →
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="rounded-xl border border-[#DDC59A] bg-[#FCF8EF] px-6 py-14 text-center shadow-sm">
              <p className="text-base text-[#625B48]">No blog posts found for your search.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
