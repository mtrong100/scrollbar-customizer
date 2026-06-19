# Scrollbar Customizer

> Customize your scrollbar appearance and generate CSS code instantly.

---

## 🇬🇧 English

### Overview
Scrollbar Customizer is a browser-based PWA tool that lets you visually design custom scrollbars and export production-ready CSS code. No backend, no dependencies — everything runs locally in your browser.

### Features
- **Live Preview** — See your scrollbar update in real time
- **Full Control** — Width, border radius, colors (track, thumb, hover, active), opacity, visibility
- **6 Built-in Presets** — Default, Minimal, Thick, Rounded, Flat, Neon
- **CSS Output** — Copy to clipboard or download as `.css`
- **Bilingual** — English / Vietnamese with runtime toggle
- **Themes** — Light, Dark, System (follows OS preference)
- **Persistent Settings** — All customizations saved to `localStorage`
- **PWA** — Install as a standalone app on any device
- **Responsive** — Works on mobile, tablet, iPad, laptop, and desktop
- **Material Design 3** — Built to Google's latest MD3 guidelines

### CSS Support
| Browser | Method |
|---------|--------|
| Chrome, Edge, Safari, Opera | `::-webkit-scrollbar` pseudo-elements |
| Firefox | `scrollbar-width` + `scrollbar-color` |

### Usage
1. Open `index.html` in any modern browser (or serve with a local HTTP server for PWA support)
2. Adjust the controls in the left panel
3. Watch the preview update live
4. Click **Copy** or **Download** to get your CSS
5. Add `.custom-scrollbar` class to any scrollable element in your project

### File Structure
```
scrollbar-customizer/
├── index.html        # Main app
├── style.css         # MD3 styles
├── app.js            # App logic & i18n
├── manifest.json     # PWA manifest
├── sw.js             # Service worker
├── favicon.ico       # Favicon (One UI 8 style)
├── icons/            # PWA icons (16–512px, One UI 8 squircle)
└── README.md         # This file
```

### Tech Stack
- Vanilla HTML / CSS / JavaScript (zero frameworks)
- Google Fonts: Inter, JetBrains Mono
- Material Symbols Rounded icons
- Material Design 3 color system & component specs

### Credits
- **Author:** trongsigmaprovip
- **AI Assistance:** Claude (Anthropic)

---

## 🇻🇳 Tiếng Việt

### Tổng Quan
Scrollbar Customizer là công cụ PWA chạy trên trình duyệt, giúp bạn thiết kế thanh cuộn tùy chỉnh một cách trực quan và xuất ra mã CSS sẵn sàng sử dụng. Không cần backend hay thư viện bên ngoài — mọi thứ chạy cục bộ trong trình duyệt.

### Tính Năng
- **Xem Trước Trực Tiếp** — Thanh cuộn cập nhật ngay khi bạn thay đổi
- **Kiểm Soát Toàn Diện** — Độ rộng, bo góc, màu sắc (track, thumb, hover, active), độ trong suốt, hiển thị
- **6 Cài Đặt Sẵn** — Mặc định, Tối Giản, Dày, Bo Tròn, Phẳng, Neon
- **Xuất CSS** — Sao chép vào clipboard hoặc tải về dưới dạng `.css`
- **Song Ngữ** — Tiếng Anh / Tiếng Việt với nút chuyển đổi
- **Chủ Đề** — Sáng, Tối, Theo Hệ Thống
- **Lưu Cài Đặt** — Tất cả tùy chỉnh được lưu vào `localStorage`
- **PWA** — Cài đặt như ứng dụng độc lập trên mọi thiết bị
- **Responsive** — Hoạt động tốt trên điện thoại, tablet, iPad, laptop, máy tính
- **Material Design 3** — Xây dựng theo tiêu chuẩn MD3 mới nhất của Google

### Hỗ Trợ CSS
| Trình Duyệt | Phương Pháp |
|-------------|-------------|
| Chrome, Edge, Safari, Opera | Pseudo-element `::-webkit-scrollbar` |
| Firefox | `scrollbar-width` + `scrollbar-color` |

### Hướng Dẫn Sử Dụng
1. Mở `index.html` trên trình duyệt hiện đại (hoặc chạy với HTTP server cục bộ để hỗ trợ PWA)
2. Điều chỉnh các tùy chọn trong bảng điều khiển bên trái
3. Xem xem trước cập nhật theo thời gian thực
4. Nhấn **Sao Chép** hoặc **Tải Về** để lấy mã CSS
5. Thêm class `.custom-scrollbar` vào bất kỳ phần tử có thể cuộn trong dự án của bạn

### Cấu Trúc File
```
scrollbar-customizer/
├── index.html        # Ứng dụng chính
├── style.css         # Giao diện MD3
├── app.js            # Logic & i18n
├── manifest.json     # PWA manifest
├── sw.js             # Service worker
├── favicon.ico       # Favicon (phong cách One UI 8)
├── icons/            # PWA icons (16–512px, hình squircle One UI 8)
└── README.md         # Tệp này
```

### Công Nghệ
- HTML / CSS / JavaScript thuần (không framework)
- Google Fonts: Inter, JetBrains Mono
- Material Symbols Rounded icons
- Hệ thống màu sắc và component Material Design 3

### Thông Tin
- **Tác giả:** trongsigmaprovip
- **Hỗ trợ AI:** Claude (Anthropic)

---

*Built with precision and care · 2024*
