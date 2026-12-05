import { site } from '@/config/site';
import { Branch, Button, Container } from '../ui/Primitives';

export function ContactSection() {
  return <section className="section contact" id="lien-he" tabIndex={-1}><Container>
    <div className="contact-panel"><div className="contact-copy">
      <p className="eyebrow">Liên hệ tư vấn</p><h2>Cùng con bắt đầu một hành trình mới.</h2>
      <p>Chia sẻ điều gia đình đang quan tâm để cùng Trí Nguyên tìm hiểu bước hỗ trợ phù hợp cho con.</p>
      <div className="actions"><Button href={site.facebookUrl} kind="light">Liên hệ</Button></div>
    </div><address>
      <a href={site.phoneHref}><span><small>Hotline</small>{site.phone}</span></a>
      <a href={`mailto:${site.email}`}><span><small>Email</small>{site.email}</span></a>
      <a href={site.mapUrl}><span><small>Xem khu vực trên bản đồ</small>{site.area}</span></a>
      {site.hours && <p>{site.hours}</p>}
      {site.zaloUrl && <a href={site.zaloUrl}>Nhắn qua Zalo</a>}
    </address><Branch className="contact-branch" /></div>
  </Container></section>;
}
