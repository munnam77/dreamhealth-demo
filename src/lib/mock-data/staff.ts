import { StaffMember } from "../types"

export const staff: StaffMember[] = [
  {
    id: "s1", employeeNumber: "EMP-0001", name: "山田 誠", nameKana: "ヤマダ マコト",
    role: "doctor", department: "内科", specialization: "循環器内科",
    phone: "090-1000-0001", email: "yamada@dreamhealth.jp", hireDate: "2015-04-01", status: "active",
  },
  {
    id: "s2", employeeNumber: "EMP-0005", name: "高橋 健一", nameKana: "タカハシ ケンイチ",
    role: "doctor", department: "循環器科", specialization: "心臓外科",
    phone: "090-1000-0002", email: "takahashi@dreamhealth.jp", hireDate: "2017-04-01", status: "active",
  },
  {
    id: "s3", employeeNumber: "EMP-0008", name: "中村 大介", nameKana: "ナカムラ ダイスケ",
    role: "doctor", department: "整形外科", specialization: "脊椎外科",
    phone: "090-1000-0003", email: "nakamura@dreamhealth.jp", hireDate: "2018-10-01", status: "active",
  },
  {
    id: "s4", employeeNumber: "EMP-0012", name: "木村 洋介", nameKana: "キムラ ヨウスケ",
    role: "doctor", department: "神経内科", specialization: "認知症",
    phone: "090-1000-0004", email: "kimura@dreamhealth.jp", hireDate: "2019-04-01", status: "active",
  },
  {
    id: "s5", employeeNumber: "EMP-0015", name: "林 由美", nameKana: "ハヤシ ユミ",
    role: "nurse", department: "内科",
    phone: "090-2000-0001", email: "hayashi@dreamhealth.jp", hireDate: "2016-04-01", status: "active",
  },
  {
    id: "s6", employeeNumber: "EMP-0018", name: "斎藤 あゆみ", nameKana: "サイトウ アユミ",
    role: "nurse", department: "循環器科",
    phone: "090-2000-0002", email: "saito@dreamhealth.jp", hireDate: "2020-04-01", status: "active",
  },
  {
    id: "s7", employeeNumber: "EMP-0022", name: "松本 恵", nameKana: "マツモト メグミ",
    role: "nurse", department: "小児科",
    phone: "090-2000-0003", email: "m.matsumoto@dreamhealth.jp", hireDate: "2019-10-01", status: "active",
  },
  {
    id: "s8", employeeNumber: "EMP-0025", name: "清水 優太", nameKana: "シミズ ユウタ",
    role: "nurse", department: "整形外科",
    phone: "090-2000-0004", email: "shimizu@dreamhealth.jp", hireDate: "2021-04-01", status: "onleave",
  },
  {
    id: "s9", employeeNumber: "EMP-0028", name: "渡辺 真理", nameKana: "ワタナベ マリ",
    role: "nurse", department: "婦人科",
    phone: "090-2000-0005", email: "m.watanabe@dreamhealth.jp", hireDate: "2018-04-01", status: "active",
  },
  {
    id: "s10", employeeNumber: "EMP-0030", name: "田辺 美紀", nameKana: "タナベ ミキ",
    role: "receptionist", department: "受付",
    phone: "090-3000-0001", email: "tanabe@dreamhealth.jp", hireDate: "2020-10-01", status: "active",
  },
  {
    id: "s11", employeeNumber: "EMP-0032", name: "小川 理沙", nameKana: "オガワ リサ",
    role: "receptionist", department: "受付",
    phone: "090-3000-0002", email: "ogawa@dreamhealth.jp", hireDate: "2022-04-01", status: "active",
  },
  {
    id: "s12", employeeNumber: "EMP-0035", name: "佐々木 健", nameKana: "ササキ ケン",
    role: "admin", department: "管理部",
    phone: "090-4000-0001", email: "sasaki@dreamhealth.jp", hireDate: "2014-04-01", status: "active",
  },
]
