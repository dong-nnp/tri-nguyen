import type { MetadataRoute } from 'next';
import { publicUrl } from '@/config/paths';
import { site } from '@/config/site';

export const dynamic = 'force-static';

export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: '*', allow: '/' }, ...(site.url && { sitemap: publicUrl('/sitemap.xml', site.url) }) };
}
