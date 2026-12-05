import { Branch, Container, Heading } from '../ui/Primitives';
import { Reveal } from '../animations/Reveal';
import { values } from '@/data/content';

export function WhyChooseUsSection() {
  return <section className="section"><Container><Reveal className="values">
    <div><Heading label="Cách Trí Nguyên đồng hành" title="Kết nối việc học ở lớp và tại nhà" /><Branch className="values-branch" /></div>
    <div className="values-list">{values.map(({ title, text }) => <article key={title}>
      <h3>{title}</h3><p>{text}</p>
    </article>)}</div>
  </Reveal></Container></section>;
}
