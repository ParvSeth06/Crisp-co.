import { defineConfig } from 'sanity'
import { structureTool } from 'sanity/structure'
import { visionTool } from '@sanity/vision'
import { schemaTypes } from './schemaTypes'

export default defineConfig({
  name:    'crispnco-studio',
  title:   'Crisp&Co. Admin',

  projectId: process.env.SANITY_STUDIO_PROJECT_ID,
  dataset:   process.env.SANITY_STUDIO_DATASET || 'production',

  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title('Crisp&Co. Content')
          .items([
            S.listItem()
              .title('🌶️ Snikks Flavors')
              .child(S.documentTypeList('product').title('Snikks Flavors')),
            S.divider(),
            S.listItem()
              .title('⚙️ Site Settings')
              .child(S.document().schemaType('siteSettings').documentId('siteSettings')),
          ]),
    }),
    visionTool(),
  ],

  schema: { types: schemaTypes },
})
