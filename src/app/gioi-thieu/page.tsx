import { PageIntro } from '@/components/layout/PageIntro';
import { AboutSection } from '@/components/sections/AboutSection';
import { WhyChooseUsSection } from '@/components/sections/WhyChooseUsSection';
import { pageMetadata } from '@/config/metadata';

const title = 'Giới thiệu';
const description = 'Tìm hiểu về Trung tâm Giáo dục Trí Nguyên và cách đội ngũ đồng hành cùng trẻ và gia đình.';
export const metadata = pageMetadata({ title, description, pathname: '/gioi-thieu' });

export default function AboutPage() {
  return <><PageIntro title="Về Trung tâm Trí Nguyên" /><AboutSection /><WhyChooseUsSection /></>;
}
