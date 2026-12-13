# DESIGN.md — Design System & Style Guide (`imnahn.io.vn`)

> Tài liệu đặc tả đầy đủ phong cách thiết kế, bảng màu, kiểu chữ, bố cục và component của **imnahn.io.vn**.  
> Bạn có thể copy trực tiếp file này sang dự án web khác (hoặc đính kèm làm ngữ cảnh cho AI coding agent) để đảm bảo **đồng bộ giao diện 100%** giữa các trang web trỏ qua lại với nhau.

---

## 1. Tech Stack, Ngôn ngữ & Công nghệ

Để trang web thứ 2 đồng bộ cả kiến trúc lẫn trải nghiệm build/deploy với `imnahn.io.vn`:

| Lớp | Công nghệ | Phiên bản / Cấu hình |
| :--- | :--- | :--- |
| **Framework** | **Astro** | `^5.7.10` (`output: 'static'`, `trailingSlash: 'always'`) |
| **Ngôn ngữ** | **TypeScript** (`strict`), **HTML5**, **CSS3** | `typescript ^5.8.3`, `@astrojs/check ^0.9.4`, path alias `@/* -> src/*` |
| **Styling** | **Tailwind CSS v4** (qua Vite plugin) | `tailwindcss ^4.1.4`, `@tailwindcss/vite ^4.1.4` |
| **SEO & Sitemap** | **@astrojs/sitemap** + JSON-LD Schema.org | `@astrojs/sitemap ^3.3.0`, tự sinh `sitemap-index.xml` cho `https://imnahn.io.vn` |
| **Runtime & Deploy** | **Node.js 22** (`.nvmrc`) + **Cloudflare Pages** | Build command: `npm run build` (`astro check && astro build`), Output: `dist` |
| **Kiểm tra chất lượng UI** | **Impeccable** (`pbakaus/impeccable`) | `npx impeccable detect` — mục tiêu **0 anti-patterns, 0 advisory notes** |

### Cấu trúc thư mục chuẩn
```text
├── public/                 # Tài sản tĩnh (img/, robots.txt, verification files)
├── src/
│   ├── components/         # Navbar.astro, Footer.astro
│   ├── layouts/            # BaseLayout.astro
│   ├── lib/                # config.ts, supabase.ts, markdown.ts, security.ts, lightbox.ts, toast.ts
│   ├── pages/              # Các route tĩnh (index.astro, blog/, blogs/, gallery/, 404.astro)
│   └── styles/             # global.css (Tailwind v4 + CSS tokens)
├── astro.config.mjs
├── tsconfig.json
└── .nvmrc                  # 22
```

---

## 2. Tinh thần Thiết kế (Visual Direction)

- **Phong cách:** **Warm Editorial Personal Site** — tối giản, trầm tĩnh, mộc mạc, lấy nội dung chữ và hình ảnh làm trung tâm (cảm hứng từ sách in, phòng tối nhiếp ảnh và gỗ guitar).
- **2 chế độ giao diện:**
  - `dark` (**Warm Charcoal**, mặc định) — than ấm `#141311`, không phải xanh-đen lạnh.
  - `light` (**Warm Paper**) — giấy kem `#f8f5ef`, dịu mắt khi đọc lâu.
- **Màu nhấn duy nhất:** **Terracotta / Burnt Amber** (`#e08344` ở dark, `#b45309` ở light) — dùng có tiết chế cho nút chính, liên kết active, thanh tiến độ và điểm nhấn thương hiệu (`Nhân.`).
- **Tiêu chuẩn chất lượng:** Đạt chuẩn **0 anti-patterns** với `npx impeccable detect` và **WCAG AA** (độ tương phản chữ >= `4.5:1` trên mọi nền và trạng thái hover).

---

## 3. Hệ thống Màu sắc (Color Tokens)

Dán trực tiếp vào file CSS gốc (`global.css`) của trang web thứ 2:

