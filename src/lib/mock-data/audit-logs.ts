import { AuditLog } from "../types"

export const auditLogs: AuditLog[] = [
  {
    id: "log1", timestamp: "2026-03-25T09:15:00", userId: "s1", userName: "山田 誠",
    action: "患者情報を更新", targetType: "patient", targetId: "1", targetName: "田中 健太",
    details: "血圧値を記録: 135/82mmHg",
  },
  {
    id: "log2", timestamp: "2026-03-25T09:32:00", userId: "s5", userName: "林 由美",
    action: "予約ステータスを変更", targetType: "appointment", targetId: "ta2", targetName: "佐藤 美咲",
    details: "ステータス: 予定 → 完了",
  },
  {
    id: "log3", timestamp: "2026-03-25T09:45:00", userId: "s10", userName: "田辺 美紀",
    action: "新規予約を登録", targetType: "appointment", targetId: "ta17", targetName: "渡辺 修",
    details: "2026-04-10 10:00 内科 山田医師",
  },
  {
    id: "log4", timestamp: "2026-03-25T10:05:00", userId: "s4", userName: "木村 洋介",
    action: "診療記録を追加", targetType: "patient", targetId: "9", targetName: "吉田 次郎",
    details: "MMSE検査結果を記録: 18/30",
  },
  {
    id: "log5", timestamp: "2026-03-25T10:20:00", userId: "s12", userName: "佐々木 健",
    action: "シフトを変更", targetType: "shift", targetId: "shift-15", targetName: "清水 優太",
    details: "3/27 午前 → 午後に変更（本人希望）",
  },
  {
    id: "log6", timestamp: "2026-03-24T16:42:00", userId: "s2", userName: "高橋 健一",
    action: "入院手続きを実施", targetType: "patient", targetId: "3", targetName: "鈴木 一郎",
    details: "ICU入室、心不全急性増悪、BNP 890",
  },
  {
    id: "log7", timestamp: "2026-03-24T15:30:00", userId: "s3", userName: "中村 大介",
    action: "処方箋を発行", targetType: "patient", targetId: "5", targetName: "伊藤 達也",
    details: "ロキソプロフェン60mg 14日分",
  },
  {
    id: "log8", timestamp: "2026-03-24T14:15:00", userId: "s7", userName: "松本 恵",
    action: "患者情報を更新", targetType: "patient", targetId: "14", targetName: "井上 さくら",
    details: "体重・身長を更新: 20kg / 115cm",
  },
  {
    id: "log9", timestamp: "2026-03-24T11:00:00", userId: "s11", userName: "小川 理沙",
    action: "予約をキャンセル", targetType: "appointment", targetId: "ta6", targetName: "中村 幸子",
    details: "患者都合によるキャンセル、4月に再予約済み",
  },
  {
    id: "log10", timestamp: "2026-03-24T09:30:00", userId: "s12", userName: "佐々木 健",
    action: "スタッフ情報を更新", targetType: "staff", targetId: "s8", targetName: "清水 優太",
    details: "ステータス変更: 出勤中 → 休暇中（有給休暇）",
  },
  {
    id: "log11", timestamp: "2026-03-23T17:00:00", userId: "s1", userName: "山田 誠",
    action: "診療記録を追加", targetType: "patient", targetId: "8", targetName: "加藤 陽子",
    details: "甲状腺エコー結果を記録",
  },
  {
    id: "log12", timestamp: "2026-03-23T16:15:00", userId: "s6", userName: "斎藤 あゆみ",
    action: "バイタルサインを記録", targetType: "patient", targetId: "3", targetName: "鈴木 一郎",
    details: "SpO2: 94%, BP: 148/92, HR: 88",
  },
  {
    id: "log13", timestamp: "2026-03-23T14:30:00", userId: "s9", userName: "渡辺 真理",
    action: "予約ステータスを変更", targetType: "appointment", targetId: "ta18", targetName: "山本 花子",
    details: "ステータス: 予定 → 完了",
  },
  {
    id: "log14", timestamp: "2026-03-23T10:45:00", userId: "s10", userName: "田辺 美紀",
    action: "新規患者を登録", targetType: "patient", targetId: "21", targetName: "上田 慎太郎",
    details: "紹介状あり、内科初診予約",
  },
  {
    id: "log15", timestamp: "2026-03-22T15:20:00", userId: "s12", userName: "佐々木 健",
    action: "権限を変更", targetType: "staff", targetId: "s7", targetName: "松本 恵",
    details: "小児科チーフナース権限を付与",
  },
]
