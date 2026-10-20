"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Calendar, Clock, ArrowRight, Search } from "lucide-react";
import { blogs } from "@/data/blogs";

const CATEGORIES = ["All", "Savings Tips", "Travel Rewards", "Credit Building", "Card Comparisons", "Financial Education"];

const BlogsGrid = () => {
  const router = useRouter();
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filtered = blogs.filter((blog) => {
    const matchesCategory = selectedCategory === "All" || blog.category === selectedCategory;
    const q = searchQuery.toLowerCase();
    const matchesSearch =
      !q ||
      blog.title.toLowerCase().includes(q) ||
      blog.excerpt.toLowerCase().includes(q) ||
      blog.tags.some((t) => t.toLowerCase().includes(q));
    return matchesCategory && matchesSearch;
  });

  const [featured, ...rest] = filtered;

  return (
    <div className="container py-10 sm:py-14">
      {/* Search and filter bar */}
      <div className="flex flex-col sm:flex-row gap-4 mb-8">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-primary/70" strokeWidth={1.5} />
          <input
            type="text"
            placeholder="Search articles..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full h-11 pl-9 pr-4 rounded-[8px] border border-brand-primary/20 bg-white text-sm text-brand-ink placeholder:text-brand-primary/70 focus:outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/10"
          />
        </div>

        <div className="flex gap-2 flex-wrap">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors whitespace-nowrap ${
                selectedCategory === cat
                  ? "bg-brand-primary text-white border border-brand-primary"
                  : "bg-white text-brand-text border border-brand-primary/15 hover:bg-brand-primary/5"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-20 text-brand-text">
          <p className="font-serif font-normal text-xl text-brand-ink">No articles found</p>
          <p className="text-sm mt-1 text-brand-primary/70">Try a different search term or category</p>
        </div>
      )}

      {/* Featured article */}
      {featured && (
        <div
          onClick={() => router.push(`/blogs/${featured.slug}`)}
          className="group mb-10 cursor-pointer grid grid-cols-1 lg:grid-cols-2 gap-0 sm-card sm-card-hover overflow-hidden"
        >
          <div className="relative h-56 sm:h-72 lg:h-full min-h-[220px] overflow-hidden">
            <img
              src={featured.image}
              alt={featured.title}
              className="w-full h-full object-cover"
            />
            <span className="absolute top-4 left-4 sm-chip bg-white">
              {featured.category}
            </span>
          </div>

          <div className="p-6 sm:p-8 flex flex-col justify-center">
            <div className="inline-flex items-center gap-1.5 sm-eyebrow mb-3">
              Featured Article
            </div>
            <h2 className="font-serif font-normal text-xl sm:text-2xl lg:text-3xl text-brand-ink mb-3 group-hover:text-brand-primary transition-colors leading-tight">
              {featured.title}
            </h2>
            <p className="text-brand-text text-sm sm:text-base leading-relaxed mb-4 line-clamp-3">
              {featured.excerpt}
            </p>

            <div className="flex items-center gap-4 text-xs text-brand-primary/70 mb-5">
              <div className="flex items-center gap-1.5">
                <Calendar className="w-4 h-4" strokeWidth={1.5} />
                <span>{featured.date}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Clock className="w-4 h-4" strokeWidth={1.5} />
                <span>{featured.readTime}</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 mb-5">
              {featured.tags.map((tag) => (
                <span key={tag} className="bg-brand-primary/5 text-brand-primary px-3 py-1 rounded-full text-xs font-medium">
                  #{tag}
                </span>
              ))}
            </div>

            <div className="flex items-center gap-2 text-brand-primary font-semibold text-sm group-hover:gap-3 transition-all">
              Read Article
              <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
            </div>
          </div>
        </div>
      )}

      {/* Article grid */}
      {rest.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {rest.map((blog) => (
            <div
              key={blog.id}
              onClick={() => router.push(`/blogs/${blog.slug}`)}
              className="group sm-card sm-card-hover overflow-hidden cursor-pointer flex flex-col"
            >
              <div className="relative h-48 overflow-hidden flex-shrink-0">
                <img
                  src={blog.image}
                  alt={blog.title}
                  className="w-full h-full object-cover"
                />
                <span className="absolute top-3 left-3 sm-chip bg-white">
                  {blog.category}
                </span>
              </div>

              <div className="p-6 flex flex-col flex-1">
                <div className="flex items-center gap-3 text-xs text-brand-primary/70 mb-3">
                  <div className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" strokeWidth={1.5} />
                    <span>{blog.date}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" strokeWidth={1.5} />
                    <span>{blog.readTime}</span>
                  </div>
                </div>

                <h3 className="font-serif font-normal text-xl text-brand-ink group-hover:text-brand-primary transition-colors mb-2 leading-snug line-clamp-2 flex-1">
                  {blog.title}
                </h3>

                <p className="text-sm text-brand-text line-clamp-2 leading-relaxed mb-4">
                  {blog.excerpt}
                </p>

                <div className="flex items-center justify-between pt-3 border-t border-brand-primary/10 mt-auto">
                  <span className="text-xs font-semibold text-brand-ink">{blog.author}</span>
                  <div className="flex items-center gap-1 text-brand-primary text-xs font-semibold group-hover:gap-1.5 transition-all">
                    Read
                    <ArrowRight className="w-3 h-3" strokeWidth={1.5} />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default BlogsGrid;
