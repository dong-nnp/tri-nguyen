import Link from 'next/link';
import { navigation, site } from '@/config/site';
import { Container } from '../ui/Primitives';
import { Brand } from './Header';

export function Footer() {
  return <footer className="footer"><Container>
    <div className="footer-grid">
      <div><Brand /><p>{site.tagline}</p></div>
      <nav aria-label="Liên kết cuối trang"><h2>Khám phá</h2>
        {navigation.slice(1).map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}
      </nav>
      <div><h2>Liên hệ</h2><a href={site.phoneHref}>{site.phone}</a><a href={`mailto:${site.email}`}>{site.email}</a><a href={site.mapUrl}>{site.area}</a>
        {site.facebookUrl && <a href={site.facebookUrl}>Facebook</a>}
        {site.zaloUrl && <a href={site.zaloUrl}>Zalo</a>}
      </div>
    </div>
    <p className="copyright">© {new Date().getFullYear()} {site.name}</p>
  </Container></footer>;
}