```css
:root,
[data-theme="dark"] {
  --bg-base: #141311;          /* Nền trang chính (Warm Charcoal) */
  --bg-surface: #1c1a17;       /* Bề mặt panel, form, nút secondary */
  --bg-subtle: #25221e;        /* Nền chip, blockquote, hover surface */
  --bg-input: #181613;         /* Nền ô nhập liệu */
  --border-hairline: #2f2b26;  /* Đường kẻ chia section & viền mặc định */
  --border-strong: #4a443c;    /* Viền khi hover hoặc nhấn mạnh */
  --text-primary: #f3efe8;     /* Chữ chính (Warm Ivory, >14:1) */
  --text-secondary: #c2bab0;   /* Đoạn văn phụ (~8.1:1) */
  --text-muted: #9c9489;       /* Metadata, ngày tháng, nhãn phụ (>5.2:1) */
  --accent: #e08344;           /* Màu nhấn Terracotta */
  --accent-hover: #ec9a62;     /* Màu nhấn khi hover */
  --accent-soft: rgba(224, 131, 68, 0.14);
  --accent-ink: #141311;       /* Chữ nằm trên nền --accent */
  --danger: #f87171;
  --danger-ink: #141311;
  --success: #4ade80;
  --warning: #fbbf24;
  --shadow-subtle: 0 2px 10px rgba(0, 0, 0, 0.28);
}

[data-theme="light"] {
  --bg-base: #f8f5ef;          /* Nền trang chính (Warm Paper) */
  --bg-surface: #ffffff;       /* Bề mặt panel, nút secondary */
  --bg-subtle: #efeae0;        /* Nền chip, blockquote, hover surface */
  --bg-input: #fcfaf6;         /* Nền ô nhập liệu */
  --border-hairline: #e2dbd0;  /* Đường kẻ chia section & viền mặc định */
  --border-strong: #c8bfb0;    /* Viền khi hover */
  --text-primary: #1c1917;     /* Chữ chính (Rich Ink) */
  --text-secondary: #4c4741;   /* Đoạn văn phụ (>7:1) */
  --text-muted: #665f56;       /* Metadata, ngày tháng (>5.3:1) */
  --accent: #b45309;           /* Burnt Amber (>5:1 trên nền sáng) */
  --accent-hover: #92400e;
  --accent-soft: rgba(180, 83, 9, 0.1);
  --accent-ink: #ffffff;
  --danger: #dc2626;
  --danger-ink: #ffffff;
  --success: #15803d;
  --warning: #b45309;
  --shadow-subtle: 0 2px 10px rgba(28, 25, 23, 0.05);
}
```

---

## 4. Hệ thống Kiểu chữ (Typography)

### Google Fonts Import (Hỗ trợ đầy đủ dấu tiếng Việt)
```html
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link
  href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:ital,wght@0,400;0,500;0,600;0,700;1,400&family=JetBrains+Mono:wght@400;500&family=Lora:ital,wght@0,500;0,600;0,700;1,400&display=swap"
  rel="stylesheet"
/>
```

### Phân vai Font
| Vai trò | Font Family | Khi nào dùng |
| :--- | :--- | :--- |
| **Display / Headings** | `'Lora', Georgia, 'Times New Roman', serif` | Logo (`Nhân.`), `h1`, `h2`, tiêu đề bài viết, tiêu đề section (`letter-spacing: -0.015em`). |
| **Body / UI** | `'Be Vietnam Pro', system-ui, -apple-system, sans-serif` | Văn bản chính, nút bấm, menu điều hướng, form (`line-height: 1.7`). |
| **Meta / Code** | `'JetBrains Mono', ui-monospace, monospace` | Ngày tháng, nhãn phụ (`text-xs`), tags/chips, code inline & code blocks. |

### Thang kích thước chữ (Type Scale)
- **Hero H1:** `text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.12]`
- **Page H1 (subpages):** `text-3xl sm:text-4xl font-bold`
- **Section H2:** `text-2xl sm:text-3xl font-bold` (hoặc `text-xl font-bold` cho cột phụ)
- **Body:** `1rem` (`16px`) đến `1.125rem` (`18px`), riêng bài đọc dài `.prose-editorial` là `1.0625rem` (`17px`), `line-height: 1.85`.
- **Metadata / Small UI:** tối thiểu `12px` (`text-xs`). **Tuyệt đối không dùng chữ dưới `11px`** cho bất kỳ text chức năng nào.

