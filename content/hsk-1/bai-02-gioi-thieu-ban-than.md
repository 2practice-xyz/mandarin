+++
title = "Bài 2: Giới thiệu bản thân & Quốc tịch"
description = "Tự tin giới thiệu tên, quốc tịch (người Việt Nam), nghề nghiệp với động từ 是 (shì) và câu hỏi 吗 (ma)."
weight = 2
date = 2026-12-27

[taxonomies]
cap_do = ["HSK 1"]
chu_de = ["Giao tiếp"]

[extra]
lesson_no = "Bài 02"
level = "HSK 1"
duration = "14 phút"
vocab_count = 8

flashcards = [
  { hanzi = "我", pinyin = "wǒ", hanviet = "NGÃ", meaning = "Tôi, mình", example = "我是越南人。" },
  { hanzi = "叫", pinyin = "jiào", hanviet = "KHIẾU", meaning = "Tên là, gọi là", example = "我叫安。(Tôi tên là An.)" },
  { hanzi = "什么", pinyin = "shénme", hanviet = "THẬP MA", meaning = "Cái gì", example = "你叫什么名字？" },
  { hanzi = "是", pinyin = "shì", hanviet = "THỊ", meaning = "Là (động từ nối)", example = "我是学生。" },
  { hanzi = "越南", pinyin = "Yuènán", hanviet = "VIỆT NAM", meaning = "Việt Nam", example = "我来自越南。" },
  { hanzi = "中国", pinyin = "Zhōngguó", hanviet = "TRUNG QUỐC", meaning = "Trung Quốc", example = "他是中国人。" },
  { hanzi = "学生", pinyin = "xuésheng", hanviet = "HỌC SINH", meaning = "Học sinh, sinh viên", example = "你是学生吗？" },
  { hanzi = "老师", pinyin = "lǎoshī", hanviet = "LÃO SƯ", meaning = "Giáo viên", example = "她是我的老师。" }
]

dialogue = [
  { role = "a", speaker = "Lâm (林)", short = "林", zh = "你好！你叫什么名字？", py = "Nǐ hǎo! Nǐ jiào shénme míngzi?", vi = "Chào bạn! Bạn tên là gì?" },
  { role = "b", speaker = "An (安)", short = "安", zh = "我叫安。你呢？", py = "Wǒ jiào Ān. Nǐ ne?", vi = "Mình tên là An. Còn bạn?" },
  { role = "a", speaker = "Lâm (林)", short = "林", zh = "我叫林。你是越南人吗？", py = "Wǒ jiào Lín. Nǐ shì Yuènánrén ma?", vi = "Mình tên Lâm. Bạn là người Việt Nam à?" },
  { role = "b", speaker = "An (安)", short = "安", zh = "是，我是越南人。我是学生。", py = "Shì, wǒ shì Yuènánrén. Wǒ shì xuésheng.", vi = "Đúng rồi, mình là người Việt Nam. Mình là sinh viên." },
  { role = "a", speaker = "Lâm (林)", short = "林", zh = "很高兴认识你！", py = "Hěn gāoxìng rènshi nǐ!", vi = "Rất vui được làm quen với bạn!" }
]

vocab = [
  { zh = "我", py = "wǒ", hv = "NGÃ", vi = "Tôi" },
  { zh = "叫", py = "jiào", hv = "KHIẾU", vi = "Gọi là, tên là" },
  { zh = "名字", py = "míngzi", hv = "DANH TỰ", vi = "Tên" },
  { zh = "是", py = "shì", hv = "THỊ", vi = "Là" },
  { zh = "不是", py = "bú shì", hv = "BẤT THỊ", vi = "Không phải" },
  { zh = "人", py = "rén", hv = "NHÂN", vi = "Người" },
  { zh = "越南", py = "Yuènán", hv = "VIỆT NAM", vi = "Việt Nam" },
  { zh = "高兴", py = "gāoxìng", hv = "CAO HỨNG", vi = "Vui mừng" }
]

hanzi_focus = [
  { char = "我", py = "wǒ", hv = "NGÃ", vi = "Tôi", strokes = 7, tip = "Chữ cơ bản xuất hiện ở mọi cuộc hội thoại." },
  { char = "是", py = "shì", hv = "THỊ", vi = "Là", strokes = 9, tip = "Trên là bộ Nhật (日), dưới chỉ sự ngay thẳng." },
  { char = "人", py = "rén", hv = "NHÂN", vi = "Người", strokes = 2, tip = "Hai nét phẩy — mác tựa vào nhau như hình người bước đi." },
  { char = "国", py = "guó", hv = "QUỐC", vi = "Đất nước", strokes = 8, tip = "Bên ngoài là khung biên giới (囗), bên trong là viên ngọc (玉)." }
]

quiz = [
  { q = "Muốn hỏi 'Bạn là người Trung Quốc phải không?', ta nói:", options = ["你是中国人吗？", "你是中国人呢？", "你叫中国人吗？", "你是哪国人吗？"], answer = 0, explain = "Thêm 吗 (ma) vào cuối câu trần thuật để tạo câu hỏi Có/Không." },
  { q = "Dịch câu: '我不是老师，我是学生。'", options = ["Tôi là giáo viên, không phải sinh viên.", "Tôi không phải giáo viên, tôi là sinh viên.", "Tôi tên là học sinh.", "Bạn là giáo viên phải không?"], answer = 1, explain = "不是 (bú shì) = không phải. Vế sau: 我是学生 = tôi là học sinh/sinh viên." },
  { q = "Hỏi ngược lại 'Còn bạn?' ngắn gọn bằng cách nào?", options = ["你吗？", "你什么？", "你呢？", "你叫？"], answer = 2, explain = "呢 (ne) dùng để hỏi lại cùng nội dung vừa nhắc ở câu trước." }
]

accordion = [
  { title = "Lưu ý tránh dùng thừa từ 是 với tính từ", body = "Không nói 我是很高兴. Câu đúng là 我很高兴 (wǒ hěn gāoxìng) — trong tiếng Trung, 很 đóng vai trò nối chủ ngữ với tính từ." },
  { title = "Cách gọi tên nước khác", body = "Chỉ cần ghép tên nước + 人 (rén): 越南人 (người Việt Nam), 中国人 (người Trung Quốc), 美国人 (người Mỹ), 日本人 (người Nhật)." }
]
+++

## Mẫu câu tự giới thiệu 3 dòng

1. **Chào & tên:** `你好！我叫 [Tên của bạn]。`
2. **Quốc tịch:** `我是越南人。` *(Wǒ shì Yuènánrén.)*
3. **Kết câu thân thiện:** `很高兴认识你！` *(Hěn gāoxìng rènshi nǐ!)*
