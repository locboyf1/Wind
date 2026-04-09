# Nền tảng số WIND (WIND Platform)

Chào mừng bạn đến với dự án **WIND Platform**! 

File tài liệu này được tạo ra nhằm mục đích giúp **bạn** (người phát triển) và **các tác nhân AI (AI Agents)** có thể dễ dàng nắm bắt được cấu trúc, tính năng và cách vận hành của dự án này. 

---

## 1. Tổng quan dự án (Project Overview)
WIND là một nền tảng web hiện đại được phát triển dựa trên kiến trúc tích hợp giữa:
- **Backend:** PHP 8.3 & Laravel 13, tổ chức code theo cấu trúc Module (Modular Architecture) để dễ quản lý.
- **Frontend:** React 19 kết hợp với TailwindCSS v4 và Vite để biên dịch, đi kèm thư viện React Router cho chuyển hướng trang nhanh chóng (SPA - Single Page Application).
- **Tích hợp Trí tuệ nhân tạo (AI):** Nền tảng có sử dụng "Windy AI" với mô hình Retrieval-Augmented Generation (RAG) sử dụng Gemini Flash (tích hợp PGVector trên PostgreSQL) để lưu trữ và gợi ý ngữ cảnh.

---

## 2. Cấu trúc thư mục (Directory Structure)

Dự án được phân chia một cách khoa học để giữ cho code gọn gàng:

### 🌟 Backend (Xử lý dữ liệu)
Được đặt chủ yếu trong thư mục `app/`. Thay vì nhồi nhét tất cả vào Controller/Model mặc định, dự án này dùng cơ chế **Module**:

- **`app/Modules/`**: Nơi chứa các tính năng lõi của hệ thống. 
  - `AI/`: Tính năng AI & RAG, quản lý Windy AI.
  - `CRM/`: Quản lý khách hàng / đối tác.
  - `Course/`: Tính năng Quản lý khóa học, bài học.
  - `Expert/`: Quản lý chuyên gia.
  - `Group/`: Quản lý cộng đồng / hội nhóm.
  - `News/`: Quản lý tin tức (ví dụ: quản lý link URL dạng `/news/:id/:slug`).
  - `User/`: Quản trị thông tin người dùng / tài khoản.
  
*(Gợi ý: Khi cần sửa API của tính năng nào, hệ thống/AI chỉ cần truy cập thẳng vào `app/Modules/<Tên_Module>/Routes/api.php` hoặc Controller tương ứng).*

### 🎨 Frontend (Giao diện hiển thị)
Nằm toàn bộ trong thư mục `resources/js/`:
- **`resources/js/components/`**: Các thành phần (component) tái sử dụng linh hoạt. Ví dụ: `Navbar` (thanh điều hướng), `Footer` (chân trang)...
- **`resources/js/admin/`**: Giao diện riêng dành cho Hệ quản trị (Admin Dashboard), ví dụ quản lý User tại `AdminUsers.jsx`.

---

## 3. Các điểm nổi bật (Key Features)

1. **Routing thông minh:** Url trang chi tiết được dùng dạng ID kết hợp với slug (`/resource/:id/:slug`) nhằm tăng tính chính xác khi truy vấn dữ liệu nhưng vẫn đảm bảo SEO (Tối ưu hóa công cụ tìm kiếm).
2. **Windy AI & Tính năng RAG:** Tích hợp trực tiếp trợ lý AI. Nó có thể đọc các bài báo, khóa học từ database của bạn bằng hệ thống Queue (hàng đợi) và trả lời câu hỏi dựa trên kiến thức đó.
3. **Thiết kế giao diện hiện đại (Modern UI):** Giao diện thân thiện, sử dụng ảnh SVG giúp logo hiển thị sắc nét, đẹp mắt trên màn hình của mọi thiết bị.

---

## 4. Hướng dẫn cài đặt & chạy dự án (Setup & Run)

*(Nếu bạn là một sinh viên mới mở dự án ra xem, đây là trình tự để máy tính có thể chạy được dự án)*

**Bước 1: Cài đặt các thư viện dùng cho dự án**
Mở màn hình gõ lệnh (Terminal) tại thư mục gốc của dự án (`d:\Project\Wind`) và chạy tự động 2 lệnh sau:
```bash
composer install    # Tải các gói thư viện của PHP/Laravel
npm install         # Tải các gói công cụ Javascript/React
```

**Bước 2: Cấu hình môi trường**
- Copy file có tên `.env.example` và đổi tên bản lưu đó thành `.env`. File này là nơi chứa các cài đặt mật khẩu database, API key...
- Sau đó, sinh khóa bảo mật an toàn cho Laravel (App Key) bằng lệnh:
```bash
php artisan key:generate
```

**Bước 3: Cài đặt Cơ sở dữ liệu và Chạy ứng dụng**
- Chạy lệnh này để cài toàn bộ cấu trúc bảng (table) vào cơ sở dữ liệu:
```bash
php artisan migrate
```
- Cuối cùng, khởi động cả máy chủ tải trang (Backend) lẫn giao diện React (Frontend) cùng lúc nhờ lệnh:
```bash
npm run dev
```
*(Ngay sau đó, bạn có thể truy cập vào website thông qua đường link hiện ra ở terminal - thường là `http://localhost:8000`)*

---

## Tín hiệu dành cho AI Agents (For AI Agents)

Phần này là lời nhắc nhanh cho các đồng nghiệp AI của tôi khi làm việc với project này trong tương lai:
- **Công nghệ Frontend:** Sử dụng React + TailwindCSS v4 + Vite.
- **Kiến trúc Backend:** Laravel 13, cấu trúc Module (Toàn bộ logic nghiệp vụ nằm trong `app/Modules`). Tuyệt đối tránh tạo Controller/Route ở thư mục mặc định của Laravel.
- **Routing:** API router nằm trong thư mục Modules (ví dụ `app/Modules/User/Routes/api.php`). React UI router nằm trong Frontend dùng `react-router-dom`.
- **Note quan trọng từ User Project Owner:** User đang là sinh viên học hỏi trải nghiệm. Khi có lỗi, hãy giúp bạn ấy bằng cách "Chỉ ra điểm sai", "Giải thích vì sao sai dễ hiểu bằng tiếng Việt và kèm ví dụ trực quan". TUYỆT ĐỐI không tự ý nhảy vào viết lại nguyên cả đoạn code khiến người học bị tụt cơ hội thực hành sửa lỗi!
