const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const site = {
  name: 'Trung tâm Giáo dục Trí Nguyên',
  shortName: 'Trí Nguyên',
  tagline: 'Yêu thương · Chia sẻ · Đồng hành',
  phone: '0902 423 923',
  phoneHref: 'tel:+84902423923',
  email: 'giaoductringuyen2019BP@gmail.com',
  addressLocality: 'Phường An Lộc',
  addressRegion: 'Đồng Nai',
  area: 'Phường An Lộc, Đồng Nai',
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=Phường%20An%20Lộc%2C%20Đồng%20Nai',
  facebookUrl: 'https://www.facebook.com/profile.php?id=100032295382081',
  zaloUrl: '',
  hours: '',
  url: process.env.SITE_URL || (vercelHost ? `https://${vercelHost}` : undefined),
  description: 'Trí Nguyên đồng hành cùng trẻ và gia đình qua các chương trình can thiệp sớm, giáo dục đặc biệt và phát triển kỹ năng tại Đồng Nai.',
};

export const navigation = [
  ['Trang chủ', '/'],
  ['Giới thiệu', '/gioi-thieu'],
  ['Chương trình', '/chuong-trinh'],
  ['Đội ngũ', '/doi-ngu'],
  ['Hoạt động', '/hoat-dong'],
  ['Liên hệ', '/lien-he'],
] as const;
