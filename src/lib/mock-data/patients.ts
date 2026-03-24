import { Patient } from "../types"

export const patients: Patient[] = [
  {
    id: "1", patientNumber: "P-2024-0001", name: "田中 健太", nameKana: "タナカ ケンタ",
    gender: "male", birthDate: "1961-03-15", age: 65, bloodType: "A",
    phone: "090-1234-5678", address: "福岡市博多区住吉3-1-5", insuranceNumber: "01234567890",
    primaryDiagnosis: "高血圧症", allergies: ["ペニシリン"], lastVisit: "2026-03-22", status: "active",
    medicalHistory: [
      { id: "mh1", date: "2026-03-22", department: "内科", doctor: "山田 誠", chiefComplaint: "血圧の経過観察", diagnosis: "高血圧症", treatment: "アムロジピン5mg 処方継続", notes: "血圧安定 135/82" },
      { id: "mh2", date: "2026-02-15", department: "内科", doctor: "山田 誠", chiefComplaint: "動悸", diagnosis: "高血圧症・軽度不整脈", treatment: "心電図検査実施、経過観察", notes: "次回3月に再検査" },
      { id: "mh3", date: "2025-12-10", department: "内科", doctor: "山田 誠", chiefComplaint: "定期検診", diagnosis: "高血圧症・糖尿病予備群", treatment: "食事指導、HbA1c測定", notes: "HbA1c 5.9%" },
    ],
    appointments: [
      { id: "a1", patientId: "1", patientName: "田中 健太", date: "2026-03-25", time: "09:00", department: "内科", doctor: "山田 誠", type: "followup", status: "scheduled" },
      { id: "a2", patientId: "1", patientName: "田中 健太", date: "2026-04-22", time: "10:30", department: "内科", doctor: "山田 誠", type: "followup", status: "scheduled" },
    ],
  },
  {
    id: "2", patientNumber: "P-2024-0015", name: "佐藤 美咲", nameKana: "サトウ ミサキ",
    gender: "female", birthDate: "1984-07-22", age: 41, bloodType: "O",
    phone: "090-2345-6789", address: "福岡市中央区天神2-5-10", insuranceNumber: "02345678901",
    primaryDiagnosis: "気管支喘息", allergies: ["アスピリン", "エビ"], lastVisit: "2026-03-20", status: "active",
    medicalHistory: [
      { id: "mh4", date: "2026-03-20", department: "内科", doctor: "山田 誠", chiefComplaint: "咳・喘鳴", diagnosis: "気管支喘息（中等度）", treatment: "吸入ステロイド変更、ネブライザー", notes: "発作頻度増加のためステップアップ" },
      { id: "mh5", date: "2026-01-18", department: "内科", doctor: "山田 誠", chiefComplaint: "定期検診", diagnosis: "気管支喘息", treatment: "吸入薬処方継続", notes: "呼吸機能検査問題なし" },
    ],
    appointments: [
      { id: "a3", patientId: "2", patientName: "佐藤 美咲", date: "2026-03-25", time: "10:00", department: "内科", doctor: "山田 誠", type: "followup", status: "scheduled" },
    ],
  },
  {
    id: "3", patientNumber: "P-2023-0142", name: "鈴木 一郎", nameKana: "スズキ イチロウ",
    gender: "male", birthDate: "1948-11-03", age: 77, bloodType: "B",
    phone: "090-3456-7890", address: "福岡市東区箱崎1-8-3", insuranceNumber: "03456789012",
    primaryDiagnosis: "心不全", allergies: [], lastVisit: "2026-03-24", status: "hospitalized",
    medicalHistory: [
      { id: "mh6", date: "2026-03-24", department: "循環器科", doctor: "高橋 健一", chiefComplaint: "呼吸困難・浮腫", diagnosis: "慢性心不全急性増悪", treatment: "入院加療・利尿剤点滴", notes: "ICU管理中、BNP 890" },
      { id: "mh7", date: "2026-03-10", department: "循環器科", doctor: "高橋 健一", chiefComplaint: "息切れ増悪", diagnosis: "慢性心不全", treatment: "利尿剤増量", notes: "体重2kg増加" },
      { id: "mh8", date: "2026-01-05", department: "循環器科", doctor: "高橋 健一", chiefComplaint: "定期検診", diagnosis: "慢性心不全", treatment: "内服薬調整", notes: "エコー EF35%" },
    ],
    appointments: [],
  },
  {
    id: "4", patientNumber: "P-2024-0078", name: "山本 花子", nameKana: "ヤマモト ハナコ",
    gender: "female", birthDate: "1991-04-12", age: 34, bloodType: "AB",
    phone: "090-4567-8901", address: "福岡市南区大橋4-2-7", insuranceNumber: "04567890123",
    primaryDiagnosis: "更年期障害", allergies: ["花粉"], lastVisit: "2026-03-18", status: "active",
    medicalHistory: [
      { id: "mh9", date: "2026-03-18", department: "婦人科", doctor: "渡辺 真理", chiefComplaint: "ほてり・不眠", diagnosis: "更年期障害", treatment: "ホルモン補充療法開始", notes: "FSH上昇確認" },
    ],
    appointments: [
      { id: "a4", patientId: "4", patientName: "山本 花子", date: "2026-03-26", time: "14:00", department: "婦人科", doctor: "渡辺 真理", type: "followup", status: "scheduled" },
    ],
  },
  {
    id: "5", patientNumber: "P-2023-0205", name: "伊藤 達也", nameKana: "イトウ タツヤ",
    gender: "male", birthDate: "1971-08-30", age: 54, bloodType: "O",
    phone: "090-5678-9012", address: "福岡市早良区西新5-3-1", insuranceNumber: "05678901234",
    primaryDiagnosis: "腰椎椎間板ヘルニア", allergies: [], lastVisit: "2026-03-15", status: "active",
    medicalHistory: [
      { id: "mh10", date: "2026-03-15", department: "整形外科", doctor: "中村 大介", chiefComplaint: "腰痛・左下肢しびれ", diagnosis: "腰椎椎間板ヘルニア L4/5", treatment: "ブロック注射、リハビリ指示", notes: "MRI再検査予定" },
      { id: "mh11", date: "2026-02-01", department: "整形外科", doctor: "中村 大介", chiefComplaint: "腰痛増悪", diagnosis: "腰椎椎間板ヘルニア", treatment: "消炎鎮痛剤処方、物理療法", notes: "SLRテスト陽性" },
    ],
    appointments: [
      { id: "a5", patientId: "5", patientName: "伊藤 達也", date: "2026-03-28", time: "11:00", department: "整形外科", doctor: "中村 大介", type: "followup", status: "scheduled" },
    ],
  },
  {
    id: "6", patientNumber: "P-2024-0190", name: "中村 幸子", nameKana: "ナカムラ サチコ",
    gender: "female", birthDate: "1959-01-20", age: 67, bloodType: "A",
    phone: "090-6789-0123", address: "福岡市城南区七隈2-6-8", insuranceNumber: "06789012345",
    primaryDiagnosis: "変形性膝関節症", allergies: ["ロキソニン"], lastVisit: "2026-03-21", status: "active",
    medicalHistory: [
      { id: "mh12", date: "2026-03-21", department: "整形外科", doctor: "中村 大介", chiefComplaint: "右膝痛", diagnosis: "変形性膝関節症", treatment: "ヒアルロン酸注射", notes: "歩行時痛やや改善" },
    ],
    appointments: [
      { id: "a6", patientId: "6", patientName: "中村 幸子", date: "2026-04-04", time: "09:30", department: "整形外科", doctor: "中村 大介", type: "followup", status: "scheduled" },
    ],
  },
  {
    id: "7", patientNumber: "P-2025-0033", name: "小林 太郎", nameKana: "コバヤシ タロウ",
    gender: "male", birthDate: "1998-06-05", age: 27, bloodType: "B",
    phone: "090-7890-1234", address: "福岡市博多区博多駅南1-2-3", insuranceNumber: "07890123456",
    primaryDiagnosis: "アレルギー性鼻炎", allergies: ["スギ花粉", "ハウスダスト"], lastVisit: "2026-03-19", status: "active",
    medicalHistory: [
      { id: "mh13", date: "2026-03-19", department: "耳鼻咽喉科", doctor: "松本 恵", chiefComplaint: "くしゃみ・鼻水", diagnosis: "アレルギー性鼻炎", treatment: "抗ヒスタミン薬処方", notes: "花粉シーズン対応" },
    ],
    appointments: [],
  },
  {
    id: "8", patientNumber: "P-2024-0156", name: "加藤 陽子", nameKana: "カトウ ヨウコ",
    gender: "female", birthDate: "1976-12-14", age: 49, bloodType: "O",
    phone: "090-8901-2345", address: "福岡市西区姪浜3-7-2", insuranceNumber: "08901234567",
    primaryDiagnosis: "甲状腺機能低下症", allergies: [], lastVisit: "2026-03-17", status: "active",
    medicalHistory: [
      { id: "mh14", date: "2026-03-17", department: "内科", doctor: "山田 誠", chiefComplaint: "倦怠感・体重増加", diagnosis: "甲状腺機能低下症", treatment: "レボチロキシン増量", notes: "TSH 8.2 → 目標4以下" },
      { id: "mh15", date: "2025-12-20", department: "内科", doctor: "山田 誠", chiefComplaint: "定期検診", diagnosis: "甲状腺機能低下症", treatment: "レボチロキシン継続", notes: "TSH 5.1" },
    ],
    appointments: [
      { id: "a7", patientId: "8", patientName: "加藤 陽子", date: "2026-03-31", time: "15:00", department: "内科", doctor: "山田 誠", type: "followup", status: "scheduled" },
    ],
  },
  {
    id: "9", patientNumber: "P-2023-0088", name: "吉田 次郎", nameKana: "ヨシダ ジロウ",
    gender: "male", birthDate: "1943-05-28", age: 82, bloodType: "A",
    phone: "090-9012-3456", address: "福岡市東区千早4-5-9", insuranceNumber: "09012345678",
    primaryDiagnosis: "アルツハイマー型認知症", allergies: ["セフェム系"], lastVisit: "2026-03-23", status: "active",
    medicalHistory: [
      { id: "mh16", date: "2026-03-23", department: "神経内科", doctor: "木村 洋介", chiefComplaint: "物忘れ悪化", diagnosis: "アルツハイマー型認知症", treatment: "ドネペジル増量", notes: "MMSE 18/30、家族面談実施" },
      { id: "mh17", date: "2026-01-15", department: "神経内科", doctor: "木村 洋介", chiefComplaint: "定期検診", diagnosis: "アルツハイマー型認知症", treatment: "ドネペジル5mg継続", notes: "MMSE 20/30" },
    ],
    appointments: [
      { id: "a8", patientId: "9", patientName: "吉田 次郎", date: "2026-04-23", time: "10:00", department: "神経内科", doctor: "木村 洋介", type: "followup", status: "scheduled" },
    ],
  },
  {
    id: "10", patientNumber: "P-2025-0067", name: "松本 愛", nameKana: "マツモト アイ",
    gender: "female", birthDate: "2004-09-10", age: 21, bloodType: "AB",
    phone: "090-0123-4567", address: "福岡市中央区大名1-9-4", insuranceNumber: "00123456789",
    primaryDiagnosis: "過敏性腸症候群", allergies: [], lastVisit: "2026-03-14", status: "active",
    medicalHistory: [
      { id: "mh18", date: "2026-03-14", department: "消化器科", doctor: "高橋 健一", chiefComplaint: "腹痛・下痢", diagnosis: "過敏性腸症候群（下痢型）", treatment: "整腸剤・食事指導", notes: "ストレス要因あり" },
    ],
    appointments: [
      { id: "a9", patientId: "10", patientName: "松本 愛", date: "2026-04-11", time: "14:30", department: "消化器科", doctor: "高橋 健一", type: "followup", status: "scheduled" },
    ],
  },
  {
    id: "11", patientNumber: "P-2024-0210", name: "渡辺 修", nameKana: "ワタナベ オサム",
    gender: "male", birthDate: "1955-02-08", age: 71, bloodType: "B",
    phone: "080-1111-2222", address: "福岡市博多区吉塚5-3-1", insuranceNumber: "11122233344",
    primaryDiagnosis: "2型糖尿病", allergies: [], lastVisit: "2026-03-20", status: "active",
    medicalHistory: [
      { id: "mh19", date: "2026-03-20", department: "内科", doctor: "山田 誠", chiefComplaint: "血糖コントロール", diagnosis: "2型糖尿病", treatment: "メトホルミン増量、インスリン導入検討", notes: "HbA1c 7.8%" },
    ],
    appointments: [
      { id: "a10", patientId: "11", patientName: "渡辺 修", date: "2026-03-27", time: "09:00", department: "内科", doctor: "山田 誠", type: "followup", status: "scheduled" },
    ],
  },
  {
    id: "12", patientNumber: "P-2025-0012", name: "高橋 美穂", nameKana: "タカハシ ミホ",
    gender: "female", birthDate: "1988-10-25", age: 37, bloodType: "A",
    phone: "080-3333-4444", address: "福岡市中央区薬院2-1-6", insuranceNumber: "33344455566",
    primaryDiagnosis: "鉄欠乏性貧血", allergies: ["キウイ"], lastVisit: "2026-03-12", status: "active",
    medicalHistory: [
      { id: "mh20", date: "2026-03-12", department: "内科", doctor: "山田 誠", chiefComplaint: "めまい・疲労感", diagnosis: "鉄欠乏性貧血", treatment: "鉄剤処方（フェロミア）", notes: "Hb 9.8、フェリチン 5" },
    ],
    appointments: [
      { id: "a11", patientId: "12", patientName: "高橋 美穂", date: "2026-04-09", time: "11:30", department: "内科", doctor: "山田 誠", type: "followup", status: "scheduled" },
    ],
  },
  {
    id: "13", patientNumber: "P-2023-0301", name: "三浦 大輔", nameKana: "ミウラ ダイスケ",
    gender: "male", birthDate: "1980-06-18", age: 45, bloodType: "O",
    phone: "080-5555-6666", address: "福岡市早良区百道浜1-4-2", insuranceNumber: "55566677788",
    primaryDiagnosis: "脂質異常症", allergies: [], lastVisit: "2026-03-08", status: "active",
    medicalHistory: [
      { id: "mh21", date: "2026-03-08", department: "内科", doctor: "山田 誠", chiefComplaint: "健診指摘", diagnosis: "脂質異常症", treatment: "スタチン処方、生活指導", notes: "LDL 185" },
    ],
    appointments: [
      { id: "a12", patientId: "13", patientName: "三浦 大輔", date: "2026-04-08", time: "16:00", department: "内科", doctor: "山田 誠", type: "followup", status: "scheduled" },
    ],
  },
  {
    id: "14", patientNumber: "P-2024-0098", name: "井上 さくら", nameKana: "イノウエ サクラ",
    gender: "female", birthDate: "2019-04-01", age: 6, bloodType: "B",
    phone: "080-7777-8888", address: "福岡市南区高宮3-2-5", insuranceNumber: "77788899900",
    primaryDiagnosis: "小児喘息", allergies: ["卵"], lastVisit: "2026-03-22", status: "active",
    medicalHistory: [
      { id: "mh22", date: "2026-03-22", department: "小児科", doctor: "松本 恵", chiefComplaint: "咳・喘鳴", diagnosis: "小児喘息", treatment: "吸入薬処方", notes: "夜間咳が続く" },
    ],
    appointments: [
      { id: "a13", patientId: "14", patientName: "井上 さくら", date: "2026-04-05", time: "10:00", department: "小児科", doctor: "松本 恵", type: "followup", status: "scheduled" },
    ],
  },
  {
    id: "15", patientNumber: "P-2025-0045", name: "木村 正男", nameKana: "キムラ マサオ",
    gender: "male", birthDate: "1950-03-30", age: 76, bloodType: "A",
    phone: "080-9999-0000", address: "福岡市東区香椎6-1-3", insuranceNumber: "99900011122",
    primaryDiagnosis: "慢性腎臓病", allergies: [], lastVisit: "2026-03-24", status: "hospitalized",
    medicalHistory: [
      { id: "mh23", date: "2026-03-24", department: "腎臓内科", doctor: "高橋 健一", chiefComplaint: "浮腫・倦怠感", diagnosis: "慢性腎臓病 ステージ4", treatment: "入院加療・透析導入準備", notes: "eGFR 18、シャント造設予定" },
    ],
    appointments: [],
  },
  {
    id: "16", patientNumber: "P-2024-0177", name: "藤田 裕子", nameKana: "フジタ ユウコ",
    gender: "female", birthDate: "1969-08-15", age: 56, bloodType: "O",
    phone: "070-1234-5678", address: "福岡市西区今宿2-8-1", insuranceNumber: "12345000001",
    primaryDiagnosis: "関節リウマチ", allergies: ["サバ"], lastVisit: "2026-03-16", status: "active",
    medicalHistory: [
      { id: "mh24", date: "2026-03-16", department: "リウマチ科", doctor: "中村 大介", chiefComplaint: "手指関節痛", diagnosis: "関節リウマチ", treatment: "メトトレキサート処方", notes: "DAS28 3.2" },
    ],
    appointments: [
      { id: "a14", patientId: "16", patientName: "藤田 裕子", date: "2026-04-16", time: "13:00", department: "リウマチ科", doctor: "中村 大介", type: "followup", status: "scheduled" },
    ],
  },
  {
    id: "17", patientNumber: "P-2025-0089", name: "岡田 翔", nameKana: "オカダ ショウ",
    gender: "male", birthDate: "1995-12-01", age: 30, bloodType: "AB",
    phone: "070-2345-6789", address: "福岡市中央区警固1-5-8", insuranceNumber: "23456000002",
    primaryDiagnosis: "不安障害", allergies: [], lastVisit: "2026-03-21", status: "active",
    medicalHistory: [
      { id: "mh25", date: "2026-03-21", department: "心療内科", doctor: "木村 洋介", chiefComplaint: "動悸・不安感", diagnosis: "全般性不安障害", treatment: "SSRI処方・カウンセリング", notes: "GAD-7: 14" },
    ],
    appointments: [
      { id: "a15", patientId: "17", patientName: "岡田 翔", date: "2026-04-04", time: "15:30", department: "心療内科", doctor: "木村 洋介", type: "followup", status: "scheduled" },
    ],
  },
  {
    id: "18", patientNumber: "P-2024-0255", name: "西田 和夫", nameKana: "ニシダ カズオ",
    gender: "male", birthDate: "1958-07-07", age: 67, bloodType: "A",
    phone: "070-3456-7890", address: "福岡市博多区美野島3-6-2", insuranceNumber: "34567000003",
    primaryDiagnosis: "前立腺肥大症", allergies: [], lastVisit: "2026-03-13", status: "active",
    medicalHistory: [
      { id: "mh26", date: "2026-03-13", department: "泌尿器科", doctor: "高橋 健一", chiefComplaint: "排尿困難", diagnosis: "前立腺肥大症", treatment: "α1遮断薬処方", notes: "PSA 2.1 正常" },
    ],
    appointments: [
      { id: "a16", patientId: "18", patientName: "西田 和夫", date: "2026-04-13", time: "10:30", department: "泌尿器科", doctor: "高橋 健一", type: "followup", status: "scheduled" },
    ],
  },
  {
    id: "19", patientNumber: "P-2025-0101", name: "原田 恵美", nameKana: "ハラダ エミ",
    gender: "female", birthDate: "2001-01-15", age: 25, bloodType: "B",
    phone: "070-4567-8901", address: "福岡市南区大橋1-3-7", insuranceNumber: "45678000004",
    primaryDiagnosis: "片頭痛", allergies: ["ゴム"], lastVisit: "2026-03-19", status: "active",
    medicalHistory: [
      { id: "mh27", date: "2026-03-19", department: "神経内科", doctor: "木村 洋介", chiefComplaint: "頭痛・視覚前兆", diagnosis: "前兆を伴う片頭痛", treatment: "トリプタン処方、予防薬検討", notes: "月4-5回の発作" },
    ],
    appointments: [
      { id: "a17", patientId: "19", patientName: "原田 恵美", date: "2026-04-02", time: "14:00", department: "神経内科", doctor: "木村 洋介", type: "followup", status: "scheduled" },
    ],
  },
  {
    id: "20", patientNumber: "P-2023-0178", name: "前田 義明", nameKana: "マエダ ヨシアキ",
    gender: "male", birthDate: "1963-11-22", age: 62, bloodType: "O",
    phone: "070-5678-9012", address: "福岡市城南区別府5-2-9", insuranceNumber: "56789000005",
    primaryDiagnosis: "COPD", allergies: [], lastVisit: "2026-03-11", status: "inactive",
    medicalHistory: [
      { id: "mh28", date: "2026-03-11", department: "呼吸器科", doctor: "山田 誠", chiefComplaint: "息切れ", diagnosis: "COPD（ゴールドII）", treatment: "吸入薬処方・禁煙指導", notes: "喫煙歴40年、禁煙開始" },
    ],
    appointments: [],
  },
]
