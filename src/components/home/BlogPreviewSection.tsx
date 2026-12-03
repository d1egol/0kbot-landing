import Link from "next/link";
import { ArrowRight, Rss } from "lucide-react";
import { getRecentPosts } from "@/lib/blog";
import { BlogCard } from "@/components/blog/BlogCard";

export function BlogPreviewSection() {
  const posts = getRecentPosts(3);

  if (posts.length === 0) return null;

  return (
    <section className="section-padding bg-[#FBFBF9]">
      <div className="container-content">
        {/* Header */}
        <div className="flex items-end justify-between gap-4 mb-12 flex-wrap">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Rss className="w-4 h-4 text-[#1E40AF]" />
              <span className="text-sm font-semibold text-[#1E40AF] uppercase tracking-wider">
                Blog
              </span>
            </div>
            <h2 className="font-heading text-4xl md:text-5xl font-bold tracking-tight leading-[1.12] text-[#1A1A1A]">
              Artículos recientes
            </h2>
            <p className="text-[#666] mt-2 max-w-lg">
              Guías y análisis sobre cómo ordenar los datos y procesos de una
              empresa, automatizarlos y decidir mejor con modelos.
            </p>
          </div>
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-[#1E40AF] font-semibold hover:gap-3 transition-all text-sm group"
          >
            Ver todos los artículos
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Posts grid */}
        <div className="flex md:grid md:grid-cols-3 gap-4 md:gap-6 overflow-x-auto md:overflow-visible snap-x snap-mandatory -mx-4 px-4 md:mx-0 md:px-0 pb-3 md:pb-0">
          {posts.map((post) => (
            <div key={post.slug} className="min-w-[82%] sm:min-w-[60%] md:min-w-0 snap-start">
              <BlogCard post={post} />
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-10 text-center">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 border-2 border-[#1E40AF] text-[#1E40AF] px-8 py-3 rounded-xl font-semibold hover:bg-[#1E40AF] hover:text-white transition-all"
          >
            Ir al blog completo
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
