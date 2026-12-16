import MockExam from "./MockExam"
import { makePositionalStandard, makeQuotaStandard } from "./mockExamUtils"
import exams from "./data/db-mock-261-exams"
import bank from "./data/db-mock-261-bank"

// Mock Exam môn Cơ sở dữ liệu (CO2013 · HK261), hai nguồn câu hỏi tách biệt:
//   A · 9 đề luyện thi (tiếng Anh, đúng ma trận đề HK261)
//   B · Ngân hàng câu hỏi (tiếng Việt, 7 chương)

const CHAPTERS = [
  { id: "1", name: "Khái niệm & Kiến trúc" },
  { id: "2", name: "ER / EER" },
  { id: "3", name: "Quan hệ, Ánh xạ & Đại số" },
  { id: "4", name: "SQL" },
  { id: "5", name: "Phụ thuộc hàm & Chuẩn hóa" },
  { id: "6", name: "Lưu trữ & Chỉ mục" },
  { id: "7", name: "Bảo mật" },
]

// Ma trận đề HK261 (50 câu) áp cho Ngân hàng: mỗi nhóm bốc đúng số câu quy định
const BANK_QUOTA = [
  { group: "C1", n: 5 }, // L.O.1.1 + L.O.1.3
  { group: "ER", n: 10 }, // khái niệm ER + ERD + EERD
  { group: "MAP", n: 5 }, // mô hình quan hệ & ánh xạ
  { group: "ALG", n: 3 }, // đại số quan hệ
  { group: "SQL", n: 15 }, // SQL + Advanced SQL
  { group: "NORM", n: 6 }, // phụ thuộc hàm, khóa, chuẩn hóa
  { group: "STO", n: 2 }, // lưu trữ & chỉ mục
  { group: "SEC", n: 4 }, // bảo mật
]

const CSDL_CONFIG = {
  attemptKey: "db-mock-261-attempt",
  historyKey: "db-mock-261-history",
  eyebrow: "Cơ sở dữ liệu · CO2013 · HK261",
  chapters: CHAPTERS,
  sources: [
    {
      id: "exams",
      short: "A",
      groupShared: true,
      title: "9 đề luyện thi",
      sub: `${exams.length} câu tiếng Anh · Đề 1–6 đúng ma trận đề HK261, Đề 7–9 bổ sung`,
      bank: exams,
      // Đề 1–6 có đủ 50 vị trí theo ma trận; câu của Đề 7–9 được gắn vào các vị trí cùng chương để bốc chung
      makeStandard: (b) => makePositionalStandard(b, [1, 2, 3, 4, 5, 6], 50),
      standardDesc: "Mỗi vị trí câu bốc ngẫu nhiên từ 6 đề chuẩn (kèm câu của Đề 7–9 cùng chương), đúng ma trận đề HK261.",
      allSub: "Toàn bộ 9 đề",
      heroSub: `Ngân hàng ${exams.length} câu gộp từ 9 đề luyện thi: Đề 1–6 đúng ma trận đề HK261, Đề 7–9 là bộ bổ sung phủ phần còn lại của Ngân hàng câu hỏi. Mỗi lần bấm là một đề mới: thứ tự câu và đáp án đều được xáo lại, nộp bài là có điểm ngay kèm lời giải và phân tích phương án nhiễu.`,
      stats: [
        [exams.length, "câu hỏi"],
        [7, "chương"],
        [9, "đề gốc"],
      ],
      originTag: (q) => `Đề ${String(q.exam).padStart(2, "0")} · Câu ${q.no}`,
    },
    {
      id: "bank",
      short: "B",
      groupShared: true,
      title: "Ngân hàng câu hỏi",
      sub: `${bank.length} câu tiếng Việt · 7 chương, tách riêng với 9 đề`,
      bank,
      makeStandard: (b) => makeQuotaStandard(b, BANK_QUOTA),
      standardDesc: "50 câu bốc theo ma trận đề HK261: Khái niệm 5 · ER/EER 10 · Ánh xạ 5 · Đại số 3 · SQL 15 · Chuẩn hóa 6 · Lưu trữ 2 · Bảo mật 4.",
      allSub: "Toàn bộ Ngân hàng",
      heroSub: `${bank.length} câu từ 7 file Ngân hàng câu hỏi (Chương 1–7), giữ nguyên nội dung và đáp án của Ngân hàng. Mỗi lần bấm là một đề mới: thứ tự câu và đáp án đều được xáo lại, nộp bài là có điểm ngay kèm lời giải.`,
      stats: [
        [bank.length, "câu hỏi"],
        [7, "chương"],
        [7, "file gốc"],
      ],
      originTag: (q) => `Ngân hàng Ch${q.bankCh} · Câu ${q.no}`,
    },
  ],
}

export default function MockExamCSDL({ onBack }) {
  return <MockExam onBack={onBack} config={CSDL_CONFIG} />
}
