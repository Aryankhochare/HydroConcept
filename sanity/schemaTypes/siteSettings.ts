import { defineField, defineType } from 'sanity';

export const siteSettings = defineType({
  name: 'siteSettings',
  title: 'Site Settings & Brand Media',
  type: 'document',
  fields: [
    defineField({
      name: 'siteTitle',
      title: 'Site Title',
      type: 'string',
      initialValue: 'HYDRO CONCEPT',
    }),
    defineField({
      name: 'tagline',
      title: 'Studio Tagline',
      type: 'string',
      initialValue: 'WE MAKE IT SHINE',
    }),
    defineField({
      name: 'brandLogo',
      title: 'Brand Logo (PNG/WebP)',
      type: 'image',
      description: 'Displayed in the Loader, Navbar, and Footer.',
      options: { hotspot: true },
    }),
    defineField({
      name: 'brandLogoSvg',
      title: 'Brand Logo (SVG File)',
      type: 'file',
      options: { accept: 'image/svg+xml' },
    }),
    defineField({
      name: 'heroBackgroundVideo',
      title: 'Hero Background Video (Optional)',
      type: 'file',
      description: 'Optional looping hero background video displayed behind the Hero section.',
      options: { accept: 'video/*' },
    }),
    defineField({
      name: 'workshopPortraitImage',
      title: 'Workshop Entrance Portrait (9:16)',
      type: 'image',
      description: 'Used on Contact section card and mobile Contact page hero banner.',
      options: { hotspot: true },
    }),
    defineField({
      name: 'workshopLandscapeImage',
      title: 'Workshop Entrance Landscape (16:9)',
      type: 'image',
      description: 'Used on Contact form backdrop and desktop Contact page hero banner.',
      options: { hotspot: true },
    }),
    defineField({
      name: 'studioFacilityImage',
      title: 'Studio Cleanroom Facility Photo',
      type: 'image',
      description: 'Displayed on the Location page cleanroom preview.',
      options: { hotspot: true },
    }),
    defineField({
      name: 'beforeAfterService',
      title: 'Before / After — Service Label',
      type: 'string',
      initialValue: 'Paint Correction',
    }),
    defineField({
      name: 'beforeAfterStages',
      title: 'Before / After — Stages Label',
      type: 'string',
      initialValue: '12-Step Process',
    }),
    defineField({
      name: 'beforeImage',
      title: 'Before Restoration Image',
      type: 'image',
      options: { hotspot: true },
    }),
    defineField({
      name: 'afterImage',
      title: 'After Restoration Image',
      type: 'image',
      options: { hotspot: true },
    }),
    defineField({
      name: 'wheelThumbnails',
      title: '3D Configurator Wheel Thumbnails',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            defineField({
              name: 'targetObject',
              title: 'Target Object ID',
              type: 'string',
              description: 'e.g. Obj_Rim_T0A, Obj_Rim_T0B, camry_duo, camry_stealth, fortuner_alloy, fortuner_satin',
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: 'label',
              title: 'Display Label',
              type: 'string',
            }),
            defineField({
              name: 'thumbnail',
              title: 'Thumbnail Image',
              type: 'image',
              validation: (Rule) => Rule.required(),
            }),
          ],
          preview: {
            select: {
              title: 'label',
              subtitle: 'targetObject',
              media: 'thumbnail',
            },
          },
        },
      ],
    }),
  ],
  preview: {
    prepare() {
      return {
        title: 'Hydro Concept Site Settings & Global Media',
      };
    },
  },
});
