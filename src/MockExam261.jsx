import MockExam from "./MockExam"
import { makePositionalStandard } from "./mockExamUtils"
import bank from "./data/os-mock-261"

// Mock Exam môn Hệ điều hành (CO2017 · HK261), dùng bộ máy chung trong MockExam.jsx

const CHAPTERS = [
  { id: "1", name: "Introduction" },
  { id: "2", name: "OS Structures" },
  { id: "3", name: "Process" },
  { id: "4", name: "Threads" },
  { id: "5", name: "CPU Scheduling" },
  { id: "6", name: "Synchronization Tools" },
  { id: "7", name: "Deadlocks" },
  { id: "8", name: "Main Memory" },
  { id: "9", name: "Virtual Memory" },
  { id: "10A", name: "File System Interface" },
  { id: "10B", name: "File System Impl. & Disk" },
]

const OS_CONFIG = {
  attemptKey: "os-mock-261-attempt",
  historyKey: "os-mock-261-history",
  eyebrow: "Hệ điều hành · CO2017 · HK261",
  chapters: CHAPTERS,
  sources: [
    {
      id: "os",
      short: "OS",
      title: "Đề thi thử Hệ điều hành",
      sub: `${bank.length} câu`,
      bank,
      // Đề 1–8 có đủ 50 vị trí; câu của Đề HK251 và Đề 252 được gắn vào các vị trí cùng chương để bốc chung
      makeStandard: (b) => makePositionalStandard(b, [1, 2, 3, 4, 5, 6, 7, 8], 50),
      standardDesc: "Mỗi vị trí câu bốc ngẫu nhiên 1 trong 10 đề (gồm cả Đề HK251 và Đề 252), đúng cấu trúc đề thật (đủ 11 chương).",
      heroSub: `Ngân hàng ${bank.length} câu gộp từ 8 đề thi thử, Đề HK251 và Đề 252 (những câu chưa có trong đề thi các năm trước). Mỗi lần bấm là một đề mới: thứ tự câu và đáp án đều được xáo lại, nộp bài là có điểm ngay kèm lời giải.`,
      stats: [
        [bank.length, "câu hỏi"],
        [11, "chương"],
        [10, "đề gốc"],
      ],
      originTag: (q) => `Đề ${String(q.exam).padStart(2, "0")} · Câu ${q.no}`,
    },
  ],
}

export default function MockExam261({ onBack }) {
  return <MockExam onBack={onBack} config={OS_CONFIG} />
}
