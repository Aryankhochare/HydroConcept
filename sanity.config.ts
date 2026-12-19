import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';
import { schema } from './sanity/schemaTypes';
import { structure } from './sanity/structure';
import { dataset, projectId } from './sanity/env';

export default defineConfig({
  basePath: '/studio',
  projectId,
  dataset,
  title: 'HYDRO CONCEPT Media & Content Studio',
  schema,
  plugins: [structureTool({ structure })],
});
