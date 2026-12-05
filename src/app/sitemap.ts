import type { MetadataRoute } from 'next';
import { navigation, site } from '@/config/site';
import { activities, activityHref } from '@/data/activities';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const url = site.url;
  if (!url) return [];
  const paths = [...navigation.map(([, href]) => href), ...activities.map(({ slug }) => activityHref(slug))];
  return paths.map((path) => ({ url: new URL(path, url).href }));
}
