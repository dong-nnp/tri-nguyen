export type Activity = {
  slug: string;
  title: string;
  context: string;
  date?: string;
  summary: string;
  paragraphs: string[];
  image: { src: string; alt: string; width: number; height: number };
};

export const activities: Activity[] = [
  {
    slug: 'hop-mat-ngay-nha-giao-viet-nam',
    title: 'Họp mặt kỷ niệm Ngày Nhà giáo Việt Nam',
    context: '20/11/2026',
    date: '2026-11-20',
    summary: 'Trí Nguyên và Trí Tâm tổ chức buổi họp mặt 20/11 để tri ân đội ngũ giáo viên, chuyên viên và nhân viên.',
    paragraphs: [
      'Buổi họp mặt là dịp để giáo viên, chuyên viên và nhân viên của hai trung tâm cùng nhìn lại công việc giáo dục, can thiệp và chăm sóc trẻ trong năm học 2025–2026. Chương trình có phần ôn lại truyền thống Ngày Nhà giáo Việt Nam, giao lưu văn nghệ và tuyên dương những cá nhân có nhiều đóng góp.',
      'Trong giáo dục đặc biệt, đội ngũ trân trọng từng tiến bộ nhỏ, từ lúc trẻ chủ động cất lời, làm quen với một kỹ năng tự phục vụ đến khi tự tin hơn bên bạn bè. Nhân dịp 20/11, Trí Nguyên và Trí Tâm gửi lời cảm ơn đến những người đã kiên trì đồng hành cùng các em.',
    ],
    image: { src: '/images/hoat-dong/20-thang-11.jpg', alt: 'Đội ngũ Trí Nguyên chụp hình trong buổi họp mặt 20/11', width: 1200, height: 1200 },
  },
  {
    slug: 'to-chuc-tet-trung-thu',
    title: 'Vui Tết Trung thu cùng Trí Nguyên – Trí Tâm',
    context: 'Trí Nguyên – Trí Tâm',
    summary: 'Các em cùng đeo mặt nạ, cầm đèn ông sao và phá cỗ trong ngày hội Trung thu tại trung tâm.',
    paragraphs: [
      'Trong ngày hội, các em hào hứng đeo mặt nạ, cầm đèn ông sao và quây quần bên mâm cỗ. Thầy cô lắng nghe cảm xúc của từng em và dành thời gian để các em làm quen với hoạt động, vui chơi theo nhịp độ của mình.',
      'Ngày Trung thu cũng là dịp để Trí Nguyên – Trí Tâm gửi lời cảm ơn đến phụ huynh đã tin tưởng và đồng hành cùng trung tâm. Từ lúc cầm chiếc đèn đến khi cùng nhau phá cỗ, mỗi em đều có cách riêng để tận hưởng ngày hội.',
    ],
    image: { src: '/images/hoat-dong/trung-thu.jpg', alt: 'Hai người lớn trong trang phục Trung thu bên mâm cỗ', width: 1150, height: 690 },
  },
  {
    slug: 'chao-mung-nam-hoc-moi',
    title: 'Chào năm học mới tại Trí Tâm Lộc Ninh',
    context: 'Năm học 2026–2027',
    summary: 'Cơ sở Trí Tâm Lộc Ninh chào năm học 2026–2027 bằng các hoạt động tô tượng và vui chơi tương tác.',
    paragraphs: [
      'Ban Giám đốc Trung tâm Trí Nguyên và đội ngũ Trí Tâm Lộc Ninh gửi lời chào năm học mới đến các em và gia đình. Trong buổi gặp mặt, đội ngũ giới thiệu định hướng học tập để phụ huynh và các em cùng làm quen với chặng đường sắp tới.',
      'Ở phần tô tượng, các em có dịp tập trung vào từng nét cọ, rèn sự khéo léo và thể hiện cảm xúc qua màu sắc. Các trò chơi tương tác và những món quà nhỏ tạo thêm cơ hội để các em chơi cùng bạn. Kết thúc ngày hội, trung tâm gửi lời cảm ơn đến gia đình và chúc các em một năm học nhiều niềm vui và tự tin hơn qua từng bước tiến.',
    ],
    image: { src: '/images/hoat-dong/chao-nam-hoc-moi.jpg', alt: 'Giáo viên bên phông trang trí chào mừng năm học mới ở Trí Tâm Lộc Ninh', width: 1320, height: 620 },
  },
  {
    slug: 'trao-tang-hoc-bong',
    title: 'Trao học bổng dịp khai giảng',
    context: 'Năm học 2026–2027',
    summary: 'Trí Nguyên trao học bổng hỗ trợ học sinh có hoàn cảnh khó khăn trong dịp khai giảng năm học mới.',
    paragraphs: [
      'Tư liệu của trung tâm ghi lại hoạt động trao học bổng tại lễ khai giảng năm học 2026–2027 của Trường Tiểu học Mạc Đĩnh Chi, phường Bình Long.',
    ],
    image: { src: '/images/hoat-dong/trao-hoc-bong.jpg', alt: 'Đại diện Trí Nguyên trao học bổng trong lễ khai giảng tại Trường Tiểu học Mạc Đĩnh Chi', width: 1200, height: 947 },
  },
];

export function activityHref(slug: string) {
  return `/hoat-dong/${slug}`;
}
