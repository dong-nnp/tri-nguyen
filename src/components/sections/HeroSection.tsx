import { Branch, Button, Container, OrganicImage } from '../ui/Primitives';
import { site } from '@/config/site';

export function HeroSection() {
  return <section className="hero" id="trang-chu" tabIndex={-1}><Container className="hero-grid">
    <div className="hero-copy">
      <p className="eyebrow">Can thiệp sớm & giáo dục đặc biệt</p>
      <h1><span>Mỗi trẻ em</span> <span>đều có một</span> <em>nhịp điệu riêng.</em></h1>
      <p className="hero-description">{site.shortName} đồng hành cùng trẻ phát triển ngôn ngữ, giao tiếp và kỹ năng sống, theo nhịp độ của từng em.</p>
      <div className="actions"><Button href="/lien-he">Đăng ký tư vấn</Button><Button href="/gioi-thieu" kind="outline">Tìm hiểu về trung tâm</Button></div>
    </div>
    <figure className="hero-figure">
      <div className="hero-art">
        <OrganicImage src="/images/hero-doi-ngu.jpg" alt="Các thành viên đội ngũ Trí Nguyên chụp ảnh cùng bó hoa tại buổi họp mặt Ngày Nhà giáo Việt Nam" sizes="(min-width: 1200px) 540px, (min-width: 800px) 48vw, 90vw" priority />
        <Branch className="hero-branch" />
      </div>
      <figcaption>Đội ngũ Trí Nguyên tại buổi họp mặt 20/11</figcaption>
    </figure>
  </Container><svg viewBox="0 0 1440 54" className="hero-wave" preserveAspectRatio="none" aria-hidden="true"><path d="M0 22C250 62 400 4 700 14C1020 26 1150 59 1440 10V54H0Z" fill="currentColor" /></svg></section>;
}
