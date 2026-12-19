import MockExam from "./MockExam"
import { makePositionalStandard } from "./mockExamUtils"
import mkt from "./data/mkt-mock-261"

// Mock Exam môn Nguyên lý Marketing (IM1019), dùng bộ máy chung trong MockExam.jsx.
// Hai lựa chọn Tiếng Việt / Tiếng Anh là CÙNG 340 câu (cùng đáp án), chỉ khác ngôn ngữ hiển thị.

const CHAPTERS = [
  { id: "1", names: { vi: "Tổng quan về marketing", en: "Marketing Overview" } },
  { id: "2", names: { vi: "Môi trường & thông tin marketing", en: "Environment & Marketing Information" } },
  { id: "3", names: { vi: "Hành vi người tiêu dùng", en: "Consumer Behavior" } },
  { id: "4", names: { vi: "Phân khúc – Mục tiêu – Định vị", en: "Segmentation, Targeting & Positioning" } },
  { id: "5", names: { vi: "Sản phẩm", en: "Product" } },
  { id: "6", names: { vi: "Giá", en: "Pricing" } },
  { id: "7", names: { vi: "Phân phối", en: "Place (Distribution)" } },
  { id: "8", names: { vi: "Truyền thông marketing tích hợp", en: "Integrated Marketing Communications" } },
]

// Tách bản song ngữ thành hai ngân hàng; id có tiền tố ngôn ngữ để không trùng giữa hai nguồn
const toBank = (lang) =>
  mkt.map((q) => ({
    id: `${lang.toUpperCase()}-${q.id}`,
    exam: q.exam,
    no: q.no,
    chapter: q.chapter,
    answer: q.answer,
    question: q[lang].question,
    options: q[lang].options,
    explanation: q[lang].explanation,
  }))

// Đề 1–5 có đủ 60 vị trí; 40 câu của Đề 6 được gắn vào các vị trí cùng chương để bốc chung
const makeStd = (prefix) => (b) => {
  const stripped = b.map((q) => ({ ...q, id: q.id.slice(prefix.length) }))
  const build = makePositionalStandard(stripped, [1, 2, 3, 4, 5], 60)
  return () => build().map((id) => prefix + id)
}

const common = (lang) => ({
  bank: toBank(lang),
  stdSize: 60,
  secondsPerQuestion: 70, // 70 phút / 60 câu như đề gốc
  makeStandard: makeStd(`${lang.toUpperCase()}-`),
  stats: [
    [mkt.length, "câu hỏi"],
    [8, "chương"],
    [6, "đề gốc"],
  ],
  originTag: (q) => `Đề ${String(q.exam).padStart(2, "0")} · Câu ${q.no}`,
})

const MKT_CONFIG = {
  attemptKey: "mkt-mock-261-attempt",
  historyKey: "mkt-mock-261-history",
  eyebrow: "Nguyên lý Marketing · IM1019",
  sourceHeading: "Chọn ngôn ngữ đề",
  chapters: CHAPTERS,
  sources: [
    {
      id: "vi",
      short: "VI",
      title: "Tiếng Việt",
      sub: `${mkt.length} câu · bản dịch tiếng Việt của 6 đề, giữ nguyên đáp án`,
      ...common("vi"),
      standardDesc: "Mỗi vị trí câu bốc ngẫu nhiên từ 6 đề (Đề 6 gắn vào vị trí cùng chương), đúng cấu trúc đề gốc, đủ 8 chương.",
      allSub: "Toàn bộ 6 đề",
      heroSub: `Ngân hàng ${mkt.length} câu gộp từ 6 đề thi thử, bản tiếng Việt. Mỗi lần bấm là một đề mới: thứ tự câu và đáp án đều được xáo lại, nộp bài là có điểm ngay kèm lời giải.`,
    },
    {
      id: "en",
      short: "EN",
      title: "Tiếng Anh",
      sub: `${mkt.length} câu · nguyên bản tiếng Anh như file PDF`,
      ...common("en"),
      standardDesc: "Mỗi vị trí câu bốc ngẫu nhiên từ 6 đề (Đề 6 gắn vào vị trí cùng chương), đúng cấu trúc đề gốc, đủ 8 chương.",
      allSub: "Toàn bộ 6 đề",
      heroSub: `Ngân hàng ${mkt.length} câu gộp từ 6 đề thi thử, nguyên bản tiếng Anh giống file PDF. Mỗi lần bấm là một đề mới: thứ tự câu và đáp án đều được xáo lại, nộp bài là có điểm ngay kèm lời giải.`,
    },
  ],
}

export default function MockExamMKT({ onBack }) {
  return <MockExam onBack={onBack} config={MKT_CONFIG} />
}
