import { Container, Heading } from '../ui/Primitives';
import { Reveal } from '../animations/Reveal';
import { approach } from '@/data/content';

export function ApproachSection() {
  return <section className="section approach"><Container>
    <Heading label="Quy trình hỗ trợ" title="Từ buổi tư vấn đến những bước tiến hằng ngày" />
    <Reveal><ol className="timeline">{approach.map(([title, text], index) => <li key={title}>
      <span aria-hidden="true">{String(index + 1).padStart(2, '0')}</span><h3>{title}</h3><p>{text}</p>
    </li>)}</ol></Reveal>
  </Container></section>;
}
