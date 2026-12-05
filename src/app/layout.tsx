import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import '@fontsource-variable/nunito';
import '@fontsource/be-vietnam-pro/400.css';
import '@fontsource/be-vietnam-pro/500.css';
import '@fontsource/be-vietnam-pro/600.css';
import { Footer } from '@/components/layout/Footer';
import { Header } from '@/components/layout/Header';
import { assetPath } from '@/config/paths';
import { site } from '@/config/site';
import './globals.css';

export const metadata: Metadata = {
  title: { default: site.name, template: `%s | ${site.name}` },
  description: site.description,
  metadataBase: site.url ? new URL(site.url) : undefined,
  icons: { icon: assetPath('/logo/favicon.png') },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return <html lang="vi"><body>
    <a className="skip-link" href="#noi-dung">Đến nội dung chính</a>
    <Header />
    <main id="noi-dung" tabIndex={-1}>{children}</main>
    <Footer />
  </body></html>;
}
