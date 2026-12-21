import { defineField, defineType } from "sanity";

export const seoSettingsType = defineType({
  name: "seoSettings",
  title: "Global SEO & Tracking",
  type: "document",
  fields: [
    defineField({
      name: "ga4MeasurementId",
      title: "Google Analytics / Tag ID",
      type: "string",
      description: "Your Google Tag (GTM-XXXXXXXX) or GA4 Measurement ID (G-XXXXXXXXXX).",
      initialValue: "GTM-WDKH8L88",
    }),
    defineField({
      name: "gscVerificationCode",
      title: "Google Search Console Verification Code",
      type: "string",
      description: 'Optional HTML meta tag token (only the content="..." value).',
    }),
    defineField({
      name: "defaultMetaTitle",
      title: "Default Site Title",
      type: "string",
      initialValue: "LaundryMall | Professional Laundry & Dry Cleaning Supplies",
    }),
    defineField({
      name: "defaultMetaDescription",
      title: "Default Meta Description",
      type: "text",
      rows: 3,
      initialValue:
        "The premier B2B supplier for commercial laundry, dry cleaning chemicals, packaging, and machinery.",
    }),
  ],
  preview: {
    prepare() {
      return {
        title: "Global SEO & Tracking Settings",
      };
    },
  },
});
