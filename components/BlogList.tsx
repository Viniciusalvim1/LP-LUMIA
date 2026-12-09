"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { categoryColors, formatPostDate, type BlogPost, type BlogCategory } from "@/lib/blog";
import { track } from "@/lib/analytics";

const CATEGORIES: (BlogCategory | "Todos")[] = ["Todos", "Gestão", "Marketing", "Vendas", "Atendimento"];

export default function BlogList({ posts, hideFilter }: { posts: BlogPost[]; hideFilter?: boolean }) {
  const [filter, setFilter] = useState<BlogCategory | "Todos">("Todos");
  const visible = hideFilter ? posts : (filter === "Todos" ? posts : posts.filter((p) => p.category === filter));

  return (
    <div style={{ fontFamily: "var(--font-display)" }}>
      {!hideFilter && (
        <div className="mb-8 flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              aria-pressed={filter === cat}
              onClick={() => setFilter(cat)}
              className={`cursor-pointer rounded-full px-5 py-2.5 text-[14px] font-semibold transition-colors ${
                filter === cat ? "bg-[#183A51] text-white" : "bg-[#F3F6F8] text-[#183A51] hover:bg-[#E9F3F0]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      )}

      {visible.length === 0 ? (
        <p className="text-[#183A51]/60">Nenhum artigo nesta categoria ainda.</p>
      ) : (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((post, i) => (
            <motion.a
              key={post.slug}
              href={`/blog/${post.slug}`}
              onClick={() => track("select_blog_post", { slug: post.slug, category: post.category })}
              className="group flex flex-col rounded-[28px] bg-[#F3F6F8] p-3 transition-colors hover:bg-[#E9F3F0]"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: (i % 3) * 0.08 }}
            >
              <div className="relative aspect-[16/9] overflow-hidden rounded-[20px]" style={{ background: post.gradient }}>
                {post.cover && (
                  <Image
                    src={post.cover}
                    alt={post.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                )}
              </div>
              <div className="flex flex-1 flex-col px-3 pb-3 pt-5">
                <span className="mb-2 text-[13px] font-semibold" style={{ color: categoryColors[post.category] }}>
                  {post.category}
                </span>
                <h3 className="text-[21px] font-semibold leading-[1.22] tracking-[-0.025em] text-[#183A51]">{post.title}</h3>
                <p className="mt-3 line-clamp-3 text-[15px] leading-[1.6] text-[#183A51]/65">{post.excerpt}</p>
                <p className="mt-auto pt-5 text-[13px] text-[#183A51]/50">
                  {formatPostDate(post.date)} · {post.readMinutes} min
                </p>
              </div>
            </motion.a>
          ))}
        </div>
      )}
    </div>
  );
}
