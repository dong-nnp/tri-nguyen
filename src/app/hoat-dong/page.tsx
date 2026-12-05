import { ActivityList } from '@/components/activities/ActivityList';
import { PageIntro } from '@/components/layout/PageIntro';
import { Container } from '@/components/ui/Primitives';
import { pageMetadata } from '@/config/metadata';
import { activities } from '@/data/activities';

const title = 'Hoạt động';
const description = 'Những buổi gặp mặt, ngày hội và hoạt động cộng đồng của Trí Nguyên – Trí Tâm.';
export const metadata = pageMetadata({ title, description, pathname: '/hoat-dong' });

export default function ActivitiesPage() {
  return <>
    <PageIntro title={title} description={description} />
    <section className="section activity-index" aria-label="Các bài viết hoạt động"><Container>
      <ActivityList posts={activities} />
    </Container></section>
  </>;
}
