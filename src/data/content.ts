export const signs = [
  { title: 'Ngôn ngữ', text: 'Con ít dùng từ hoặc gặp khó khăn khi diễn đạt điều mình muốn.' },
  { title: 'Giao tiếp', text: 'Con ít chủ động trao đổi bằng lời nói, ánh mắt hoặc cử chỉ.' },
  { title: 'Tương tác', text: 'Con gặp khó khăn khi tham gia trò chơi hoặc chơi luân phiên.' },
  { title: 'Cảm xúc', text: 'Con cần nhiều hỗ trợ khi chuyển hoạt động hoặc bình tĩnh trở lại.' },
  { title: 'Kỹ năng', text: 'Con cần thêm thời gian để làm quen với kỹ năng sinh hoạt và học tập.' },
];

export const programs = [
  { title: 'Hỗ trợ trẻ chậm nói', text: 'Phát triển khả năng hiểu lời, diễn đạt và giao tiếp trong sinh hoạt hằng ngày.' },
  { title: 'Can thiệp cá nhân 1:1', text: 'Xây dựng mục tiêu hỗ trợ theo nhu cầu và khả năng của từng trẻ.' },
  { title: 'Kỹ năng xã hội', text: 'Thực hành tương tác, chơi cùng bạn và tham gia hoạt động nhóm.' },
  { title: 'Nền tảng vào lớp 1', text: 'Làm quen với nề nếp, kỹ năng học tập và môi trường lớp học.' },
  { title: 'Can thiệp tại nhà', text: 'Thực hành các kỹ năng trong môi trường quen thuộc của trẻ.' },
  { title: 'Đồng hành trực tuyến', text: 'Trao đổi 1:1 từ xa để phụ huynh đưa mục tiêu hỗ trợ vào sinh hoạt tại nhà.' },
];

export const approach = [
  ['Tiếp nhận & tư vấn', 'Lắng nghe những quan sát và mong muốn của gia đình.'],
  ['Đánh giá nhu cầu', 'Tìm hiểu điểm mạnh, khả năng hiện tại và nhu cầu hỗ trợ của trẻ.'],
  ['Lập kế hoạch cá nhân', 'Xây dựng kế hoạch giáo dục cá nhân (IEP) với các mục tiêu phù hợp.'],
  ['Triển khai hỗ trợ', 'Thực hành các kỹ năng qua những hoạt động phù hợp với trẻ.'],
  ['Theo dõi & điều chỉnh', 'Trao đổi với gia đình và điều chỉnh mục tiêu theo tiến trình.'],
] as const;

export const values = [
  { title: 'Mục tiêu riêng cho từng trẻ', text: 'Kế hoạch bắt đầu từ khả năng hiện tại và những kỹ năng trẻ cần trong đời sống.' },
  { title: 'Thực hành trong nhiều môi trường', text: 'Trẻ có thể luyện tập ở trung tâm và ứng dụng kỹ năng trong sinh hoạt tại nhà.' },
  { title: 'Phụ huynh cùng tham gia', text: 'Gia đình trao đổi với giáo viên về các mục tiêu và cách đồng hành với con.' },
];

export type TeamMember = { name: string; role: string; specialty: string; bio: string; portrait: string };
export const teamMembers: TeamMember[] = [];
export type Testimonial = { quote: string; attribution: string };
export const testimonials: Testimonial[] = [];

export const faq = [
  { question: 'Khi nào tôi nên trao đổi về việc đánh giá phát triển cho con?', answer: 'Nếu gia đình thường xuyên quan sát thấy con gặp khó khăn khi giao tiếp, tương tác hoặc thực hiện kỹ năng hằng ngày, hãy ghi lại vài tình huống cụ thể để trao đổi với người có chuyên môn.' },
  { question: 'Tôi đăng ký tư vấn bằng cách nào?', answer: 'Bạn có thể gọi hotline hoặc gửi email ở mục Liên hệ để trao đổi nhu cầu và hỏi về lịch tư vấn tại cơ sở phù hợp.' },
  { question: 'Trung tâm hỗ trợ những nhóm trẻ nào?', answer: 'Trung tâm hoạt động trong lĩnh vực can thiệp sớm và giáo dục đặc biệt, hỗ trợ trẻ chậm nói, trẻ tự kỷ và trẻ gặp khó khăn về giao tiếp, kỹ năng xã hội hoặc học tập.' },
  { question: 'Gia đình có thể đồng hành cùng con như thế nào?', answer: 'Phụ huynh có thể cùng giáo viên thống nhất mục tiêu, chia sẻ các quan sát tại nhà và thực hành những hoạt động đã được hướng dẫn trong sinh hoạt hằng ngày.' },
];
