import { groq } from 'next-sanity';

export const siteSettingsQuery = groq`
  *[_type == "siteSettings"][0] {
    siteTitle,
    tagline,
    "brandLogoUrl": brandLogo.asset->url,
    "brandLogoSvgUrl": brandLogoSvg.asset->url,
    "heroVideoUrl": heroBackgroundVideo.asset->url,
    "workshopPortraitUrl": workshopPortraitImage.asset->url,
    "workshopLandscapeUrl": workshopLandscapeImage.asset->url,
    "studioFacilityUrl": studioFacilityImage.asset->url,
    beforeAfterService,
    beforeAfterStages,
    "beforeImageUrl": beforeImage.asset->url,
    "afterImageUrl": afterImage.asset->url,
    wheelThumbnails[] {
      targetObject,
      label,
      "thumbUrl": thumbnail.asset->url
    }
  }
`;

export const servicesQuery = groq`
  *[_type == "serviceItem"] | order(order asc, _createdAt asc) {
    _id,
    name,
    shortTitle,
    "slug": slug.current,
    code,
    order,
    category,
    tagline,
    shortDescription,
    "heroImageUrl": heroImage.asset->url,
    "showcaseVideoUrl": showcaseVideo.asset->url,
    specs[] {
      label,
      value
    },
    features,
    process[] {
      step,
      title,
      desc
    },
    recommendedVehicles,
    showOnHome,
    showOnServicesPage
  }
`;

export const galleryCategoriesQuery = groq`
  *[_type == "galleryCategory"] | order(order asc, title asc) {
    _id,
    title,
    "value": value.current,
    order
  }
`;

export const galleryItemsQuery = groq`
  *[_type == "galleryItem"] | order(order asc, _createdAt desc) {
    _id,
    title,
    type,
    "category": coalesce(category->value.current, "other"),
    "categoryLabel": coalesce(category->title, "Other"),
    vehicle,
    tag,
    duration,
    views,
    description,
    "coverImageUrl": coverImage.asset->url,
    "videoUrl": video.asset->url,
    "galleryImageUrls": galleryImages[].asset->url,
    "galleryVideoUrls": galleryVideos[].asset->url,
    showInReelsShowcase,
    featuredOnHome,
    featuredInAbout,
    order
  }
`;

export const reelsQuery = groq`
  *[_type == "galleryItem" && type == "reel" && showInReelsShowcase == true] | order(order asc, _createdAt desc)[0...10] {
    _id,
    title,
    vehicle,
    "service": tag,
    duration,
    views,
    description,
    "posterImageUrl": coverImage.asset->url,
    "videoUrl": video.asset->url,
    order
  }
`;

export const reelsFallbackQuery = groq`
  *[_type == "galleryItem" && type == "reel" && defined(video.asset)] | order(order asc, _createdAt desc)[0...10] {
    _id,
    title,
    vehicle,
    "service": tag,
    duration,
    views,
    description,
    "posterImageUrl": coverImage.asset->url,
    "videoUrl": video.asset->url,
    order
  }
`;

export const teamMembersQuery = groq`
  *[_type == "teamMember"] | order(order asc, _createdAt asc) {
    _id,
    name,
    role,
    badge,
    isFounder,
    bio,
    quote,
    "photoUrl": photo.asset->url,
    order
  }
`;

export const blogPostsQuery = groq`
  *[_type == "blogPost"] | order(order asc, _createdAt desc) {
    _id,
    title,
    "slug": slug.current,
    category,
    publishedDate,
    readTime,
    excerpt,
    "coverImageUrl": coverImage.asset->url,
    "videoUrl": video.asset->url,
    order
  }
`;
