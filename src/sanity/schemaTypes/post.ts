import { defineArrayMember, defineField, defineType } from "sanity";

export const postType = defineType({
  name: "post",
  title: "Blog Post",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Article Title (H1)",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "slug",
      title: "URL Slug",
      type: "slug",
      options: { source: "title", maxLength: 96 },
      description: "Determines the URL: laundrymall.in/blog/<slug>",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "publishedAt",
      title: "Published Date",
      type: "datetime",
      initialValue: () => new Date().toISOString(),
    }),
    defineField({
      name: "author",
      title: "Author Name",
      type: "string",
      initialValue: "LaundryMall Editorial Team",
    }),
    defineField({
      name: "excerpt",
      title: "Short Summary",
      type: "text",
      rows: 3,
      description: "Shown on the /blog listing cards.",
      validation: (rule) => rule.max(220),
    }),
    defineField({
      name: "mainImage",
      title: "Cover Image",
      type: "image",
      options: { hotspot: true },
      fields: [
        defineField({
          name: "alt",
          title: "Alt Text (for SEO)",
          type: "string",
        }),
      ],
    }),
    defineField({
      name: "body",
      title: "Article Content",
      type: "array",
      of: [
        defineArrayMember({
          type: "block",
          styles: [
            { title: "Normal", value: "normal" },
            { title: "Heading 2", value: "h2" },
            { title: "Heading 3", value: "h3" },
            { title: "Quote", value: "blockquote" },
          ],
        }),
        defineArrayMember({
          type: "image",
          options: { hotspot: true },
          fields: [
            defineField({
              name: "alt",
              title: "Alt Text (for SEO)",
              type: "string",
            }),
          ],
        }),
      ],
    }),
    defineField({
      name: "metaTitle",
      title: "SEO Meta Title (Optional)",
      type: "string",
      description: "Defaults to Article Title if left blank.",
      validation: (rule) => rule.max(75),
    }),
    defineField({
      name: "metaDescription",
      title: "SEO Meta Description (Optional)",
      type: "text",
      rows: 3,
      description: "Defaults to Short Summary if left blank.",
      validation: (rule) => rule.max(180),
    }),
  ],
  preview: {
    select: {
      title: "title",
      media: "mainImage",
      subtitle: "publishedAt",
    },
  },
});
