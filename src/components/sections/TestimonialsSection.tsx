import { Container, Heading } from '../ui/Primitives';
import { testimonials } from '@/data/content';

export function TestimonialsSection() {
  if (testimonials.length === 0) return null;
  return <section className="section"><Container><Heading label="Gia đình" title="Chia sẻ của phụ huynh" />
    {testimonials.map(({ quote, attribution }) => <figure className="testimonial" key={quote}><blockquote>{quote}</blockquote><figcaption>{attribution}</figcaption></figure>)}
  </Container></section>;
}
