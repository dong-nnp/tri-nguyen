import { Container, Heading, OrganicImage } from '../ui/Primitives';
import { Reveal } from '../animations/Reveal';
import { teamMembers } from '@/data/content';

export function TeamSection() {
  return <section className="section team" id="doi-ngu" tabIndex={-1}><Container>
    <Reveal className="editorial-grid">
      <div><Heading label="Đội ngũ" title="Những người cùng con luyện tập mỗi ngày">Giáo viên, chuyên viên và nhân viên hỗ trợ cùng phối hợp trong quá trình giáo dục và can thiệp. Đội ngũ trao đổi với gia đình về cách luyện tập và những thay đổi quan sát được ở trẻ.</Heading></div>
      <figure><OrganicImage src="/images/doi-ngu.jpg" alt="Tập thể Trí Nguyên trong buổi gặp mặt của trung tâm" sizes="(min-width: 800px) 48vw, 90vw" /><figcaption>Ảnh tập thể từ tư liệu của trung tâm</figcaption></figure>
    </Reveal>
    {teamMembers.length > 0 && <div className="team-grid">{teamMembers.map((member) => <article key={member.name}><OrganicImage src={member.portrait} alt={member.name} sizes="(min-width: 800px) 30vw, 90vw" /><h3>{member.name}</h3><p>{member.role} · {member.specialty}</p><p>{member.bio}</p></article>)}</div>}
  </Container></section>;
}
