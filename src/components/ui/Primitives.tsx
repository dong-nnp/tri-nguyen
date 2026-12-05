import type { ReactNode } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { assetPath } from '@/config/paths';

export function Container({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`container ${className}`}>{children}</div>;
}

export function Heading({ label, title, children }: { label: string; title: string; children?: ReactNode }) {
  return <div className="section-heading"><p className="eyebrow">{label}</p><h2>{title}</h2>{children && <p>{children}</p>}</div>;
}

export function Button({ href, children, kind = 'primary' }: { href: string; children: ReactNode; kind?: 'primary' | 'outline' | 'light' }) {
  const className = `button button-${kind}`;
  return href.startsWith('/')
    ? <Link className={className} href={href}>{children}</Link>
    : <a className={className} href={href}>{children}</a>;
}

export function OrganicImage({ src, alt, sizes, priority = false }: { src: string; alt: string; sizes: string; priority?: boolean }) {
  return <div className="photo"><Image src={assetPath(src)} alt={alt} fill sizes={sizes} preload={priority} /></div>;
}

export function Branch({ className }: { className: string }) {
  return <svg className={className} viewBox="0 0 130 144" fill="none" aria-hidden="true">
    <path d="M17 134C54 109 78 74 101 20M45 112C36 90 32 66 43 49C62 64 68 82 57 100M68 84C92 89 112 80 124 60C102 55 82 62 73 75M81 66C68 50 64 29 75 10C93 23 96 42 89 52M98 31C99 17 110 7 124 4C124 19 115 30 98 31" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>;
}
