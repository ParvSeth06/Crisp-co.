export const PRODUCTS_QUERY = `
  *[_type == "product"] | order(orderRank asc, _createdAt asc) {
    "slug":        slug.current,
    name,
    tagline,
    bgFrom,
    bgTo,
    accent,
    price,
    tastingNotes,
    pairings,
    "image":       image.asset->url
  }
`

export const SITE_SETTINGS_QUERY = `
  *[_type == "siteSettings"][0] {
    heroHeadline,
    heroSubtext,
    whyBananaIntro,
    contactEmail,
    contactPhone,
    contactAddress,
    whatsappNumber
  }
`
