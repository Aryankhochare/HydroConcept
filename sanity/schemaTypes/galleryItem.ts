import { defineField, defineType } from 'sanity';

export const galleryItem = defineType({
  name: 'galleryItem',
  title: 'Gallery & Transformation Item',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Project Title',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'type',
      title: 'Media Type',
      type: 'string',
      options: {
        list: [
          { title: 'Studio Photo', value: 'photo' },
          { title: 'Video Reel / Clip', value: 'reel' },
        ],
        layout: 'radio',
      },
      initialValue: 'photo',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'category',
      title: 'Gallery Category',
      type: 'reference',
      to: [{ type: 'galleryCategory' }],
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'vehicle',
      title: 'Vehicle / Build Name',
      type: 'string',
      description: 'e.g. Lamborghini Aventador SV',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'tag',
      title: 'Service / Technique Tag',
      type: 'string',
      description: 'e.g. Forged Carbon Dip + Ceramic',
    }),
    defineField({
      name: 'coverImage',
      title: 'Cover / Poster Image',
      type: 'image',
      options: { hotspot: true },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'video',
      title: 'Primary Video File (For Reels)',
      type: 'file',
      description: 'Upload MP4/WebM/MOV video for reel cards and lightbox playback.',
      options: { accept: 'video/*' },
    }),
    defineField({
      name: 'galleryImages',
      title: 'Additional Photos (Optional)',
      type: 'array',
      options: { layout: 'grid' },
      of: [{ type: 'image', options: { hotspot: true } }],
    }),
    defineField({
      name: 'galleryVideos',
      title: 'Additional Videos (Optional)',
      type: 'array',
      options: { layout: 'grid' },
      of: [{ type: 'file', options: { accept: 'video/*' } }],
    }),
    defineField({
      name: 'duration',
      title: 'Video Duration (For Reels)',
      type: 'string',
      description: 'e.g. 0:48',
    }),
    defineField({
      name: 'views',
      title: 'Views Label (For Reels)',
      type: 'string',
      description: 'e.g. 142K',
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
      rows: 3,
    }),
    defineField({
      name: 'featuredOnHome',
      title: 'Feature in Homepage Transformations Section',
      type: 'boolean',
      initialValue: false,
    }),
    defineField({
      name: 'featuredInAbout',
      title: 'Feature in About Page Archives',
      type: 'boolean',
      initialValue: false,
    }),
    defineField({
      name: 'order',
      title: 'Order Position',
      type: 'number',
    }),
  ],
  preview: {
    select: {
      title: 'title',
      subtitle: 'vehicle',
      media: 'coverImage',
    },
  },
});
