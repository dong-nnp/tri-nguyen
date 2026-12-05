import Link from 'next/link';
import { Container } from '../ui/Primitives';
import { programs } from '@/data/content';

export function ProgramsSection() {
  return <section className="section programs" id="chuong-trinh" tabIndex={-1} aria-labelledby="programs-heading">
    <Container className="programs-layout">
      <div className="programs-intro">
        <h2 id="programs-heading">Hỗ trợ theo nhu cầu của từng trẻ</h2>
        <p>Từ những lần giao tiếp đầu tiên đến lúc làm quen với lớp Một, mỗi chương trình hướng đến những kỹ năng trẻ có thể thực hành mỗi ngày.</p>
      </div>
      <div>
        <ul className="program-list">
          {programs.map(({ title, text }) => <li className="program-row" key={title}>
            <h3>{title}</h3>
            <p>{text}</p>
          </li>)}
        </ul>
        <p className="program-contact">Để biết lịch và hình thức hỗ trợ tại từng cơ sở, <Link href="/lien-he">trao đổi với Trí Nguyên</Link>.</p>
      </div>
    </Container>
  </section>;
}
