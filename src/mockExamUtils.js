// Tiện ích dùng chung cho Mock Exam (tách riêng để file component chỉ export component)

export const LETTERS = ["A", "B", "C", "D"]
export const SECONDS_PER_QUESTION = 108 // 90 phút / 50 câu

export const shuffle = (arr) => {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

// Đề chuẩn kiểu "theo vị trí": mỗi vị trí câu 1..N bốc ngẫu nhiên 1 trong các đề chuẩn;
// câu của các đề phụ (không đủ N vị trí) được gắn vào vị trí cùng chương để bốc chung.
export const makePositionalStandard = (bank, standardExams, positions = 50) => {
  const byId = Object.fromEntries(bank.map((q) => [q.id, q]))
  const posChapter = {}
  for (let no = 1; no <= positions; no++) {
    const count = {}
    standardExams.forEach((e) => {
      const q = byId[`E${e}-Q${no}`]
      if (q) count[q.chapter] = (count[q.chapter] || 0) + 1
    })
    posChapter[no] = count
  }
  const extraByPos = {}
  bank
    .filter((q) => !standardExams.includes(q.exam))
    .forEach((q) => {
      let best = null
      for (let no = 1; no <= positions; no++) {
        const hits = posChapter[no][q.chapter] || 0
        if (!hits) continue
        const load = (extraByPos[no] || []).length
        if (!best || load < best.load || (load === best.load && hits > best.hits)) best = { no, load, hits }
      }
      if (best) (extraByPos[best.no] = extraByPos[best.no] || []).push(q.id)
    })
  return () => {
    const ids = []
    for (let no = 1; no <= positions; no++) {
      const pool = standardExams.map((e) => `E${e}-Q${no}`).filter((id) => byId[id]).concat(extraByPos[no] || [])
      ids.push(pool[Math.floor(Math.random() * pool.length)])
    }
    return shuffle(ids)
  }
}

// Đề chuẩn kiểu "theo hạn ngạch": mỗi nhóm (dòng ma trận đề) bốc đúng số câu quy định
export const makeQuotaStandard = (bank, quota) => () => {
  const ids = quota.flatMap(({ group, n }) =>
    shuffle(bank.filter((q) => q.group === group).map((q) => q.id)).slice(0, n)
  )
  return shuffle(ids)
}

// Câu dùng chung một dữ kiện / bảng / hình / đoạn code: khóa nhóm (null nếu câu đứng riêng)
export const sharedKey = (q) =>
  !q ? null : q.context ? `ctx:${q.context}` : q.image ? `img:${q.image}` : q.code ? `code:${q.code}` : null

// Xếp các câu cùng nhóm đứng liền nhau (tại vị trí câu đầu tiên của nhóm, theo thứ tự gốc trong ngân hàng),
// các câu đứng riêng giữ nguyên vị trí tương đối -> đọc dữ kiện một lần, làm liền mạch như đề giấy
export const groupShared = (ids, byId, orderOf) => {
  const groups = new Map()
  for (const id of ids) {
    const k = sharedKey(byId[id])
    if (k) groups.set(k, [...(groups.get(k) || []), id])
  }
  const done = new Set()
  const out = []
  for (const id of ids) {
    const k = sharedKey(byId[id])
    if (!k) out.push(id)
    else if (!done.has(k)) {
      done.add(k)
      out.push(...groups.get(k).sort((a, b) => orderOf[a] - orderOf[b]))
    }
  }
  return out
}
