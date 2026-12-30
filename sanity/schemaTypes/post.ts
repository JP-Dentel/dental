import { defineArrayMember, defineField, defineType } from "sanity";

const SERVICE_OPTIONS = [
  {
    title: "Kids — Pediatric Check-ups & Fluoride Care",
    value: "/services/kids/pediatric-checkups-fluoride-care",
  },
  {
    title: "Kids — Pit & Fissure Sealants",
    value: "/services/kids/pit-and-fissure-sealants",
  },
  {
    title: "Kids — Pediatric Fillings & Crowns",
    value: "/services/kids/pediatric-fillings-and-crowns",
  },
  {
    title: "Kids — Baby Tooth Pulp Therapy",
    value: "/services/kids/baby-tooth-pulp-therapy",
  },
  {
    title: "Kids — Space Maintainers & Growth Guidance",
    value: "/services/kids/space-maintainers-growth-guidance",
  },
  {
    title: "Kids — Habit Breaking Appliances",
    value: "/services/kids/habit-breaking-appliances",
  },
  {
    title: "Kids — Laser Tongue & Lip-Tie Release",
    value: "/services/kids/laser-tongue-lip-tie-release",
  },
  {
    title: "Kids — Sedation & Special Needs Dentistry",
    value: "/services/kids/sedation-special-needs-dentistry",
  },
  {
    title: "Adult — General & Preventive Dentistry",
    value: "/services/adult/general-and-preventive-dentistry",
  },
  {
    title: "Adult — Restorative Dentistry",
    value: "/services/adult/restorative-dentistry",
  },
  {
    title: "Adult — Root Canal Treatment",
    value: "/services/adult/root-canal-treatment",
  },
  {
    title: "Adult — Crowns & Bridges",
    value: "/services/adult/crowns-and-bridges",
  },
  {
    title: "Adult — Orthodontics & Aligners",
    value: "/services/adult/orthodontics-and-aligners",
  },
  {
    title: "Adult — Smile Makeover & Cosmetic Dentistry",
    value: "/services/adult/smile-makeover-and-cosmetic-dentistry",
  },
  {
    title: "Adult — Dental Implants",
    value: "/services/adult/dental-implants",
  },
  {
    title: "Adult — Dentures & Removable Prosthodontics",
    value: "/services/adult/dentures-and-removable-prosthodontics",
  },
];

export const postType = defineType({
  name: "post",
  title: "Blog Posts",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: {
        source: "title",
        maxLength: 96,
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "excerpt",
      title: "Short Summary (Excerpt)",
      type: "text",
      rows: 3,
      description: "Shown on blog cards and used for SEO descriptions.",
    }),
    defineField({
      name: "category",
      title: "Category",
      type: "string",
      options: {
        list: [
          { title: "Kids Care", value: "Kids Care" },
          { title: "Parents Guide", value: "Parents Guide" },
          { title: "Preventive", value: "Preventive" },
          { title: "Treatments", value: "Treatments" },
          { title: "Smile Design", value: "Smile Design" },
          { title: "Dental Care", value: "Dental Care" },
        ],
      },
      initialValue: "Kids Care",
    }),
    defineField({
      name: "mainImage",
      title: "Cover Image",
      type: "image",
      options: { hotspot: true },
      fields: [
        defineField({
          name: "alt",
          title: "Alt Text (SEO)",
          type: "string",
          description: "Briefly describe the image for accessibility and Google.",
        }),
      ],
    }),
    defineField({
      name: "publishedAt",
      title: "Published Date",
      type: "datetime",
      initialValue: () => new Date().toISOString(),
    }),
    defineField({
      name: "featured",
      title: "Feature on Homepage",
      type: "boolean",
      initialValue: false,
      description: "Featured posts appear first in the homepage Blogs section.",
    }),
    defineField({
      name: "readTime",
      title: "Read Time",
      type: "string",
      placeholder: "4 min read",
    }),
    defineField({
      name: "authorName",
      title: "Reviewed By (Name)",
      type: "string",
      initialValue: "Dr. J. Parthipann",
    }),
    defineField({
      name: "authorRole",
      title: "Reviewed By (Qualification)",
      type: "string",
      initialValue: "MDS · Pediatric and Preventive Dentist",
    }),
    defineField({
      name: "keywords",
      title: "SEO Keywords",
      type: "array",
      of: [defineArrayMember({ type: "string" })],
      options: { layout: "tags" },
    }),
    defineField({
      name: "keyTakeaways",
      title: "Key Takeaways",
      type: "array",
      of: [defineArrayMember({ type: "string" })],
      description: "Short bullet points highlighted at the top of the blog.",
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
            { title: "Heading 4", value: "h4" },
            { title: "Quote / Dentist Tip", value: "blockquote" },
          ],
          lists: [
            { title: "Bullet", value: "bullet" },
            { title: "Numbered", value: "number" },
          ],
          marks: {
            decorators: [
              { title: "Strong", value: "strong" },
              { title: "Emphasis", value: "em" },
              { title: "Underline", value: "underline" },
              { title: "Code", value: "code" },
            ],
            annotations: [
              {
                name: "link",
                type: "object",
                title: "Link",
                fields: [
                  {
                    name: "href",
                    type: "url",
                    title: "URL",
                    validation: (rule) =>
                      rule.uri({
                        allowRelative: true,
                        scheme: ["http", "https", "mailto", "tel"],
                      }),
                  },
                ],
              },
            ],
          },
        }),
        defineArrayMember({
          type: "image",
          options: { hotspot: true },
          fields: [
            { name: "alt", type: "string", title: "Alt Text" },
            { name: "caption", type: "string", title: "Caption" },
          ],
        }),
      ],
    }),
    defineField({
      name: "faqs",
      title: "Quick FAQs",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          fields: [
            defineField({
              name: "question",
              title: "Question",
              type: "string",
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: "answer",
              title: "Answer",
              type: "text",
              rows: 3,
              validation: (rule) => rule.required(),
            }),
          ],
        }),
      ],
    }),
    defineField({
      name: "relatedServiceLabel",
      title: "Related Service Label",
      type: "string",
      placeholder: "Pediatric Check-ups & Fluoride Care",
    }),
    defineField({
      name: "relatedServiceHref",
      title: "Related Service Page",
      type: "string",
      options: {
        list: SERVICE_OPTIONS,
      },
    }),
    defineField({
      name: "relatedServiceDescription",
      title: "Related Service Short Description",
      type: "text",
      rows: 2,
    }),
  ],
  preview: {
    select: {
      title: "title",
      subtitle: "category",
      media: "mainImage",
    },
  },
});
