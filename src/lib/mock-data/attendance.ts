import { AttendanceRecord } from "../types"

// Seeded pseudo-random for deterministic attendance data
function seededRandom(seed: number): () => number {
  let s = seed
  return () => {
    s = (s * 16807 + 0) % 2147483647
    return s / 2147483647
  }
}

function generateMonthAttendance(staffId: string, month: number, year: number): AttendanceRecord[] {
  const records: AttendanceRecord[] = []
  const daysInMonth = new Date(year, month, 0).getDate()
  const seed = parseInt(staffId.replace("s", "")) * 1000 + year * 100 + month
  const rand = seededRandom(seed)

  for (let day = 1; day <= daysInMonth; day++) {
    const date = new Date(year, month - 1, day)
    const dayOfWeek = date.getDay()

    // Skip weekends
    if (dayOfWeek === 0 || dayOfWeek === 6) continue

    // Skip future dates
    if (date > new Date()) continue

    const dateStr = `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`

    // Deterministic leave days (about 5% chance)
    const r = rand()
    if (r < 0.03) {
      records.push({
        staffId, date: dateStr, clockIn: "", clockOut: "",
        type: "leave", leaveType: "paid",
      })
    } else if (r < 0.05) {
      records.push({
        staffId, date: dateStr, clockIn: "", clockOut: "",
        type: "absent", leaveType: "sick",
      })
    } else {
      const clockInHour = 8 + Math.floor(rand() * 2)
      const clockInMin = Math.floor(rand() * 30)
      const clockOutHour = 17 + Math.floor(rand() * 3)
      const clockOutMin = Math.floor(rand() * 60)
      records.push({
        staffId, date: dateStr,
        clockIn: `${String(clockInHour).padStart(2, "0")}:${String(clockInMin).padStart(2, "0")}`,
        clockOut: `${String(clockOutHour).padStart(2, "0")}:${String(clockOutMin).padStart(2, "0")}`,
        type: "work",
      })
    }
  }
  return records
}

// Generate attendance for March 2026 for all staff
export const attendanceRecords: AttendanceRecord[] = [
  "s1", "s2", "s3", "s4", "s5", "s6", "s7", "s8", "s9", "s10", "s11", "s12",
].flatMap((id) => generateMonthAttendance(id, 3, 2026))
