import { PageIntro } from '@/components/layout/PageIntro';
import { ContactSection } from '@/components/sections/ContactSection';
import { FAQSection } from '@/components/sections/FAQSection';
import { TestimonialsSection } from '@/components/sections/TestimonialsSection';
import { pageMetadata } from '@/config/metadata';

const title = 'Liên hệ';
const description = 'Liên hệ Trung tâm Giáo dục Trí Nguyên để trao đổi về nhu cầu hỗ trợ và lịch tư vấn.';
export const metadata = pageMetadata({ title, description, pathname: '/lien-he' });

export default function ContactPage() {
  return <><PageIntro title="Liên hệ tư vấn" /><ContactSection /><FAQSection /><TestimonialsSection /></>;
}
