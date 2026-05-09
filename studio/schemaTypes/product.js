export default {
  name:  'product',
  title: 'Snikks Flavor',
  type:  'document',
  orderings: [
    { title: 'Manual order', name: 'orderRank', by: [{ field: 'orderRank', direction: 'asc' }] },
  ],
  fields: [
    {
      name: 'name', title: 'Flavor Name', type: 'string',
      validation: R => R.required(),
    },
    {
      name: 'slug', title: 'Slug (URL key)', type: 'slug',
      options: { source: 'name', maxLength: 48 },
      validation: R => R.required(),
    },
    {
      name: 'tagline', title: 'Tagline', type: 'string',
      description: 'Short one-liner shown under the flavor name.',
    },
    {
      name: 'image', title: 'Packet Image', type: 'image',
      options: { hotspot: true },
      description: 'Upload the product packet image (PNG with transparent background preferred).',
    },
    {
      name: 'price', title: 'Price (₹)', type: 'number',
      initialValue: 50,
      validation: R => R.required().min(1),
    },
    {
      name: 'bgFrom', title: 'Card Gradient — Start Color', type: 'string',
      description: 'Hex color for card gradient start, e.g. #4A5C38',
    },
    {
      name: 'bgTo', title: 'Card Gradient — End Color', type: 'string',
      description: 'Hex color for card gradient end, e.g. #2E3A22',
    },
    {
      name: 'accent', title: 'Accent / Hover Color', type: 'string',
      description: 'Hex color used for hover overlays, e.g. #8A9E6C',
    },
    {
      name: 'tastingNotes', title: 'Tasting Notes', type: 'text', rows: 3,
    },
    {
      name: 'pairings', title: 'Pairs With', type: 'text', rows: 2,
    },
    {
      name: 'orderRank', title: 'Display Order', type: 'number',
      description: 'Lower number appears first on the website. 1 = first.',
      initialValue: 99,
    },
    {
      name: 'active', title: 'Show on website?', type: 'boolean',
      initialValue: true,
      description: 'Uncheck to temporarily hide this flavor without deleting it.',
    },
  ],
  preview: {
    select: { title: 'name', subtitle: 'tagline', media: 'image' },
  },
}
