import { defineField, defineType } from "sanity";

export const categorySeoType = defineType({
  name: "categorySeo",
  title: "Category SEO",
  type: "document",
  fields: [
    defineField({
      name: "categoryName",
      title: "Category",
      type: "string",
      options: {
        list: [
          { title: "Chemicals", value: "Chemicals" },
          { title: "Packaging", value: "Packaging" },
          { title: "Accessories", value: "Accessories" },
          { title: "Machinery", value: "Machinery" },
          { title: "Technology", value: "Technology" },
          { title: "Laundry Setup", value: "Laundry Setup" },
        ],
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "metaTitle",
      title: "Meta Title",
      type: "string",
      description: "Google search title when someone opens this category.",
      validation: (rule) => rule.required().max(75),
    }),
    defineField({
      name: "metaDescription",
      title: "Meta Description",
      type: "text",
      rows: 3,
      validation: (rule) => rule.required().max(180),
    }),
    defineField({
      name: "seoDescription",
      title: "Category SEO Intro Text (Optional)",
      type: "text",
      rows: 4,
      description: "Displayed cleanly at the top/bottom of the category product grid.",
    }),
  ],
  preview: {
    select: {
      title: "categoryName",
      subtitle: "metaTitle",
    },
  },
});
