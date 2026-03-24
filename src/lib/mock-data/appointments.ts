import { Appointment } from "../types"

export const todayAppointments: Appointment[] = [
  { id: "ta1", patientId: "1", patientName: "田中 健太", date: "2026-03-25", time: "09:00", department: "内科", doctor: "山田 誠", type: "followup", status: "scheduled" },
  { id: "ta2", patientId: "2", patientName: "佐藤 美咲", date: "2026-03-25", time: "09:30", department: "内科", doctor: "山田 誠", type: "followup", status: "completed" },
  { id: "ta3", patientId: "11", patientName: "渡辺 修", date: "2026-03-25", time: "10:00", department: "内科", doctor: "山田 誠", type: "followup", status: "scheduled" },
  { id: "ta4", patientId: "7", patientName: "小林 太郎", date: "2026-03-25", time: "10:30", department: "耳鼻咽喉科", doctor: "松本 恵", type: "followup", status: "completed" },
  { id: "ta5", patientId: "5", patientName: "伊藤 達也", date: "2026-03-25", time: "11:00", department: "整形外科", doctor: "中村 大介", type: "followup", status: "scheduled" },
  { id: "ta6", patientId: "6", patientName: "中村 幸子", date: "2026-03-25", time: "11:30", department: "整形外科", doctor: "中村 大介", type: "followup", status: "cancelled" },
  { id: "ta7", patientId: "14", patientName: "井上 さくら", date: "2026-03-25", time: "13:00", department: "小児科", doctor: "松本 恵", type: "followup", status: "scheduled" },
  { id: "ta8", patientId: "4", patientName: "山本 花子", date: "2026-03-25", time: "14:00", department: "婦人科", doctor: "渡辺 真理", type: "followup", status: "scheduled" },
  { id: "ta9", patientId: "17", patientName: "岡田 翔", date: "2026-03-25", time: "14:30", department: "心療内科", doctor: "木村 洋介", type: "followup", status: "scheduled" },
  { id: "ta10", patientId: "13", patientName: "三浦 大輔", date: "2026-03-25", time: "15:00", department: "内科", doctor: "山田 誠", type: "followup", status: "noshow" },
  { id: "ta11", patientId: "8", patientName: "加藤 陽子", date: "2026-03-25", time: "15:30", department: "内科", doctor: "山田 誠", type: "followup", status: "scheduled" },
  { id: "ta12", patientId: "12", patientName: "高橋 美穂", date: "2026-03-25", time: "16:00", department: "内科", doctor: "山田 誠", type: "checkup", status: "scheduled" },
  { id: "ta13", patientId: "19", patientName: "原田 恵美", date: "2026-03-25", time: "16:30", department: "神経内科", doctor: "木村 洋介", type: "followup", status: "scheduled" },
  { id: "ta14", patientId: "9", patientName: "吉田 次郎", date: "2026-03-25", time: "10:00", department: "神経内科", doctor: "木村 洋介", type: "followup", status: "completed" },
  { id: "ta15", patientId: "16", patientName: "藤田 裕子", date: "2026-03-25", time: "13:30", department: "リウマチ科", doctor: "中村 大介", type: "followup", status: "scheduled" },
  { id: "ta16", patientId: "18", patientName: "西田 和夫", date: "2026-03-25", time: "11:00", department: "泌尿器科", doctor: "高橋 健一", type: "checkup", status: "completed" },
]

export const weekAppointmentCounts = [
  { day: "月", count: 18, completed: 16 },
  { day: "火", count: 22, completed: 20 },
  { day: "水", count: 16, completed: 16 },
  { day: "木", count: 24, completed: 21 },
  { day: "金", count: 28, completed: 25 },
  { day: "土", count: 12, completed: 11 },
  { day: "日", count: 4, completed: 4 },
]

export const patientAgeDistribution = [
  { name: "0-19歳", value: 8, fill: "#60A5FA" },
  { name: "20-39歳", value: 15, fill: "#34D399" },
  { name: "40-59歳", value: 28, fill: "#FBBF24" },
  { name: "60-79歳", value: 35, fill: "#F97316" },
  { name: "80歳以上", value: 14, fill: "#EF4444" },
]
