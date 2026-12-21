import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { PortableText, type PortableTextComponents } from "@portabletext/react";
import { ArrowLeft, Calendar, User } from "lucide-react";
import { getPostBySlug } from "@/sanity/lib/queries";
import { urlForImage } from "@/sanity/lib/client";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    return { title: "Article Not Found" };
  }

  const title = post.metaTitle || post.title;
  const description = post.metaDescription || post.excerpt || `${post.title} — LaundryMall Commercial Laundry Guide.`;

  return {
    title,
    description,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      title,
      description,
      type: "article",
      url: `https://laundrymall.in/blog/${post.slug}`,
      ...(post.mainImageUrl ? { images: [{ url: post.mainImageUrl }] } : {}),
    },
  };
}

const portableTextComponents: PortableTextComponents = {
  block: {
    h2: ({ children }) => (
      <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mt-8 mb-3 tracking-tight">
        {children}
      </h2>
    ),
    h3: ({ children }) => (
      <h3 className="text-lg sm:text-xl font-bold text-gray-900 mt-6 mb-2">
        {children}
      </h3>
    ),
    blockquote: ({ children }) => (
      <blockquote className="border-l-4 border-blue-500 pl-4 italic text-gray-600 my-5 bg-blue-50/40 py-2 rounded-r-lg">
        {children}
      </blockquote>
    ),
    normal: ({ children }) => (
      <p className="text-gray-700 leading-relaxed mb-4">{children}</p>
    ),
  },
  list: {
    bullet: ({ children }) => (
      <ul className="list-disc pl-6 space-y-1.5 text-gray-700 mb-4">{children}</ul>
    ),
    number: ({ children }) => (
      <ol className="list-decimal pl-6 space-y-1.5 text-gray-700 mb-4">{children}</ol>
    ),
  },
  marks: {
    link: ({ children, value }) => {
      const href = typeof value?.href === "string" ? value.href : "#";
      const isExternal = href.startsWith("http");
      return (
        <a
          href={href}
          target={isExternal ? "_blank" : undefined}
          rel={isExternal ? "noopener noreferrer" : undefined}
          className="text-blue-600 underline hover:text-blue-800"
        >
          {children}
        </a>
      );
    },
  },
  types: {
    image: ({ value }) => {
      const imageUrl = urlForImage(value);
      if (!imageUrl) return null;
      return (
        <div className="my-6 rounded-xl overflow-hidden border border-gray-200">
          <Image
            src={imageUrl}
            alt={typeof value?.alt === "string" ? value.alt : "Article illustration"}
            width={900}
            height={520}
            className="w-full h-auto object-cover"
          />
        </div>
      );
    },
  },
};

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.metaDescription || post.excerpt || post.title,
    ...(post.mainImageUrl ? { image: [post.mainImageUrl] } : {}),
    ...(post.publishedAt ? { datePublished: post.publishedAt } : {}),
    author: {
      "@type": "Organization",
      name: post.author || "LaundryMall",
    },
    publisher: {
      "@type": "Organization",
      name: "LaundryMall",
      url: "https://laundrymall.in",
    },
  };

  return (
    <div className="min-h-screen bg-[#FAFAFA] py-10 px-4 sm:px-6 lg:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <article className="max-w-3xl mx-auto bg-white rounded-2xl border border-gray-200/80 shadow-xs p-6 sm:p-10">
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-sm font-medium text-blue-600 hover:text-blue-800 transition mb-6"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Blog
        </Link>

        <h1 className="text-2xl sm:text-4xl font-black text-gray-900 tracking-tight leading-tight">
          {post.title}
        </h1>

        <div className="flex flex-wrap items-center gap-4 text-xs text-gray-500 mt-4 pb-6 border-b border-gray-100">
          {post.author && (
            <span className="inline-flex items-center gap-1.5 font-medium">
              <User className="w-3.5 h-3.5 text-blue-600" />
              {post.author}
            </span>
          )}
          {post.publishedAt && (
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-blue-600" />
              {new Date(post.publishedAt).toLocaleDateString("en-IN", {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </span>
          )}
        </div>

        {post.mainImageUrl && (
          <div className="relative aspect-[16/9] rounded-xl overflow-hidden my-6 bg-gray-100 border border-gray-100">
            <Image
              src={post.mainImageUrl}
              alt={post.mainImageAlt || post.title}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 768px"
              className="object-cover"
            />
          </div>
        )}

        <div className="mt-6 text-sm sm:text-base">
          {post.body && post.body.length > 0 ? (
            <PortableText value={post.body} components={portableTextComponents} />
          ) : (
            post.excerpt && <p className="text-gray-700 leading-relaxed">{post.excerpt}</p>
          )}
        </div>
      </article>
    </div>
  );
}
