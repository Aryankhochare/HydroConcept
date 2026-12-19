import type { StructureResolver } from 'sanity/structure';

export const structure: StructureResolver = (S) =>
  S.list()
    .title('HYDRO CONCEPT Studio')
    .items([
      // Unified Gallery & Reels hub
      S.listItem()
        .title('Gallery & Reels')
        .child(
          S.list()
            .title('Gallery & Reels')
            .items([
              S.listItem()
                .title('Homepage Reels Carousel (Top 10)')
                .child(
                  S.documentList()
                    .title('Homepage Reels Carousel (Max 10 Shown)')
                    .filter(
                      '_type == "galleryItem" && type == "reel" && showInReelsShowcase == true'
                    )
                    .defaultOrdering([
                      { field: 'order', direction: 'asc' },
                      { field: '_createdAt', direction: 'desc' },
                    ])
                ),
              S.listItem()
                .title('All Video Reels')
                .child(
                  S.documentList()
                    .title('All Video Reels')
                    .filter('_type == "galleryItem" && type == "reel"')
                    .defaultOrdering([
                      { field: 'order', direction: 'asc' },
                      { field: '_createdAt', direction: 'desc' },
                    ])
                ),
              S.listItem()
                .title('All Studio Photos')
                .child(
                  S.documentList()
                    .title('All Studio Photos')
                    .filter('_type == "galleryItem" && type == "photo"')
                    .defaultOrdering([
                      { field: 'order', direction: 'asc' },
                      { field: '_createdAt', direction: 'desc' },
                    ])
                ),
              S.listItem()
                .title('All Gallery Items')
                .child(
                  S.documentTypeList('galleryItem')
                    .title('All Gallery Items')
                    .defaultOrdering([
                      { field: 'order', direction: 'asc' },
                      { field: '_createdAt', direction: 'desc' },
                    ])
                ),
              S.divider(),
              S.documentTypeListItem('galleryCategory').title('Gallery Categories'),
            ])
        ),

      S.divider(),

      // Site-wide settings singleton
      S.listItem()
        .title('Site Settings')
        .id('siteSettings')
        .child(
          S.document()
            .schemaType('siteSettings')
            .documentId('siteSettings')
            .title('Site Settings')
        ),

      S.documentTypeListItem('serviceItem').title('Services'),
      S.documentTypeListItem('teamMember').title('Team Members'),
      S.documentTypeListItem('blogPost').title('Blog Posts'),
      S.documentTypeListItem('mediaAsset').title('Media Assets'),
    ]);
