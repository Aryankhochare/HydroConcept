import { defineField, defineType } from 'sanity';

export const galleryItem = defineType({
  name: 'galleryItem',
  title: 'Gallery & Reel Item',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Project / Reel Title',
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
      description: 'e.g. Lamborghini Aventador SV or Hydro Concept Studio',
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
      description: 'Required for photos. Recommended poster/thumbnail for video reels (auto-generated when uploaded via script).',
      options: { hotspot: true },
      validation: (Rule) =>
        Rule.custom((value, context) => {
          const doc = context.document as { type?: string; video?: { asset?: unknown } } | undefined;
          if (doc?.type === 'reel' && doc?.video?.asset) {
            return true;
          }
          return value ? true : 'Please upload a cover/poster image (or a video file for reels).';
        }),
    }),
    defineField({
      name: 'video',
      title: 'Primary Video File (For Reels)',
      type: 'file',
      description: 'Upload MP4/WebM/MOV video for reel cards, homepage carousel, and gallery lightbox playback.',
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
      name: 'showInReelsShowcase',
      title: 'Show in Homepage Reels Carousel (Max 10)',
      type: 'boolean',
      description: 'Toggle ON to feature this video reel inside the homepage 3D Reels Showcase. Only the first 10 ordered reels are displayed.',
      initialValue: false,
      hidden: ({ document }) => document?.type !== 'reel',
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
      description: 'Lower numbers appear first (1–10 appear in the Homepage Reels Showcase when featured).',
    }),
  ],
  orderings: [
    {
      title: 'Display Order (Low → High)',
      name: 'orderAsc',
      by: [
        { field: 'order', direction: 'asc' },
        { field: '_createdAt', direction: 'desc' },
      ],
    },
    {
      title: 'Newest First',
      name: 'createdDesc',
      by: [{ field: '_createdAt', direction: 'desc' }],
    },
  ],
  preview: {
    select: {
      title: 'title',
      vehicle: 'vehicle',
      type: 'type',
      featured: 'showInReelsShowcase',
      duration: 'duration',
      media: 'coverImage',
    },
    prepare({ title, vehicle, type, featured, duration, media }) {
      const kindLabel = type === 'reel' ? `REEL${duration ? ` • ${duration}` : ''}` : 'PHOTO';
      const star = type === 'reel' && featured ? '★ HOME • ' : '';
      return {
        title: title || 'Untitled',
        subtitle: `${star}${kindLabel}${vehicle ? ` — ${vehicle}` : ''}`,
        media,
      };
    },
  },
});
