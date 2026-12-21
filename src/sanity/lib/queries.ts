import { unstable_cache } from "next/cache";
import type { PortableTextBlock } from "@portabletext/react";
import { sanityClient, urlForImage } from "./client";

export interface SanitySeoSettings {
  ga4MeasurementId?: string;
  gscVerificationCode?: string;
  defaultMetaTitle?: string;
  defaultMetaDescription?: string;
}

export interface SanityHeroBanner {
  title: string;
  subtitle: string;
  tag: string;
  color: string;
  emoji: string;
  href: string;
  isQuoteModal?: boolean;
}

export interface SanityPageSeo {
  pageKey: string;
  metaTitle?: string;
  metaDescription?: string;
  h1Heading?: string;
  seoCopy?: string;
  ogImageUrl?: string | null;
}

export interface SanityCategorySeo {
  categoryName: string;
  metaTitle?: string;
  metaDescription?: string;
  seoDescription?: string;
}

export interface SanityPostSummary {
  _id: string;
  title: string;
  slug: string;
  publishedAt?: string;
  author?: string;
  excerpt?: string;
  mainImageUrl?: string | null;
  mainImageAlt?: string;
}

export interface SanityPostDetail extends SanityPostSummary {
  body?: PortableTextBlock[];
  metaTitle?: string;
  metaDescription?: string;
}

const SANITY_REVALIDATE_SECONDS = 86400; // 24h fallback; Sanity webhook purges immediately on Publish

export const getSeoSettings = unstable_cache(
  async (): Promise<SanitySeoSettings | null> => {
    try {
      const result = await sanityClient.fetch<SanitySeoSettings | null>(
        `*[_type == "seoSettings"][0]{
          ga4MeasurementId, gscVerificationCode, defaultMetaTitle, defaultMetaDescription
        }`
      );
      return result || null;
    } catch (error) {
      console.error("Sanity getSeoSettings error:", error);
      return null;
    }
  },
  ["sanity-seo-settings"],
  { revalidate: SANITY_REVALIDATE_SECONDS, tags: ["sanity", "seoSettings"] }
);

export const getHeroBanners = unstable_cache(
  async (): Promise<SanityHeroBanner[]> => {
    try {
      const banners = await sanityClient.fetch<SanityHeroBanner[]>(
        `*[_type == "heroBanner"] | order(order asc){
          title, subtitle, tag, color, emoji, href, isQuoteModal
        }`
      );
      return banners || [];
    } catch (error) {
      console.error("Sanity getHeroBanners error:", error);
      return [];
    }
  },
  ["sanity-hero-banners"],
  { revalidate: SANITY_REVALIDATE_SECONDS, tags: ["sanity", "heroBanner"] }
);

export const getPageSeo = unstable_cache(
  async (pageKey: string): Promise<SanityPageSeo | null> => {
    try {
      const result = await sanityClient.fetch<{
        pageKey: string;
        metaTitle?: string;
        metaDescription?: string;
        h1Heading?: string;
        seoCopy?: string;
        ogImage?: unknown;
      } | null>(
        `*[_type == "pageSeo" && pageKey == $pageKey][0]{
          pageKey, metaTitle, metaDescription, h1Heading, seoCopy, ogImage
        }`,
        { pageKey }
      );
      if (!result) return null;
      return {
        pageKey: result.pageKey,
        metaTitle: result.metaTitle,
        metaDescription: result.metaDescription,
        h1Heading: result.h1Heading,
        seoCopy: result.seoCopy,
        ogImageUrl: urlForImage(result.ogImage),
      };
    } catch (error) {
      console.error(`Sanity getPageSeo(${pageKey}) error:`, error);
      return null;
    }
  },
  ["sanity-page-seo"],
  { revalidate: SANITY_REVALIDATE_SECONDS, tags: ["sanity", "pageSeo"] }
);

export const getCategorySeo = unstable_cache(
  async (categoryName: string): Promise<SanityCategorySeo | null> => {
    try {
      const result = await sanityClient.fetch<SanityCategorySeo | null>(
        `*[_type == "categorySeo" && lower(categoryName) == lower($categoryName)][0]{
          categoryName, metaTitle, metaDescription, seoDescription
        }`,
        { categoryName }
      );
      return result || null;
    } catch (error) {
      console.error(`Sanity getCategorySeo(${categoryName}) error:`, error);
      return null;
    }
  },
  ["sanity-category-seo"],
  { revalidate: SANITY_REVALIDATE_SECONDS, tags: ["sanity", "categorySeo"] }
);

export const getAllPosts = unstable_cache(
  async (): Promise<SanityPostSummary[]> => {
    try {
      const posts = await sanityClient.fetch<
        Array<{
          _id: string;
          title: string;
          slug: { current?: string } | string;
          publishedAt?: string;
          author?: string;
          excerpt?: string;
          mainImage?: { alt?: string } & Record<string, unknown>;
        }>
      >(
        `*[_type == "post" && defined(slug.current)] | order(publishedAt desc){
          _id, title, "slug": slug.current, publishedAt, author, excerpt, mainImage
        }`
      );
      return (posts || []).map((p) => ({
        _id: p._id,
        title: p.title,
        slug: typeof p.slug === "string" ? p.slug : p.slug?.current || "",
        publishedAt: p.publishedAt,
        author: p.author,
        excerpt: p.excerpt,
        mainImageUrl: urlForImage(p.mainImage),
        mainImageAlt: p.mainImage?.alt || p.title,
      }));
    } catch (error) {
      console.error("Sanity getAllPosts error:", error);
      return [];
    }
  },
  ["sanity-all-posts"],
  { revalidate: SANITY_REVALIDATE_SECONDS, tags: ["sanity", "blog"] }
);

export const getPostBySlug = unstable_cache(
  async (slug: string): Promise<SanityPostDetail | null> => {
    try {
      const post = await sanityClient.fetch<{
        _id: string;
        title: string;
        slug: string;
        publishedAt?: string;
        author?: string;
        excerpt?: string;
        mainImage?: { alt?: string } & Record<string, unknown>;
        body?: PortableTextBlock[];
        metaTitle?: string;
        metaDescription?: string;
      } | null>(
        `*[_type == "post" && slug.current == $slug][0]{
          _id, title, "slug": slug.current, publishedAt, author, excerpt, mainImage, body, metaTitle, metaDescription
        }`,
        { slug }
      );
      if (!post) return null;
      return {
        _id: post._id,
        title: post.title,
        slug: post.slug,
        publishedAt: post.publishedAt,
        author: post.author,
        excerpt: post.excerpt,
        mainImageUrl: urlForImage(post.mainImage),
        mainImageAlt: post.mainImage?.alt || post.title,
        body: post.body,
        metaTitle: post.metaTitle,
        metaDescription: post.metaDescription,
      };
    } catch (error) {
      console.error(`Sanity getPostBySlug(${slug}) error:`, error);
      return null;
    }
  },
  ["sanity-post-by-slug"],
  { revalidate: SANITY_REVALIDATE_SECONDS, tags: ["sanity", "blog"] }
);
