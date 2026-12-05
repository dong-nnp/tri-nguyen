import { OrganicImage, Container, Heading } from '../ui/Primitives';
import { Reveal } from '../animations/Reveal';

export function AboutSection() {
  return <section className="section about" id="gioi-thieu" tabIndex={-1}><Container><Reveal className="editorial-grid">
    <figure><OrganicImage src="/images/giao-vien.jpg" alt="Tập thể giáo viên và nhân viên tại buổi họp mặt kỷ niệm Ngày Nhà giáo Việt Nam" sizes="(min-width: 800px) 42vw, 90vw" /><figcaption>Buổi họp mặt Ngày Nhà giáo Việt Nam của Trí Nguyên – Trí Tâm</figcaption></figure>
    <div><Heading label="Về Trí Nguyên" title="Đồng hành từ những bước nhỏ">Hình thành từ năm 2018, Trí Nguyên hoạt động trong lĩnh vực can thiệp sớm và giáo dục đặc biệt. Trung tâm giúp trẻ phát triển những kỹ năng có thể sử dụng ở lớp, tại nhà và khi vui chơi cùng bạn.</Heading>
    <p>Đội ngũ xây dựng mục tiêu phù hợp với từng trẻ và phối hợp với gia đình để duy trì việc thực hành trong đời sống hằng ngày.</p>
    <p className="editorial-note">Yêu thương · Chia sẻ · Đồng hành</p></div>
  </Reveal></Container></section>;
}
