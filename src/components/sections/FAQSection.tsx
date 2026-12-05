import { Plus } from 'lucide-react';
import { Container, Heading } from '../ui/Primitives';
import { faq } from '@/data/content';

export function FAQSection() {
  return <section className="section faq"><Container className="faq-grid">
    <Heading label="Hỏi đáp" title="Điều phụ huynh thường hỏi" />
    <div>{faq.map(({ question, answer }) => <details name="parent-faq" key={question}><summary>{question}<Plus size={21} aria-hidden="true" /></summary><p>{answer}</p></details>)}</div>
  </Container></section>;
}
