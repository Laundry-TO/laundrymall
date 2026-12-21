import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, BookOpen, Calendar, ArrowRight } from "lucide-react";
import { getAllPosts } from "@/sanity/lib/queries";

export const metadata: Metadata = {
  title: "Commercial Laundry Guides & Industry Blog",
  description:
    "Expert B2B guides on commercial laundry machinery, dry cleaning chemicals, stain removal, and turnkey laundry plant setup in India.",
  alternates: { canonical: "/blog" },
};

export default async function BlogPage() {
  const posts = await getAllPosts();

  return (
    <div className="min-h-screen bg-[#FAFAFA] py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-medium text-blue-600 hover:text-blue-800 transition mb-6"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Store
        </Link>

        <div className="flex items-center gap-3 mb-8">
          <div className="p-3 bg-blue-50 text-blue-600 rounded-xl border border-blue-100">
            <BookOpen className="w-7 h-7" />
          </div>
          <div>
            <h1 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight">
              LaundryMall Knowledge Hub
            </h1>
            <p className="text-sm text-gray-500 mt-0.5">
              Guides on industrial chemicals, equipment maintenance &amp; B2B laundry operations.
            </p>
          </div>
        </div>

        {posts.length === 0 ? (
          <div className="bg-white rounded-2xl border border-gray-200/80 p-12 text-center shadow-xs">
            <p className="text-gray-900 font-bold text-lg">Articles Coming Soon</p>
            <p className="text-sm text-gray-500 mt-1 mb-6">
              Our team is preparing commercial laundry guides and equipment checklists.
            </p>
            <Link
              href="/products"
              className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm px-5 py-2.5 rounded-xl transition"
            >
              Browse Catalog <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {posts.map((post) => (
              <Link
                key={post._id}
                href={`/blog/${post.slug}`}
                className="group bg-white rounded-2xl border border-gray-200/80 overflow-hidden shadow-xs hover:shadow-md hover:-translate-y-0.5 transition-all flex flex-col"
              >
                <div className="relative aspect-[16/10] bg-gray-100 overflow-hidden">
                  {post.mainImageUrl ? (
                    <Image
                      src={post.mainImageUrl}
                      alt={post.mainImageAlt || post.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-gray-300">
                      <BookOpen className="w-10 h-10" />
                    </div>
                  )}
                </div>
                <div className="p-5 flex-1 flex flex-col">
                  {post.publishedAt && (
                    <div className="flex items-center gap-1.5 text-xs text-gray-400 font-medium mb-2">
                      <Calendar className="w-3.5 h-3.5" />
                      {new Date(post.publishedAt).toLocaleDateString("en-IN", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      })}
                    </div>
                  )}
                  <h2 className="text-base font-bold text-gray-900 group-hover:text-blue-600 transition-colors line-clamp-2">
                    {post.title}
                  </h2>
                  {post.excerpt && (
                    <p className="text-xs text-gray-500 mt-2 line-clamp-3 leading-relaxed">
                      {post.excerpt}
                    </p>
                  )}
                  <span className="mt-auto pt-4 inline-flex items-center gap-1 text-xs font-bold text-blue-600">
                    Read Article <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
