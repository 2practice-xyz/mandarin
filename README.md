# 你好 Hán Ngữ — Tự học tiếng phổ thông (Zola + 100% Google AMP)

Website tĩnh dành riêng cho người Việt tự học tiếng phổ thông (Chinese — Mandarin), xây dựng bằng **Zola**, ưu tiên hiển thị đẹp trên di động, tốc độ tải siêu tốc và **tuân thủ 100% chuẩn Google AMP**.

## Tính năng nổi bật

- **100% Google AMP**: Chỉ nạp AMP runtime và component thực sự dùng trên từng trang (`amp-sidebar`, `amp-bind`, `amp-accordion`), inline CSS `<style amp-custom>` siêu nhẹ (dưới 75 KB, không `!important`).
- **Tốc độ tải siêu tốc**: Không dùng framework JS nặng, không tải font CJK dung lượng lớn, icon dùng inline SVG, sẵn header cache dài hạn cho tài nguyên tĩnh.
- **Tối ưu di động (Mobile-first)**: Thanh điều hướng đáy thao tác một tay, menu trượt `amp-sidebar`, cỡ chữ Hán lớn rõ ràng, bảng cuộn ngang mượt.
- **Tương tác học tập ngay trong AMP**:
  - **Flashcard lật thẻ** (`amp-bind`) kèm chữ Hán, Pinyin, **Hán-Việt**, nghĩa và câu ví dụ.
  - **Hội thoại bật/tắt Pinyin & Nghĩa tiếng Việt** độc lập.
  - **Bảng từ vựng tự kiểm tra** (ẩn/hiện nghĩa).
  - **Ô luyện chữ điền tự cách (田字格)** dựng thuần CSS.
  - **Mini Quiz** chấm điểm & giải thích tức thì.
- **Sẵn sàng deploy miễn phí** lên **Netlify** và **Cloudflare Pages** (dùng chung `static/_headers` và `static/_redirects`).

## Cấu trúc thư mục

```text
├── config.toml              # Cấu hình Zola (base_url, taxonomies, feed, sitemap)
├── netlify.toml             # Cấu hình build cho Netlify
├── content/
│   ├── phat-am/             # 4 thanh điệu, biến điệu, bảng thanh mẫu & vận mẫu
│   ├── hsk-1/               # 5 bài học HSK 1 đầy đủ (flashcard, hội thoại, quiz)
│   ├── tu-vung/             # Từ vựng chủ đề kèm Hán-Việt
│   ├── hoi-thoai/           # Hội thoại thực tế hàng ngày
│   ├── ngu-phap/            # Ngữ pháp cốt lõi
│   └── gioi-thieu.md        # Phương pháp tự học 15 phút/ngày
├── templates/               # Template Tera chuẩn 100% AMP + CSS inline
├── static/                  # favicon.svg, manifest.webmanifest, _headers, _redirects
└── scripts/validate-amp.mjs # Script kiểm tra AMP trên toàn bộ file HTML trong public/
```

## Chạy cục bộ

```bash
# Chạy dev server (tự tải lại khi sửa nội dung)
zola serve

# Build bản tĩnh vào thư mục public/
zola build

# Kiểm tra tính hợp lệ của toàn bộ link nội bộ
zola check
```

## Kiểm tra 100% chuẩn Google AMP

```bash
npm install --no-save amphtml-validator
npm run validate:amp
```

> Lưu ý: Node.js **không** cần thiết để build website bằng Zola — `package.json` chỉ phục vụ bước kiểm tra chuẩn AMP khi phát triển.

## Triển khai miễn phí

Trước khi publish, mở [config.toml](config.toml) và đổi `base_url` thành tên miền thật của bạn để canonical URL, `sitemap.xml` và `robots.txt` chính xác.

### 1. Cloudflare Pages

1. Đẩy repository lên GitHub / GitLab.
2. Vào **Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git**.
3. Chọn repository và cấu hình:
   - **Build command:** `zola build`
   - **Build output directory:** `public`
   - **Environment variable:** `ZOLA_VERSION = 0.23.6` (hoặc phiên bản Zola Cloudflare hỗ trợ)
4. Nhấn **Save and Deploy**. File `static/_headers` và `static/_redirects` sẽ tự động được Cloudflare Pages áp dụng.

### 2. Netlify

1. Đẩy repository lên GitHub / GitLab.
2. Vào **Netlify → Add new site → Import an existing project**.
3. Netlify tự đọc [netlify.toml](netlify.toml) (`command = "zola build"`, `publish = "public"`, `ZOLA_VERSION = "0.23.6"`).
4. Nhấn **Deploy site**.

## Cách thêm bài học mới

Tạo file `.md` mới trong `content/hsk-1/`, `content/tu-vung/` hoặc `content/hoi-thoai/` với front matter mẫu:

```toml
+++
title = "Bài 6: Chủ đề mới"
description = "Mô tả ngắn gọn cho bài học."
weight = 6
date = 2026-12-27

[extra]
lesson_no = "Bài 06"
level = "HSK 1"
duration = "12 phút"
vocab_count = 2
flashcards = [
  { hanzi = "学校", pinyin = "xuéxiào", hanviet = "HỌC HIỆU", meaning = "Trường học", example = "我去学校。" }
]
vocab = [
  { zh = "学校", py = "xuéxiào", hv = "HỌC HIỆU", vi = "Trường học" }
]
+++
```
