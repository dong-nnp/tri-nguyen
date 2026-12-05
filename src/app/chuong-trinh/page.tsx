import { PageIntro } from '@/components/layout/PageIntro';
import { ApproachSection } from '@/components/sections/ApproachSection';
import { ProgramsSection } from '@/components/sections/ProgramsSection';
import { pageMetadata } from '@/config/metadata';

const title = 'Chương trình hỗ trợ';
const description = 'Các chương trình can thiệp sớm, hỗ trợ ngôn ngữ và phát triển kỹ năng theo nhu cầu của từng trẻ.';
export const metadata = pageMetadata({ title, description, pathname: '/chuong-trinh' });

export default function ProgramsPage() {
  return <><PageIntro title={title} /><ProgramsSection /><ApproachSection /></>;
}
