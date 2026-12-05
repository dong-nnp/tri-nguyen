import Image from 'next/image';
import Link from 'next/link';
import { assetPath } from '@/config/paths';
import { site } from '@/config/site';
import { Button, Container } from '../ui/Primitives';
import { MobileMenu } from './MobileMenu';
import { NavLinks } from './NavLinks';

export function Brand() {
  return <Link className="brand" href="/">
    <Image src={assetPath('/logo/tri-nguyen.png')} width={49} height={49} alt="" unoptimized />
    <span><small>TRUNG TÂM GIÁO DỤC</small><strong>{site.shortName}</strong></span>
  </Link>;
}

export function Header() {
  return <header className="site-header"><Container className="header-row">
    <Brand />
    <nav className="desktop-nav" aria-label="Điều hướng chính"><NavLinks /></nav>
    <div className="header-cta"><Button href="/lien-he">Đăng ký tư vấn</Button></div>
    <MobileMenu />
  </Container></header>;
}
