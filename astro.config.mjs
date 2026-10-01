// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://oakcrestprep.com',
  trailingSlash: 'always',
  integrations: [sitemap()],
  redirects: {
    '/ballantyne/': '/locations/ballantyne/',
    '/rivergate/': '/locations/rivergate/',
    '/tega-cay/': '/locations/tega-cay/',
    '/springfield/': '/locations/springfield/',
    '/lakewood-ranch/': '/locations/lakewood-ranch/',
    '/careers-preschool-jobs-near-me-preschool-teacher/': '/careers/',
    '/preschool-jobs/': '/careers/',
    '/post-a-job/': '/careers/',
    '/curriculum/': '/programs/curriculum/',
    '/enrichment-programs/': '/programs/enrichment/',
    '/character-education-initiatives/': '/programs/character-education/',
    '/spanish/': '/programs/spanish/',
    '/explorers-sign-language/': '/programs/explorers-sign-language/',
    '/rivergate-tour/': '/virtual-tour/?campus=rivergate',
    '/tega-cay-tour/': '/virtual-tour/?campus=tega-cay',
    '/tega-cay-info/': '/locations/tega-cay/',
    '/springfield-info/': '/locations/springfield/',
    '/locations': '/locations/',
    '/contact': '/contact/',
    '/classrooms': '/classrooms/',
  },
});
