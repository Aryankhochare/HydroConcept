import { defineField, defineType } from 'sanity';

export const reelItem = defineType({
  name: 'reelItem',
  title: '3D Cylinder Reel',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Reel Title',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'vehicle',
      title: 'Vehicle',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'service',
      title: 'Service Applied',
      type: 'string',
    }),
    defineField({
      name: 'duration',
      title: 'Duration',
      type: 'string',
      description: 'e.g. 0:48',
    }),
    defineField({
      name: 'views',
      title: 'Views Count Label',
      type: 'string',
      description: 'e.g. 142K',
    }),
    defineField({
      name: 'sound',
      title: 'Audio / Sound Title',
      type: 'string',
      description: 'e.g. Original Sound - Hydro Concept Studio',
    }),
    defineField({
      name: 'posterImage',
      title: 'Reel Poster / Thumbnail Image',
      type: 'image',
      options: { hotspot: true },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'video',
      title: 'Reel Video File',
      type: 'file',
      description: 'Upload vertical/9:16 MP4/WebM/MOV video to play inside the Reel viewer.',
      options: { accept: 'video/*' },
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
      rows: 3,
    }),
    defineField({
      name: 'order',
      title: 'Display Order',
      type: 'number',
    }),
  ],
  preview: {
    select: {
      title: 'title',
      subtitle: 'vehicle',
      media: 'posterImage',
    },
  },
});
