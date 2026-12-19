import { defineField, defineType } from 'sanity';

export const galleryCategory = defineType({
  name: 'galleryCategory',
  title: 'Gallery Category',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Category Label',
      type: 'string',
      description: 'e.g. Hydro Dipping, Ceramic Coatings, Video Reels & Clips',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'value',
      title: 'Category Identifier (Slug)',
      type: 'slug',
      options: { source: 'title', maxLength: 96 },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'order',
      title: 'Tab Order',
      type: 'number',
    }),
  ],
  preview: {
    select: {
      title: 'title',
      subtitle: 'value.current',
    },
  },
});
