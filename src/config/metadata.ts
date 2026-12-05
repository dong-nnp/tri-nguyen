import type { Metadata } from 'next';
import { site } from './site';
import { pageUrl, publicUrl } from './paths';

export function pageMetadata({
  title, description, pathname, image, article = false,
}: {
  title: string;
  description: string;
  pathname: string;
  image?: { src: string; alt: string };
  article?: boolean;
}): Metadata {
  const graphTitle = pathname === '/' ? title : `${title} | ${site.name}`;
  const canonical = site.url ? pageUrl(pathname, site.url) : undefined;
  return {
    title: pathname === '/' ? { absolute: title } : title,
    description,
    ...(canonical && { alternates: { canonical } }),
    openGraph: {
      type: article ? 'article' : 'website',
      locale: 'vi_VN',
      siteName: site.name,
      title: graphTitle,
      description,
      ...(site.url && { url: canonical, images: [{
        url: publicUrl(image?.src ?? '/images/hero-doi-ngu.jpg', site.url),
        alt: image?.alt ?? 'Đội ngũ Trí Nguyên tại buổi họp mặt 20/11',
      }] }),
    },
  };
}