---

## 5. Bố cục & Nhịp Khoảng cách (Layout & Spacing)

- **Chiều rộng khung chứa:**
  - **Full-width pages** (Navbar, Footer, Home, Blog List, Gallery, App pages): `w-full max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14`
  - **Reading pages** (Chi tiết bài viết, trang nội dung dài): `w-full max-w-4xl mx-auto px-6 sm:px-10 lg:px-14`
- **Khoảng cách dọc giữa các section:** `space-y-16 sm:space-y-20` và ngăn cách rõ bằng đường kẻ mảnh `pt-12 border-t border-[var(--border-hairline)]` thay vì bọc mọi thứ vào hộp card.
- **Bo góc (Border Radius):**
  - Input / Button / Surface nhỏ: `8px` (`rounded-lg`)
  - Panel lớn / Khung ảnh chính: `10px`–`12px` (`rounded-xl`)
  - Chip / Tag: `6px` (`rounded-md`)
  - **Không dùng bo góc tròn `rounded-full` cho nút bấm hoặc badge tiêu đề** (chỉ dùng cho thanh progress bar).

---

## 6. Header (Navbar) & Footer Đồng bộ

### Navbar (`h-16`, `sticky top-0 z-40`)
- Nền đặc `bg-[var(--bg-base)]` + đường kẻ dưới `border-b border-[var(--border-hairline)]` (không dùng blur trong suốt quá mức).
- **Bên trái:** Wordmark `Nhân.` (`font-editorial font-bold text-lg`, dấu chấm `.` tô màu `var(--accent)`).
- **Bên phải:**
  - Các liên kết text gọn `text-sm` (`gap-5 sm:gap-7`), mục đang active tô màu `text-[var(--accent)] font-semibold`, mục thường `text-[var(--text-secondary)] hover:text-[var(--text-primary)]`.
  - Vạch ngăn dọc mảnh `h-4 w-px bg-[var(--border-hairline)]`.
  - Nút chuyển theme `Dark` / `Light` (`px-3 py-1.5 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] font-mono-meta text-xs`).
- **Gợi ý đồng bộ khi trỏ giữa 2 trang web:**
  - Trên trang web thứ 2, giữ đúng Navbar này và trỏ Wordmark `Nhân.` hoặc link `Home / Blog / Photos` về `https://imnahn.io.vn/` (hoặc đặt tên trang con cạnh `Nhân.` dạng `Nhân. / Subsite`).

### Footer
- Đường kẻ trên `mt-20 border-t border-[var(--border-hairline)]`.
- 1 hàng duy nhất (`py-8`), chữ `text-xs font-mono-meta text-[var(--text-muted)]`: bên trái `© YYYY Thành Nhân · imnahn.io.vn`, bên phải các link nhanh (`Blog`, `Photos`, `GitHub`, `Email`).

---

## 7. Component Primitives (Tailwind v4 `@layer components`)

> **Lưu ý kỹ thuật (Tailwind v4):** Luôn đặt các class component tùy chỉnh bên trong `@layer components { ... }` để các utility của Tailwind (như `hidden`, `px-*`, `py-*`) luôn có độ ưu tiên cao hơn khi cần ghi đè.

