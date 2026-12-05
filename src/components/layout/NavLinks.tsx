'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { navigation } from '@/config/site';

export function NavLinks({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();

  return navigation.map(([label, href]) => {
    const current = pathname === href ? 'page' : pathname.startsWith(`${href}/`) ? 'location' : undefined;
    return <Link key={href} href={href} aria-current={current} onNavigate={onNavigate}>{label}</Link>;
  });
}
