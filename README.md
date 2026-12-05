# Trung tâm Giáo dục Trí Nguyên

Website tiếng Việt cho phụ huynh tìm hiểu về can thiệp sớm, giáo dục đặc biệt và các chương trình hỗ trợ của trung tâm. Phụ huynh có thể gọi điện, gửi email hoặc mở bản đồ khu vực An Lộc ngay từ trang.

## Chạy local

Yêu cầu Node.js 20.9 trở lên và npm. Tại thư mục dự án, chạy:

```powershell
npm ci
npm run dev
```

Mở [localhost:3000](http://localhost:3000). Trang dùng nội dung, phông chữ và ảnh trong dự án hoặc trong các gói đã khóa phiên bản. Biến môi trường là tùy chọn.

## Kiểm tra và triển khai

```powershell
npm run lint
npm run typecheck
npm run build
npm start
```

Đưa mã nguồn và `package-lock.json` lên GitHub, sau đó chọn môi trường hosting hỗ trợ Next.js và dùng lệnh build `npm run build`. Khi có tên miền, đặt `SITE_URL=https://ten-mien-cua-trung-tam` trong môi trường hosting trước khi build để bổ sung canonical, ảnh Open Graph, sitemap và URL tổ chức. `.env.example` có biến mẫu để cấu hình local. `robots.txt` trỏ tới sitemap khi tên miền được cấu hình.

### GitHub Pages

Workflow `.github/workflows/pages.yml` triển khai bản tĩnh trên GitHub Pages khi thay đổi được đẩy lên nhánh `main`. Workflow lấy URL và đường dẫn của site từ cấu hình Pages để tạo liên kết, ảnh, sitemap và metadata đúng địa chỉ.

## Công nghệ và cấu trúc

- Next.js App Router, React, TypeScript, Tailwind CSS 4 và ESLint.
- Server Components dựng các section và nội dung. Mobile menu và reveal theo vùng nhìn là Client Components. FAQ dùng `details` và `summary` để hỗ trợ bàn phím.
- `src/app/` kết hợp các section, khai báo metadata, sitemap, robots và CSS toàn cục.
- `src/components/{layout,sections,ui,animations}/` chứa các khối bố cục, thành phần dùng chung, icon SVG và hiệu ứng Motion.
- `src/config/site.ts` tập trung thương hiệu, hotline, email, khu vực, địa chỉ mạng xã hội và giờ hoạt động.
- `src/data/content.ts` chứa chương trình, quy trình, FAQ, hồ sơ đội ngũ và chia sẻ phụ huynh.
- `public/images/` và `public/logo/` chứa ảnh đã nén, logo trích từ tài liệu gốc và favicon. Next.js Image phục vụ kích thước phù hợp với màn hình.

## Hệ thống thiết kế

Phong cách Organic & Soft Minimalism dùng nền kem, sage, xanh rừng, be cát và hồng đào. Bảng màu, khoảng cách, bán kính và easing nằm trong CSS variables ở `src/app/globals.css`. Nunito dùng cho tiêu đề. Be Vietnam Pro dùng cho nội dung, điều hướng và CTA. Hai phông tự lưu trữ và hỗ trợ dấu tiếng Việt. Lưới bất đối xứng, đường nét thực vật và bo góc thay đổi theo section. Bố cục bắt đầu từ mobile. CSS và Motion hỗ trợ `prefers-reduced-motion`.

## Nguồn nội dung và hình ảnh

- Nội dung trung tâm, sáu chương trình, quy trình IEP và kênh liên hệ được biên tập từ tài liệu “Thông tin trung tâm”. Tư liệu lễ 20/11, Trung thu và năm học mới được dùng trong phần đội ngũ và các bài hoạt động.
### Hoạt động

- Trang `/hoat-dong` liệt kê bài viết. Mỗi bài có địa chỉ riêng tại `/hoat-dong/[slug]`. Trang chủ giới thiệu hai bài.
- Thêm và cập nhật bài trong `src/data/activities.ts`. Giá trị `slug` phải duy nhất. Chỉ khai báo `date` khi có ngày chính xác. Sitemap tự thêm URL bài khi cấu hình `SITE_URL`.
- Tóm tắt các bài Năm học mới, 20/11 và Trung thu dựa trên file TXT cùng tên trong các thư mục sự kiện. Bài Trao học bổng dựa trên ảnh lễ khai giảng do thư mục này chỉ có ảnh.
- Ảnh bài viết lấy từ các file bắt đầu bằng `922611002` (20/11), `808221798` (năm học mới), `795709980` (trao học bổng) và `819866966` (Trung thu).

### Ảnh chung

- Nguồn ảnh trong `public/images/`. `giao-vien.jpg` lấy từ ảnh lễ 20/11 bắt đầu bằng `912542927`. `doi-ngu.jpg` lấy từ ảnh tập thể `659685048`.
- `hero-doi-ngu.jpg` lấy từ ảnh đội ngũ tại buổi họp mặt 20/11, tên gốc bắt đầu bằng `920722471`. Ảnh được nén từ bản gốc trong thư mục tài nguyên.

## Cần bổ sung trước khi công bố

- Địa chỉ đường phố chính thức và vị trí bản đồ từng cơ sở. Tài liệu chữ nêu khu vực Phường An Lộc, Đồng Nai. Một ảnh biển hiệu dùng địa chỉ và đơn vị hành chính cũ nên bản hiện tại dùng liên kết tìm khu vực.
- Giờ hoạt động, URL Zalo chính thức, lịch và phạm vi hỗ trợ theo từng cơ sở.
- Tên, vai trò, chuyên môn, tiểu sử ngắn và ảnh được phép dùng của từng thành viên.
- Quyền công bố ảnh nhận diện trẻ và chia sẻ có sự đồng ý của phụ huynh. Mục chia sẻ tự hiển thị khi có dữ liệu.
- Tên miền công khai cho canonical, Open Graph và sitemap.

## Giai đoạn tiếp theo

Trang chi tiết từng chương trình và cơ sở, thư viện kiến thức, CMS, quản trị, xử lý tư vấn và lịch hẹn qua backend. Các nghiệp vụ hồ sơ trẻ, lịch học, theo dõi tiến trình và thanh toán nằm ngoài phạm vi landing page.
