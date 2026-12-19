import { defineField, defineType } from 'sanity';

export const serviceItem = defineType({
  name: 'serviceItem',
  title: 'Service',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Full Service Name',
      type: 'string',
      description: 'e.g. Precision Hydro Dipping',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'shortTitle',
      title: 'Homepage Card Title',
      type: 'string',
      description: 'Short title shown on homepage service cards, e.g. Hydro Dipping',
    }),
    defineField({
      name: 'slug',
      title: 'Slug / ID',
      type: 'slug',
      options: { source: 'name', maxLength: 96 },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'code',
      title: 'System Code',
      type: 'string',
      description: 'e.g. SYS.01',
    }),
    defineField({
      name: 'order',
      title: 'Display Order',
      type: 'number',
    }),
    defineField({
      name: 'category',
      title: 'Category Badge',
      type: 'string',
      description: 'e.g. Aesthetic Customization, Surface Shielding',
    }),
    defineField({
      name: 'tagline',
      title: 'Service Tagline',
      type: 'string',
    }),
    defineField({
      name: 'shortDescription',
      title: 'Homepage Card Description',
      type: 'text',
      rows: 2,
    }),
    defineField({
      name: 'heroImage',
      title: 'Service Photo',
      type: 'image',
      options: { hotspot: true },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'showcaseVideo',
      title: 'Service Showcase Video (Optional)',
      type: 'file',
      options: { accept: 'video/*' },
    }),
    defineField({
      name: 'specs',
      title: 'Technical Specifications',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            defineField({ name: 'label', title: 'Spec Label', type: 'string' }),
            defineField({ name: 'value', title: 'Spec Value', type: 'string' }),
          ],
        },
      ],
    }),
    defineField({
      name: 'features',
      title: 'Engineering Highlights',
      type: 'array',
      of: [{ type: 'string' }],
    }),
    defineField({
      name: 'process',
      title: 'Execution Protocol Steps',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            defineField({ name: 'step', title: 'Step Number', type: 'string' }),
            defineField({ name: 'title', title: 'Step Title', type: 'string' }),
            defineField({ name: 'desc', title: 'Step Description', type: 'text', rows: 2 }),
          ],
        },
      ],
    }),
    defineField({
      name: 'recommendedVehicles',
      title: 'Ideal Applications',
      type: 'string',
    }),
    defineField({
      name: 'showOnHome',
      title: 'Show in Homepage Carousel',
      type: 'boolean',
      initialValue: true,
    }),
    defineField({
      name: 'showOnServicesPage',
      title: 'Show on Services Detail Page',
      type: 'boolean',
      initialValue: true,
    }),
  ],
  preview: {
    select: {
      title: 'name',
      subtitle: 'code',
      media: 'heroImage',
    },
  },
});