| Class | Mục đích & Đặc điểm |
| :--- | :--- |
| `.surface-panel` | Khung nền `var(--bg-surface)`, viền `1px solid var(--border-hairline)`, `border-radius: 10px`, `box-shadow: var(--shadow-subtle)`. Luôn có padding tối thiểu `p-4` hoặc `p-5` (`16px–20px`). |
| `.btn-primary` | Nút hành động chính: nền `var(--accent)`, chữ `var(--accent-ink)`, bo góc `8px`, `font-weight: 600`. |
| `.btn-secondary` | Nút hành động phụ: nền `var(--bg-surface)`, viền `var(--border-hairline)`, hover đổi nền `var(--bg-subtle)` & viền `var(--border-strong)`. |
| `.btn-danger` | Nút xóa/thoát: viền `var(--danger)`, chữ `var(--danger)`, hover đổi nền `var(--danger)` & chữ `var(--danger-ink)`. |
| `.tag-chip` | Nhãn nhỏ `font-mono-meta text-xs`, nền `var(--bg-subtle)`, viền `var(--border-hairline)`, bo góc `6px`. |
| `.field-input` | Input/Textarea/Select đồng nhất: nền `var(--bg-input)`, viền `var(--border-hairline)`, focus đổi viền `var(--accent)`. |
| `.prose-editorial` | Kiểu trình bày bài viết Markdown: `Lora` cho headings, `blockquote` dùng viền đầy đủ + nền `var(--bg-subtle)` (không dùng side-tab `border-left`), code block nền tối ấm `#161513`. |

---

## 8. Script Chống Nháy Theme (Anti-FOUC)

Đặt inline trong `<head>` của trang web thứ 2 để đồng bộ trạng thái `dark` / `light` trước khi trình duyệt render:

```html
<script>
  (function () {
    try {
      var t = localStorage.getItem('theme');
      document.documentElement.setAttribute('data-theme', t === 'light' ? 'light' : 'dark');
    } catch (e) {}
  })();
</script>
```

---

## 9. Quy tắc Chống AI Slop (Bắt buộc tuân thủ khi xây trang thứ 2)

Để 2 trang web trông đồng nhất và tinh tế, **KHÔNG sử dụng**:
1. **Không dùng bảng màu AI mặc định:** Tuyệt đối không dùng neon cyan (`#00f0ff`), tím/violet (`#a855f7`), gradient chữ, hoặc gradient trên nút/progress bar.
2. **Không dùng nền trang trí thừa:** Không kẻ ô lưới CSS (`linear-gradient` 2 chiều), không canvas hạt/sao bay, không vệt chuột (mouse trail).
3. **Không dùng đổ bóng phát sáng màu trên nền tối (`dark-glow`)** — chỉ dùng shadow trung tính nhẹ `rgba(0,0,0,0.28)`.
4. **Không dùng `border-left` dày (`side-tab`)** trên blockquote, alert hay toast — luôn dùng viền đầy đủ `1px solid` kết hợp màu nền nhẹ.
5. **Không dùng chấm tròn nhấp nháy (`animate-pulse`)** hay pill badge trang trí phía trên `<h1>`.
6. **Không lồng card trong card (`card-in-card`):** Dùng đường kẻ mảnh `divide-y divide-[var(--border-hairline)]` và khoảng trắng để phân tách nội dung.
7. **Chuyển động tiết chế:** Chỉ dùng `transition` mượt `150ms–300ms ease`, không dùng bounce/elastic animation, và luôn tôn trọng `@media (prefers-reduced-motion: reduce)`.
8. **Không ép `image-rendering: pixelated`** lên ảnh chụp thật; mọi ảnh từ Google Drive phải gắn `referrerpolicy="no-referrer"`.

---

## 10. Thông tin Cá nhân & Liên kết Chung

- **Domain chính:** `https://imnahn.io.vn`
- **Tên hiển thị / Brand:** `Nhân.` (`Thành Nhân`)
- **Ngôn ngữ giao diện mặc định:** English (`lang="en"`, hỗ trợ tiếng Việt đầy đủ cho nội dung bài viết)
- **Email:** `thanhnhan.contact.work@gmail.com`
- **Social links:**
  - GitHub: `https://github.com/imnotnahn`
  - LinkedIn: `https://www.linkedin.com/in/imnotnhan/`
  - Instagram: `https://www.instagram.com/nowim.nhan/`
  - Facebook: `https://www.facebook.com/Thanh.Nhan.428204`
  - Discord: `https://discordapp.com/users/917357763292700732`
- **Favicon:** `/img/favicon/favicon.ico`, `favicon-32x32.png`, `favicon-16x16.png`
