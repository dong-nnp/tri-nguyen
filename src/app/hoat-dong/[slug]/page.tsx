import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ActivityContext } from '@/components/activities/ActivityList';
import { Container } from '@/components/ui/Primitives';
import { assetPath } from '@/config/paths';
import { pageMetadata } from '@/config/metadata';
import { activities, activityHref } from '@/data/activities';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return activities.map(({ slug }) => ({ slug }));
}

async function getActivity(params: Props['params']) {
  const { slug } = await params;
  const post = activities.find((activity) => activity.slug === slug);
  if (!post) notFound();
  return post;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await getActivity(params);
  return pageMetadata({
    title: post.title, description: post.summary, pathname: activityHref(post.slug), image: post.image, article: true,
  });
}

export default async function ActivityPage({ params }: Props) {
  const post = await getActivity(params);
  return <article className="section"><Container className="activity-article">
    <nav className="activity-breadcrumb" aria-label="Đường dẫn bài viết"><Link href="/hoat-dong">Tất cả hoạt động</Link></nav>
    <header>
      <ActivityContext context={post.context} date={post.date} />
      <h1>{post.title}</h1>
      <p className="activity-lead">{post.summary}</p>
    </header>
    <Image src={assetPath(post.image.src)} alt={post.image.alt} width={post.image.width} height={post.image.height} sizes="(min-width: 1050px) 960px, 92vw" preload className="activity-article-photo" />
    <div className="activity-description">
      {post.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
    </div>
  </Container></article>;
}
