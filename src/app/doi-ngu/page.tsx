import { PageIntro } from '@/components/layout/PageIntro';
import { TeamSection } from '@/components/sections/TeamSection';
import { pageMetadata } from '@/config/metadata';

const title = 'Đội ngũ';
const description = 'Tìm hiểu về giáo viên, chuyên viên và nhân viên hỗ trợ tại Trung tâm Giáo dục Trí Nguyên.';
export const metadata = pageMetadata({ title, description, pathname: '/doi-ngu' });

export default function TeamPage() {
  return <><PageIntro title={title} /><TeamSection /></>;
}
