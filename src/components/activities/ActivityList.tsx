import Image from 'next/image';
import Link from 'next/link';
import { assetPath } from '@/config/paths';
import { activityHref, type Activity } from '@/data/activities';

export function ActivityContext({ context, date }: Pick<Activity, 'context' | 'date'>) {
  return date ? <time className="activity-context" dateTime={date}>{context}</time> : <p className="activity-context">{context}</p>;
}

export function ActivityList({ posts, heading: Heading = 'h2' }: { posts: Activity[]; heading?: 'h2' | 'h3' }) {
  return <ul className="activity-list">
    {posts.map((post) => <li key={post.slug}>
      <article className="activity-card">
        <div className="activity-thumbnail">
          <Image src={assetPath(post.image.src)} alt={post.image.alt} fill sizes="(min-width: 1450px) 625px, (min-width: 680px) 46vw, 92vw" />
        </div>
        <div className="activity-card-body">
          <ActivityContext context={post.context} date={post.date} />
          <Heading className="activity-title"><Link href={activityHref(post.slug)} className="activity-link">{post.title}</Link></Heading>
          <p className="activity-summary">{post.summary}</p>
        </div>
      </article>
    </li>)}
  </ul>;
}
