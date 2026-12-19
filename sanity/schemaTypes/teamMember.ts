import { defineField, defineType } from 'sanity';

export const teamMember = defineType({
  name: 'teamMember',
  title: 'Team Member / Founder',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Full Name',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'role',
      title: 'Title / Role',
      type: 'string',
      description: 'e.g. Founder & Pilot #77, Co-Founder & Technical Art Director',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'badge',
      title: 'Badge / Plate Text (Optional)',
      type: 'string',
      description: 'e.g. PILOT #77 // RE GT CUP RACER',
    }),
    defineField({
      name: 'isFounder',
      title: 'Primary Founder Spotlight',
      type: 'boolean',
      initialValue: false,
    }),
    defineField({
      name: 'photo',
      title: 'Portrait Photo',
      type: 'image',
      options: { hotspot: true },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'bio',
      title: 'Biography',
      type: 'text',
      rows: 5,
    }),
    defineField({
      name: 'quote',
      title: 'Featured Quote (Optional)',
      type: 'text',
      rows: 3,
    }),
    defineField({
      name: 'order',
      title: 'Order Position',
      type: 'number',
    }),
  ],
  preview: {
    select: {
      title: 'name',
      subtitle: 'role',
      media: 'photo',
    },
  },
});
