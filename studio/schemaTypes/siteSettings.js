export default {
  name:  'siteSettings',
  title: 'Site Settings',
  type:  'document',
  __experimental_actions: ['update', 'publish'],
  fields: [
    {
      name: 'heroHeadline', title: 'Hero — Headline', type: 'string',
      description: 'Main headline on the home page.',
    },
    {
      name: 'heroSubtext', title: 'Hero — Sub-text', type: 'text', rows: 3,
      description: 'Paragraph below the hero headline.',
    },
    {
      name: 'whyBananaIntro', title: 'Why Banana — Intro paragraph', type: 'text', rows: 4,
    },
    {
      name: 'contactEmail', title: 'Contact Email', type: 'string',
    },
    {
      name: 'contactPhone', title: 'Contact Phone', type: 'string',
    },
    {
      name: 'contactAddress', title: 'Address', type: 'string',
    },
    {
      name: 'whatsappNumber', title: 'WhatsApp Number (digits only)', type: 'string',
      description: 'e.g. 919999999999  (country code + number, no + sign)',
    },
    {
      name: 'fssaiNumber', title: 'FSSAI Licence Number', type: 'string',
    },
  ],
  preview: {
    prepare: () => ({ title: 'Site Settings' }),
  },
}
