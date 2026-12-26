+++
title = "Bài 3: Số đếm, Tuổi tác & Hỏi giá tiền"
description = "Đếm nhanh từ 0 đến 100, nói tuổi tác tự nhiên và hỏi giá 'Bao nhiêu tiền?' khi đi mua sắm."
weight = 3
date = 2026-12-27

[taxonomies]
cap_do = ["HSK 1"]
chu_de = ["Giao tiếp", "Mua sắm"]

[extra]
lesson_no = "Bài 03"
level = "HSK 1"
duration = "15 phút"
vocab_count = 8

flashcards = [
  { hanzi = "多少", pinyin = "duōshao", hanviet = "ĐA THIỂU", meaning = "Bao nhiêu (số lớn hơn 10)", example = "这个多少钱？" },
  { hanzi = "几", pinyin = "jǐ", hanviet = "KỶ", meaning = "Mấy (thường dưới 10)", example = "你今年几岁？" },
  { hanzi = "钱", pinyin = "qián", hanviet = "TIỀN", meaning = "Tiền", example = "多少钱？(Bao nhiêu tiền?)" },
  { hanzi = "块", pinyin = "kuài", hanviet = "KHỐI", meaning = "Tệ / đồng (văn nói)", example = "二十块。(20 tệ.)" },
  { hanzi = "岁", pinyin = "suì", hanviet = "TUẾ", meaning = "Tuổi", example = "我二十五岁。" },
  { hanzi = "百", pinyin = "bǎi", hanviet = "BÁCH", meaning = "Trăm", example = "一百块。(100 tệ.)" },
  { hanzi = "太贵了", pinyin = "tài guì le", hanviet = "THÁI QUÝ LIỄU", meaning = "Đắt quá rồi!", example = "这个太贵了！" },
  { hanzi = "便宜", pinyin = "piányi", hanviet = "TIỆN NGHI", meaning = "Rẻ", example = "可以便宜一点吗？" }
]

dialogue = [
  { role = "a", speaker = "Khách (客)", short = "客", zh = "请问，这个多少钱？", py = "Qǐngwèn, zhège duōshao qián?", vi = "Xin hỏi, cái này bao nhiêu tiền?" },
  { role = "b", speaker = "Chủ quán (店)", short = "店", zh = "五十块。", py = "Wǔshí kuài.", vi = "50 tệ." },
  { role = "a", speaker = "Khách (客)", short = "客", zh = "太贵了！可以便宜一点吗？", py = "Tài guì le! Kěyǐ piányi yìdiǎn ma?", vi = "Đắt quá! Có thể bớt một chút được không?" },
  { role = "b", speaker = "Chủ quán (店)", short = "店", zh = "好吧，四十五块。", py = "Hǎo ba, sìshíwǔ kuài.", vi = "Được rồi, 45 tệ nhé." }
]

vocab = [
  { zh = "零", py = "líng", hv = "LINH", vi = "Số 0" },
  { zh = "十", py = "shí", hv = "THẬP", vi = "Số 10" },
  { zh = "百", py = "bǎi", hv = "BÁCH", vi = "Một trăm" },
  { zh = "多少", py = "duōshao", hv = "ĐA THIỂU", vi = "Bao nhiêu" },
  { zh = "钱", py = "qián", hv = "TIỀN", vi = "Tiền" },
  { zh = "块", py = "kuài", hv = "KHỐI", vi = "Tệ (khẩu ngữ)" },
  { zh = "岁", py = "suì", hv = "TUẾ", vi = "Tuổi" },
  { zh = "便宜", py = "piányi", hv = "TIỆN NGHI", vi = "Rẻ (lưu ý đọc piányi)" }
]

hanzi_focus = [
  { char = "十", py = "shí", hv = "THẬP", vi = "Số 10", strokes = 2, tip = "Nét ngang trước, nét sổ thẳng sau." },
  { char = "百", py = "bǎi", hv = "BÁCH", vi = "Trăm", strokes = 6, tip = "Một nét ngang trên chữ Bạch (白)." },
  { char = "钱", py = "qián", hv = "TIỀN", vi = "Tiền", strokes = 10, tip = "Bộ Kim (钅) bên trái liên quan đến kim loại/tiền xu." },
  { char = "块", py = "kuài", hv = "KHỐI", vi = "Đồng, tệ", strokes = 7, tip = "Đơn vị tiền phổ biến nhất trong văn nói Trung Quốc." }
]

quiz = [
  { q = "Số 38 trong tiếng Trung viết và đọc là:", options = ["三八", "三十八 (sānshíbā)", "八十三", "十三八"], answer = 1, explain = "Ghép giống hệt tiếng Việt: 3 (三) + 10 (十) + 8 (八) = 三十八." },
  { q = "Khi muốn hỏi giá tiền một món đồ, câu nào đúng nhất?", options = ["你多大？", "这个几？", "这个多少钱？", "这个块吗？"], answer = 2, explain = "多少钱 (duōshao qián) là cụm cố định để hỏi giá tiền." },
  { q = "Hỏi tuổi người lớn lịch sự hơn thì dùng câu nào?", options = ["你几岁？", "你多大？", "你多少钱？", "你十岁？"], answer = 1, explain = "几岁 thường dùng hỏi trẻ em (dưới 10 tuổi); người trưởng thành dùng 你多大 (nǐ duō dà) hoặc 您多大年纪." }
]

accordion = [
  { title = "Phân biệt 二 (èr) và 两 (liǎng)", body = "Khi đếm số (1, 2, 3) hoặc đọc số điện thoại dùng 二. Khi đứng trước lượng từ/đơn vị tiền tệ (2 người, 2 tệ) dùng 两: 两个人 (liǎng gè rén), 两块 (liǎng kuài)." },
  { title = "Cấu trúc khen/chê cực hay: 太 + tính từ + 了!", body = "Ví dụ: 太好了！(Tốt quá!), 太贵了！(Đắt quá!), 太好吃了！(Ngon quá!)." }
]
+++

## Bảng số 0–10 cực dễ nhớ

| Số | Chữ Hán | Pinyin | Hán-Việt | Số | Chữ Hán | Pinyin | Hán-Việt |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| 0 | **零** | *líng* | LINH | 6 | **六** | *liù* | LỤC |
| 1 | **一** | *yī* | NHẤT | 7 | **七** | *qī* | THẤT |
| 2 | **二** | *èr* | NHỊ | 8 | **八** | *bā* | BÁT |
| 3 | **三** | *sān* | TAM | 9 | **九** | *jiǔ* | CỬU |
| 4 | **四** | *sì* | TỨ | 10 | **十** | *shí* | THẬP |
| 5 | **五** | *wǔ* | NGŨ | 100 | **一百** | *yìbǎi* | NHẤT BÁCH |

Cách ghép từ 11 đến 99 hoàn toàn **giống tiếng Việt**:
- `15` = `十五` (*shíwǔ*) — mười lăm
- `24` = `二十四` (*èrshísì*) — hai mươi tư
- `99` = `九十九` (*jiǔshíjiǔ*) — chín mươi chín
