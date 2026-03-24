import { Shift } from "../types"

const shiftPatterns: { staffId: string; staffName: string; department: string }[] = [
  { staffId: "s1", staffName: "山田 誠", department: "内科" },
  { staffId: "s2", staffName: "高橋 健一", department: "循環器科" },
  { staffId: "s3", staffName: "中村 大介", department: "整形外科" },
  { staffId: "s4", staffName: "木村 洋介", department: "神経内科" },
  { staffId: "s5", staffName: "林 由美", department: "内科" },
  { staffId: "s6", staffName: "斎藤 あゆみ", department: "循環器科" },
  { staffId: "s7", staffName: "松本 恵", department: "小児科" },
  { staffId: "s8", staffName: "清水 優太", department: "整形外科" },
  { staffId: "s9", staffName: "渡辺 真理", department: "婦人科" },
  { staffId: "s10", staffName: "田辺 美紀", department: "受付" },
  { staffId: "s11", staffName: "小川 理沙", department: "受付" },
]

const shiftTypes = ["morning", "afternoon", "night", "oncall"] as const
const shiftTimes: Record<string, { start: string; end: string }> = {
  morning: { start: "08:00", end: "13:00" },
  afternoon: { start: "13:00", end: "18:00" },
  night: { start: "18:00", end: "08:00" },
  oncall: { start: "18:00", end: "08:00" },
}

export function generateWeekShifts(weekStartDate: Date): Shift[] {
  const shifts: Shift[] = []
  let id = 1

  for (let dayOffset = 0; dayOffset < 7; dayOffset++) {
    const date = new Date(weekStartDate)
    date.setDate(date.getDate() + dayOffset)
    const dateStr = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`
    const dayOfWeek = date.getDay()

    for (const pattern of shiftPatterns) {
      // Weekend: only nurses and doctors on rotation
      if ((dayOfWeek === 0 || dayOfWeek === 6) && !["s1", "s2", "s5", "s6"].includes(pattern.staffId)) continue

      // Assign shift type based on staff + day pattern
      const shiftIndex = (parseInt(pattern.staffId.replace("s", "")) + dayOffset) % 3
      const shiftType = dayOfWeek === 0 || dayOfWeek === 6 ? "morning" : shiftTypes[shiftIndex]
      const times = shiftTimes[shiftType]

      shifts.push({
        id: `shift-${id++}`,
        staffId: pattern.staffId,
        staffName: pattern.staffName,
        date: dateStr,
        startTime: times.start,
        endTime: times.end,
        department: pattern.department,
        shiftType,
      })
    }
  }

  return shifts
}

// Default: current week
export function getCurrentWeekStart(): Date {
  const today = new Date()
  const day = today.getDay()
  const diff = today.getDate() - day + (day === 0 ? -6 : 1)
  return new Date(today.setDate(diff))
}
