import { Container, Heading } from '../ui/Primitives';
import { Reveal } from '../animations/Reveal';
import { signs } from '@/data/content';

export function DevelopmentSignsSection() {
  return <section className="section signs" aria-labelledby="signs-heading"><Container>
    <div id="signs-heading"><Heading label="Quan sát cùng con" title="Khi nào con có thể cần thêm hỗ trợ?">Nếu những khó khăn sau lặp lại trong sinh hoạt, bạn có thể ghi lại tình huống cụ thể để trao đổi với người có chuyên môn.</Heading></div>
    <Reveal className="sign-grid" stagger>{signs.map(({ title, text }) => <article key={title}><h3>{title}</h3><p>{text}</p></article>)}</Reveal>
  </Container></section>;
}
