import { AttendanceRecord } from "../types"

function generateMonthAttendance(staffId: string, month: number, year: number): AttendanceRecord[] {
  const records: AttendanceRecord[] = []
  const daysInMonth = new Date(year, month, 0).getDate()

  for (let day = 1; day <= daysInMonth; day++) {
    const date = new Date(year, month - 1, day)
    const dayOfWeek = date.getDay()

    // Skip weekends
    if (dayOfWeek === 0 || dayOfWeek === 6) continue

    // Skip future dates
    if (date > new Date()) continue

    const dateStr = `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`

    // Random leave days (about 5% chance)
    const rand = Math.random()
    if (rand < 0.03) {
      records.push({
        staffId, date: dateStr, clockIn: "", clockOut: "",
        type: "leave", leaveType: "paid",
      })
    } else if (rand < 0.05) {
      records.push({
        staffId, date: dateStr, clockIn: "", clockOut: "",
        type: "absent", leaveType: "sick",
      })
    } else {
      const clockInHour = 8 + Math.floor(Math.random() * 2)
      const clockInMin = Math.floor(Math.random() * 30)
      const clockOutHour = 17 + Math.floor(Math.random() * 3)
      const clockOutMin = Math.floor(Math.random() * 60)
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
