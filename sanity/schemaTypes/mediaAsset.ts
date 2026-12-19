import { defineField, defineType, useFormValue } from 'sanity';
import { projectId, dataset } from '../env';
import React from 'react';

function AssetUrlComponent() {
  const file = useFormValue(['file']) as { asset?: { _ref?: string } } | undefined;
  const ref = file?.asset?._ref;

  if (!ref) {
    return React.createElement(
      'div',
      {
        style: {
          padding: '12px',
          background: '#1a1a1a',
          border: '1px solid #333',
          borderRadius: '4px',
          color: '#C8FF2E',
          fontSize: '13px',
        },
      },
      'Upload a video, image, or PDF above first to generate its direct Sanity CDN link.'
    );
  }

  const parts = ref.split('-');
  const type = parts[0];
  const id = parts[1];

  let cdnUrl = '';
  if (type === 'image') {
    const ext = parts[3];
    cdnUrl = `https://cdn.sanity.io/images/${projectId}/${dataset}/${id}-${parts[2]}.${ext}`;
  } else {
    const ext = parts[2];
    cdnUrl = `https://cdn.sanity.io/files/${projectId}/${dataset}/${id}.${ext}`;
  }

  const handleCopy = (e: React.MouseEvent) => {
    e.preventDefault();
    navigator.clipboard.writeText(cdnUrl);
  };

  return React.createElement(
    'div',
    {
      style: {
        marginTop: '10px',
        padding: '15px',
        border: '1px solid #333',
        borderRadius: '6px',
        background: '#111',
      },
    },
    React.createElement(
      'div',
      {
        style: {
          marginBottom: '8px',
          fontWeight: 'bold',
          fontSize: '13px',
          color: '#FAFAFA',
        },
      },
      'Generated CDN Link:'
    ),
    React.createElement(
      'div',
      {
        style: {
          wordBreak: 'break-all',
          fontFamily: 'monospace',
          fontSize: '12px',
          background: '#050505',
          padding: '10px',
          border: '1px solid #222',
          borderRadius: '4px',
          marginBottom: '10px',
          color: '#C8FF2E',
        },
      },
      cdnUrl
    ),
    React.createElement(
      'button',
      {
        onClick: handleCopy,
        style: {
          background: '#C8FF2E',
          color: '#050505',
          border: 'none',
          padding: '8px 16px',
          borderRadius: '4px',
          cursor: 'pointer',
          fontWeight: '600',
          fontSize: '12px',
        },
      },
      'Copy Link'
    )
  );
}

export const mediaAsset = defineType({
  name: 'mediaAsset',
  title: 'Media Asset (Direct CDN Link)',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Asset Title / Description',
      type: 'string',
      description: 'e.g. Hero Background Video, Brand Logo, Promo Clip',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'file',
      title: 'Upload File (Video / Image / PDF)',
      type: 'file',
      options: {
        accept: 'video/*,image/*,application/pdf',
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'cdnUrl',
      title: 'Published CDN Link',
      type: 'string',
      components: {
        input: AssetUrlComponent,
      },
      readOnly: true,
    }),
  ],
});
