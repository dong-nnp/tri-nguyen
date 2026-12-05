import { navigation } from '@/config/site';
import { Button, Container } from '../ui/Primitives';

type DetailPath = Exclude<(typeof navigation)[number][1], '/'>;

const overview = {
  '/gioi-thieu': {
    title: 'Về Trí Nguyên',
    description: 'Tìm hiểu về trung tâm và cách đội ngũ đồng hành cùng trẻ và gia đình.',
    button: 'Xem giới thiệu',
  },
  '/chuong-trinh': {
    title: 'Chương trình hỗ trợ',
    description: 'Xem các chương trình phát triển ngôn ngữ, luyện kỹ năng xã hội và chuẩn bị vào lớp 1.',
    button: 'Xem chương trình',
  },
  '/doi-ngu': {
    title: 'Đội ngũ',
    description: 'Làm quen với những giáo viên và chuyên viên trực tiếp hỗ trợ trẻ.',
    button: 'Xem đội ngũ',
  },
  '/hoat-dong': {
    title: 'Hoạt động',
    description: 'Đọc các bài viết về ngày hội, buổi gặp mặt và hoạt động cộng đồng.',
    button: 'Xem hoạt động',
  },
  '/lien-he': {
    title: 'Liên hệ và hỏi đáp',
    description: 'Tìm số điện thoại, Facebook, địa chỉ và câu trả lời cho những thắc mắc thường gặp.',
    button: 'Xem cách liên hệ',
  },
} satisfies Record<DetailPath, { title: string; description: string; button: string }>;

export function HomeOverviewSection() {
  return <section className="section home-overview" id="kham-pha" tabIndex={-1} aria-labelledby="home-overview-heading">
    <Container>
      <h2 id="home-overview-heading">Khám phá Trí Nguyên</h2>
      <ul className="home-overview-list" role="list">
        {navigation.map(([, href]) => {
          if (href === '/') return null;
          const { title, description, button } = overview[href];
          return <li key={href}>
            <div>
              <h3>{title}</h3>
              <p>{description}</p>
            </div>
            <Button href={href} kind="outline">{button}</Button>
          </li>;
        })}
      </ul>
    </Container>
  </section>;
}
