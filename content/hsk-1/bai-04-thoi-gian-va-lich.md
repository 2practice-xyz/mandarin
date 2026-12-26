+++
title = "Bài 4: Thời gian, Ngày tháng & Thứ trong tuần"
description = "Hỏi 'Mấy giờ rồi?', nói ngày tháng năm chuẩn trật tự tiếng Trung (lớn trước — nhỏ sau) và lịch hẹn trong tuần."
weight = 4
date = 2026-12-27

[taxonomies]
cap_do = ["HSK 1"]
chu_de = ["Thời gian"]

[extra]
lesson_no = "Bài 04"
level = "HSK 1"
duration = "14 phút"
vocab_count = 8

flashcards = [
  { hanzi = "今天", pinyin = "jīntiān", hanviet = "KIM THIÊN", meaning = "Hôm nay", example = "今天星期几？" },
  { hanzi = "明天", pinyin = "míngtiān", hanviet = "MINH THIÊN", meaning = "Ngày mai", example = "明天见！(Mai gặp nhé!)" },
  { hanzi = "昨天", pinyin = "zuótiān", hanviet = "TẠC THIÊN", meaning = "Hôm qua", example = "昨天是星期日。" },
  { hanzi = "现在", pinyin = "xiànzài", hanviet = "HIỆN TẠI", meaning = "Bây giờ", example = "现在几点了？" },
  { hanzi = "点", pinyin = "diǎn", hanviet = "ĐIỂM", meaning = "Giờ", example = "现在八点半。" },
  { hanzi = "分", pinyin = "fēn", hanviet = "PHÂN", meaning = "Phút", example = "九点二十分。" },
  { hanzi = "星期", pinyin = "xīngqī", hanviet = "TINH KỲ", meaning = "Thứ / tuần", example = "今天星期一。" },
  { hanzi = "半", pinyin = "bàn", hanviet = "BÁN", meaning = "Rưỡi / một nửa", example = "七点半。(7 giờ rưỡi.)" }
]

dialogue = [
  { role = "a", speaker = "Hùng (雄)", short = "雄", zh = "请问，现在几点？", py = "Qǐngwèn, xiànzài jǐ diǎn?", vi = "Xin hỏi, bây giờ là mấy giờ rồi?" },
  { role = "b", speaker = "Lan (兰)", short = "兰", zh = "现在八点半。", py = "Xiànzài bā diǎn bàn.", vi = "Bây giờ là 8 giờ rưỡi." },
  { role = "a", speaker = "Hùng (雄)", short = "雄", zh = "今天星期几？", py = "Jīntiān xīngqī jǐ?", vi = "Hôm nay là thứ mấy?" },
  { role = "b", speaker = "Lan (兰)", short = "兰", zh = "今天星期五，明天是周末！", py = "Jīntiān xīngqīwǔ, míngtiān shì zhōumò!", vi = "Hôm nay thứ Sáu, ngày mai là cuối tuần rồi!" }
]

vocab = [
  { zh = "年", py = "nián", hv = "NIÊN", vi = "Năm" },
  { zh = "月", py = "yuè", hv = "NGUYỆT", vi = "Tháng" },
  { zh = "日 / 号", py = "rì / hào", hv = "NHẬT / HIỆU", vi = "Ngày (号 dùng khi nói)" },
  { zh = "星期", py = "xīngqī", hv = "TINH KỲ", vi = "Thứ, tuần" },
  { zh = "今天", py = "jīntiān", hv = "KIM THIÊN", vi = "Hôm nay" },
  { zh = "明天", py = "míngtiān", hv = "MINH THIÊN", vi = "Ngày mai" },
  { zh = "现在", py = "xiànzài", hv = "HIỆN TẠI", vi = "Bây giờ" },
  { zh = "点 / 分", py = "diǎn / fēn", hv = "ĐIỂM / PHÂN", vi = "Giờ / phút" }
]

hanzi_focus = [
  { char = "今", py = "jīn", hv = "KIM", vi = "Nay", strokes = 4, tip = "Xuất hiện trong 今天 (hôm nay), 今年 (năm nay)." },
  { char = "明", py = "míng", hv = "MINH", vi = "Sáng, mai", strokes = 8, tip = "Bộ Nhật (日 — mặt trời) + Nguyệt (月 — mặt trăng) = sáng." },
  { char = "点", py = "diǎn", hv = "ĐIỂM", vi = "Giờ, chấm", strokes = 9, tip = "Có 4 chấm hỏa (灬) ở dưới." },
  { char = "月", py = "yuè", hv = "NGUYỆT", vi = "Tháng, trăng", strokes = 4, tip = "Tượng hình vầng trăng khuyết có hai vạch ngang." }
]

quiz = [
  { q = "Trong tiếng Trung, thứ Tư viết là:", options = ["星期四 (xīngqīsì)", "星期三 (xīngqīsān)", "星期五 (xīngqīwǔ)", "星期二 (xīngqī'èr)"], answer = 1, explain = "Khác tiếng Việt! 星期一 = thứ Hai, 星期二 = thứ Ba, 星期三 = thứ Tư, ..., 星期日/天 = Chủ nhật." },
  { q = "Trật tự viết ngày tháng năm chuẩn trong tiếng Trung là:", options = ["Ngày → Tháng → Năm", "Tháng → Ngày → Năm", "Năm → Tháng → Ngày", "Thứ → Năm → Tháng"], answer = 2, explain = "Tiếng Trung luôn đi từ đơn vị LỚN đến NHỎ: 年 → 月 → 号/日 → 点 → 分." },
  { q = "'9 giờ 30 phút' nói ngắn gọn là:", options = ["九点半", "半九点", "九分半", "点九半"], answer = 0, explain = "九点半 (jiǔ diǎn bàn) — giờ đứng trước, 半 (rưỡi) đứng ngay sau." }
]
+++

## Trật tự vàng khi nói thời gian

> **Năm (`年`) → Tháng (`月`) → Ngày (`号/日`) → Buổi → Giờ (`点`) → Phút (`分`)**

Ví dụ: `2026年12月27日 晚上八点半` — *8 giờ rưỡi tối ngày 27 tháng 12 năm 2026*.

## Lưu ý lệch 1 số giữa thứ tiếng Việt và tiếng Trung!
- `星期一` = **Thứ Hai** (chứ không phải Thứ Một)
- `星期二` = **Thứ Ba**
- `星期三` = **Thứ Tư**
- `星期六` = **Thứ Bảy**
- `星期天 / 星期日` = **Chủ Nhật**
