import { client } from './client';
import { isSanityConfigured } from '../env';
import {
  siteSettingsQuery,
  servicesQuery,
  galleryCategoriesQuery,
  galleryItemsQuery,
  reelsQuery,
  teamMembersQuery,
  blogPostsQuery,
} from './queries';

export interface SiteSettingsData {
  siteTitle?: string;
  tagline?: string;
  brandLogoUrl?: string;
  brandLogoSvgUrl?: string;
  heroVideoUrl?: string;
  workshopPortraitUrl?: string;
  workshopLandscapeUrl?: string;
  studioFacilityUrl?: string;
  beforeAfterService?: string;
  beforeAfterStages?: string;
  beforeImageUrl?: string;
  afterImageUrl?: string;
  wheelThumbnails?: {
    targetObject: string;
    label?: string;
    thumbUrl?: string;
  }[];
}

export interface ServiceItemData {
  _id: string;
  name: string;
  shortTitle?: string;
  slug: string;
  code?: string;
  order?: number;
  category?: string;
  tagline?: string;
  shortDescription?: string;
  heroImageUrl?: string;
  showcaseVideoUrl?: string;
  specs?: { label: string; value: string }[];
  features?: string[];
  process?: { step: string; title: string; desc: string }[];
  recommendedVehicles?: string;
  showOnHome?: boolean;
  showOnServicesPage?: boolean;
}

export interface GalleryCategoryData {
  _id: string;
  title: string;
  value: string;
  order?: number;
}

export interface GalleryItemData {
  _id: string;
  title: string;
  type: 'photo' | 'reel';
  category: string;
  categoryLabel?: string;
  vehicle: string;
  tag?: string;
  duration?: string;
  views?: string;
  description?: string;
  coverImageUrl?: string;
  videoUrl?: string;
  galleryImageUrls?: string[];
  galleryVideoUrls?: string[];
  featuredOnHome?: boolean;
  featuredInAbout?: boolean;
  order?: number;
}

export interface ReelItemData {
  _id: string;
  title: string;
  vehicle: string;
  service?: string;
  duration?: string;
  views?: string;
  sound?: string;
  description?: string;
  posterImageUrl?: string;
  videoUrl?: string;
  order?: number;
}

export interface TeamMemberData {
  _id: string;
  name: string;
  role: string;
  badge?: string;
  isFounder?: boolean;
  bio?: string;
  quote?: string;
  photoUrl?: string;
  order?: number;
}

export interface BlogPostData {
  _id: string;
  title: string;
  slug?: string;
  category?: string;
  publishedDate?: string;
  readTime?: string;
  excerpt?: string;
  coverImageUrl?: string;
  videoUrl?: string;
  order?: number;
}

import {
  FALLBACK_BLOG_POSTS,
  FALLBACK_GALLERY_CATEGORIES,
  FALLBACK_GALLERY_ITEMS,
  FALLBACK_REELS,
  FALLBACK_SERVICES,
  FALLBACK_SITE_SETTINGS,
  FALLBACK_TEAM_MEMBERS,
} from '@/lib/studio-fallbacks';

async function safeFetch<T>(query: string, fallback: T): Promise<T> {
  if (!isSanityConfigured) {
    return fallback;
  }
  try {
    const result = await client.fetch<T>(query);
    if (Array.isArray(result) && result.length === 0) {
      return fallback;
    }
    return result ?? fallback;
  } catch (error) {
    console.error('Sanity fetch failed:', error);
    return fallback;
  }
}

export async function getSiteSettings(): Promise<SiteSettingsData> {
  return safeFetch<SiteSettingsData>(siteSettingsQuery, FALLBACK_SITE_SETTINGS);
}

export async function getServices(): Promise<ServiceItemData[]> {
  return safeFetch<ServiceItemData[]>(servicesQuery, FALLBACK_SERVICES);
}

export async function getGalleryCategories(): Promise<GalleryCategoryData[]> {
  return safeFetch<GalleryCategoryData[]>(galleryCategoriesQuery, FALLBACK_GALLERY_CATEGORIES);
}

export async function getGalleryItems(): Promise<GalleryItemData[]> {
  return safeFetch<GalleryItemData[]>(galleryItemsQuery, FALLBACK_GALLERY_ITEMS);
}

export async function getReels(): Promise<ReelItemData[]> {
  return safeFetch<ReelItemData[]>(reelsQuery, FALLBACK_REELS);
}

export async function getTeamMembers(): Promise<TeamMemberData[]> {
  return safeFetch<TeamMemberData[]>(teamMembersQuery, FALLBACK_TEAM_MEMBERS);
}

export async function getBlogPosts(): Promise<BlogPostData[]> {
  return safeFetch<BlogPostData[]>(blogPostsQuery, FALLBACK_BLOG_POSTS);
}
