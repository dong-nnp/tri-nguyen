import { ActivityList } from '@/components/activities/ActivityList';
import { ContactSection } from '@/components/sections/ContactSection';
import { DevelopmentSignsSection } from '@/components/sections/DevelopmentSignsSection';
import { HeroSection } from '@/components/sections/HeroSection';
import { HomeOverviewSection } from '@/components/sections/HomeOverviewSection';
import { Button, Container } from '@/components/ui/Primitives';
import { pageMetadata } from '@/config/metadata';
import { pageUrl, publicUrl } from '@/config/paths';
import { site } from '@/config/site';
import { activities } from '@/data/activities';

export const metadata = pageMetadata({
  title: `${site.name} | Can thiệp sớm tại Đồng Nai`,
  description: site.description,
  pathname: '/',
});

export default function Home() {
  const organization = {
    '@context': 'https://schema.org',
    '@type': 'EducationalOrganization',
    name: site.name,
    description: site.description,
    telephone: site.phoneHref.slice(4),
    email: site.email,
    address: { '@type': 'PostalAddress', addressLocality: site.addressLocality, addressRegion: site.addressRegion, addressCountry: 'VN' },
    ...(site.url && { url: pageUrl('/', site.url), logo: publicUrl('/logo/tri-nguyen.png', site.url) }),
  };

  return <>
    <HeroSection />
    <HomeOverviewSection />
    <DevelopmentSignsSection />
    <section className="section activity-home" aria-labelledby="hoat-dong-noi-bat"><Container>
      <h2 id="hoat-dong-noi-bat">Hoạt động của trung tâm</h2>
      <ActivityList posts={activities.slice(0, 2)} heading="h3" />
      <Button href="/hoat-dong" kind="outline">Xem tất cả hoạt động</Button>
    </Container></section>
    <ContactSection />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organization).replace(/</g, '\\u003c') }} />
  </>;
}
