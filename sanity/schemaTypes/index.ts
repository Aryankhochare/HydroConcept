import { type SchemaTypeDefinition } from 'sanity';
import { siteSettings } from './siteSettings';
import { serviceItem } from './serviceItem';
import { galleryCategory } from './galleryCategory';
import { galleryItem } from './galleryItem';
import { reelItem } from './reelItem';
import { teamMember } from './teamMember';
import { blogPost } from './blogPost';
import { mediaAsset } from './mediaAsset';

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [
    siteSettings,
    serviceItem,
    galleryCategory,
    galleryItem,
    reelItem,
    teamMember,
    blogPost,
    mediaAsset,
  ],
};
