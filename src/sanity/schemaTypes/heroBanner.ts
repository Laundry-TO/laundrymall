import { defineField, defineType } from "sanity";

export const heroBannerType = defineType({
  name: "heroBanner",
  title: "Homepage Hero Banners",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Banner Headline",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "subtitle",
      title: "Banner Subtitle",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "tag",
      title: "Badge Tag",
      type: "string",
      description: "Short category badge (e.g., Chemicals, Machinery, Packaging).",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "href",
      title: "Target Link URL",
      type: "string",
      description: "Where clicking the banner goes (e.g., /products?category=Chemicals).",
      initialValue: "/products",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "emoji",
      title: "Icon / Emoji",
      type: "string",
      initialValue: "✨",
    }),
    defineField({
      name: "color",
      title: "Background Gradient Theme",
      type: "string",
      initialValue: "from-blue-600 via-blue-700 to-indigo-800",
      options: {
        list: [
          { title: "Royal Blue", value: "from-blue-600 via-blue-700 to-indigo-800" },
          { title: "Emerald Teal", value: "from-emerald-600 via-teal-700 to-emerald-900" },
          { title: "Purple Indigo", value: "from-purple-600 via-indigo-700 to-purple-900" },
          { title: "Amber Orange", value: "from-amber-600 via-orange-600 to-rose-700" },
          { title: "Rose Red", value: "from-rose-600 via-pink-700 to-red-900" },
        ],
      },
    }),
    defineField({
      name: "order",
      title: "Display Order",
      type: "number",
      initialValue: 1,
    }),
    defineField({
      name: "isQuoteModal",
      title: "Open Turnkey Quote Popup Instead of Link?",
      type: "boolean",
      initialValue: false,
    }),
  ],
  orderings: [
    {
      title: "Display Order",
      name: "orderAsc",
      by: [{ field: "order", direction: "asc" }],
    },
  ],
  preview: {
    select: {
      title: "title",
      subtitle: "tag",
    },
  },
});
