import { defineField, defineType } from "sanity";

export const pageSeoType = defineType({
  name: "pageSeo",
  title: "Page SEO",
  type: "document",
  fields: [
    defineField({
      name: "pageKey",
      title: "Page",
      type: "string",
      description: "Select which store page these SEO settings apply to.",
      options: {
        list: [
          { title: "Homepage (/)", value: "home" },
          { title: "All Products (/products)", value: "products" },
          { title: "About Us (/about)", value: "about" },
          { title: "Contact Us (/contact)", value: "contact" },
          { title: "FAQ (/faq)", value: "faq" },
        ],
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "metaTitle",
      title: "Meta Title",
      type: "string",
      description: "Appears in Google search results (recommended: 50–60 characters).",
      validation: (rule) => rule.required().max(75),
    }),
    defineField({
      name: "metaDescription",
      title: "Meta Description",
      type: "text",
      rows: 3,
      description: "Summary shown under the title in Google (recommended: 140–160 characters).",
      validation: (rule) => rule.required().max(180),
    }),
    defineField({
      name: "h1Heading",
      title: "Page H1 Heading (Optional)",
      type: "string",
      description: "Optional main heading override for About, Contact, or FAQ pages.",
    }),
    defineField({
      name: "seoCopy",
      title: "SEO Paragraph / Footer Copy (Optional)",
      type: "text",
      rows: 4,
      description: "Optional keyword-rich paragraph displayed cleanly at the bottom of the page.",
    }),
    defineField({
      name: "ogImage",
      title: "Social Share Image (OpenGraph)",
      type: "image",
      options: { hotspot: true },
    }),
  ],
  preview: {
    select: {
      title: "pageKey",
      subtitle: "metaTitle",
    },
    prepare({ title, subtitle }) {
      const labels: Record<string, string> = {
        home: "Homepage (/)",
        products: "All Products (/products)",
        about: "About Us (/about)",
        contact: "Contact Us (/contact)",
        faq: "FAQ (/faq)",
      };
      return {
        title: labels[title as string] || title || "Page SEO",
        subtitle,
      };
    },
  },
});
