"use client"

import { use, useState } from "react"
import { useRouter } from "next/navigation"
import { ArrowLeft, Edit, Plus, AlertTriangle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { patients } from "@/lib/mock-data/patients"
import { toast } from "sonner"

const statusConfig: Record<string, { label: string; dot: string; bg: string }> = {
  active: { label: "通院中", dot: "bg-green-500", bg: "bg-green-50 text-green-700" },
  hospitalized: { label: "入院中", dot: "bg-red-500", bg: "bg-red-50 text-red-700" },
  inactive: { label: "休止", dot: "bg-gray-400", bg: "bg-gray-50 text-gray-600" },
}

const aptStatusConfig: Record<string, { label: string; color: string }> = {
  scheduled: { label: "予定", color: "bg-blue-100 text-blue-700" },
  completed: { label: "完了", color: "bg-green-100 text-green-700" },
  cancelled: { label: "キャンセル", color: "bg-gray-100 text-gray-600" },
  noshow: { label: "無断欠席", color: "bg-red-100 text-red-700" },
}

const deptColors: Record<string, string> = {
  "内科": "bg-blue-100 text-blue-700",
  "循環器科": "bg-red-100 text-red-700",
  "整形外科": "bg-amber-100 text-amber-700",
  "婦人科": "bg-pink-100 text-pink-700",
  "小児科": "bg-green-100 text-green-700",
  "神経内科": "bg-purple-100 text-purple-700",
  "耳鼻咽喉科": "bg-teal-100 text-teal-700",
  "消化器科": "bg-orange-100 text-orange-700",
  "リウマチ科": "bg-indigo-100 text-indigo-700",
  "心療内科": "bg-violet-100 text-violet-700",
  "泌尿器科": "bg-cyan-100 text-cyan-700",
  "腎臓内科": "bg-rose-100 text-rose-700",
  "呼吸器科": "bg-sky-100 text-sky-700",
}

export default function PatientDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const router = useRouter()
  const patient = patients.find((p) => p.id === id)

  if (!patient) {
    return (
      <div className="text-center py-20 text-muted-foreground">
        患者が見つかりません
        <br />
        <Button variant="link" onClick={() => router.push("/patients")}>患者一覧に戻る</Button>
      </div>
    )
  }

  const config = statusConfig[patient.status]
  const [editOpen, setEditOpen] = useState(false)
  const [aptOpen, setAptOpen] = useState(false)

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => router.push("/patients")}>
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <div className="flex-1">
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-bold">{patient.name}</h1>
            <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium ${config.bg}`}>
              <span className={`w-1.5 h-1.5 rounded-full ${config.dot}`} />
              {config.label}
            </span>
          </div>
          <p className="text-sm text-muted-foreground">{patient.nameKana} / {patient.patientNumber}</p>
        </div>
        <Dialog open={editOpen} onOpenChange={setEditOpen}>
          <DialogTrigger render={<Button variant="outline" />}>
            <Edit className="w-4 h-4 mr-2" />
            編集
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>患者情報の編集 — {patient.name}</DialogTitle>
            </DialogHeader>
            <form
              onSubmit={(e) => {
                e.preventDefault()
                setEditOpen(false)
                toast.success("患者情報を更新しました", { description: `${patient.name}様の情報を保存しました` })
              }}
              className="space-y-4"
            >
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-sm font-medium">氏名</label>
                  <Input defaultValue={patient.name} className="mt-1" />
                </div>
                <div>
                  <label className="text-sm font-medium">フリガナ</label>
                  <Input defaultValue={patient.nameKana} className="mt-1" />
                </div>
                <div>
                  <label className="text-sm font-medium">生年月日</label>
                  <Input type="date" defaultValue={patient.birthDate} className="mt-1" />
                </div>
                <div>
                  <label className="text-sm font-medium">血液型</label>
                  <Input defaultValue={patient.bloodType} className="mt-1" />
                </div>
                <div>
                  <label className="text-sm font-medium">電話番号</label>
                  <Input defaultValue={patient.phone} className="mt-1" />
                </div>
                <div>
                  <label className="text-sm font-medium">保険証番号</label>
                  <Input defaultValue={patient.insuranceNumber} className="mt-1" />
                </div>
                <div className="col-span-2">
                  <label className="text-sm font-medium">住所</label>
                  <Input defaultValue={patient.address} className="mt-1" />
                </div>
              </div>
              <Button type="submit" className="w-full bg-[#1E6FBF]">保存する</Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="info">
        <TabsList>
          <TabsTrigger value="info">基本情報</TabsTrigger>
          <TabsTrigger value="history">受診歴 ({patient.medicalHistory.length})</TabsTrigger>
          <TabsTrigger value="appointments">予約管理 ({patient.appointments.length})</TabsTrigger>
        </TabsList>

        {/* Basic Info Tab */}
        <TabsContent value="info" className="space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-base">患者情報</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                <div className="flex justify-between"><span className="text-muted-foreground">氏名</span><span className="font-medium">{patient.name}</span></div>
                <div className="flex justify-between"><span className="text-muted-foreground">フリガナ</span><span>{patient.nameKana}</span></div>
                <div className="flex justify-between"><span className="text-muted-foreground">生年月日</span><span>{patient.birthDate} ({patient.age}歳)</span></div>
                <div className="flex justify-between"><span className="text-muted-foreground">性別</span><span>{patient.gender === "male" ? "男性" : "女性"}</span></div>
                <div className="flex justify-between"><span className="text-muted-foreground">血液型</span><span className="font-medium">{patient.bloodType}型</span></div>
                <div className="flex justify-between"><span className="text-muted-foreground">電話番号</span><span>{patient.phone}</span></div>
                <div className="flex justify-between"><span className="text-muted-foreground">住所</span><span className="text-right max-w-[200px]">{patient.address}</span></div>
                <div className="flex justify-between"><span className="text-muted-foreground">保険証番号</span><span className="font-mono text-xs">{patient.insuranceNumber}</span></div>
              </CardContent>
            </Card>

            <div className="space-y-4">
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-base">診断情報</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3 text-sm">
                  <div className="flex justify-between"><span className="text-muted-foreground">主病名</span><span className="font-medium">{patient.primaryDiagnosis}</span></div>
                  <div className="flex justify-between"><span className="text-muted-foreground">最終来院日</span><span>{patient.lastVisit}</span></div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-base flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4 text-amber-500" />
                    アレルギー
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {patient.allergies.length > 0 ? (
                    <div className="flex flex-wrap gap-2">
                      {patient.allergies.map((a) => (
                        <Badge key={a} variant="destructive" className="bg-red-50 text-red-700 border-red-200">
                          {a}
                        </Badge>
                      ))}
                    </div>
                  ) : (
                    <span className="text-sm text-muted-foreground">アレルギーなし</span>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>

        {/* Medical History Tab */}
        <TabsContent value="history" className="space-y-3">
          {patient.medicalHistory.length === 0 ? (
            <div className="text-center py-12 text-muted-foreground">受診歴がありません</div>
          ) : (
            patient.medicalHistory.map((record) => {
              const deptColor = deptColors[record.department] || "bg-gray-100 text-gray-700"
              return (
                <Card key={record.id}>
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-mono font-medium">{record.date}</span>
                        <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${deptColor}`}>
                          {record.department}
                        </span>
                      </div>
                      <span className="text-sm text-muted-foreground">{record.doctor}</span>
                    </div>
                    <div className="space-y-1.5 text-sm">
                      <div><span className="text-muted-foreground">主訴: </span>{record.chiefComplaint}</div>
                      <div><span className="text-muted-foreground">診断: </span><span className="font-medium">{record.diagnosis}</span></div>
                      <div><span className="text-muted-foreground">治療: </span>{record.treatment}</div>
                      {record.notes && (
                        <div className="text-xs text-muted-foreground mt-2 p-2 bg-muted/50 rounded">
                          {record.notes}
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              )
            })
          )}
        </TabsContent>

        {/* Appointments Tab */}
        <TabsContent value="appointments" className="space-y-3">
          <div className="flex justify-end">
            <Dialog open={aptOpen} onOpenChange={setAptOpen}>
              <DialogTrigger render={<Button size="sm" className="bg-[#1E6FBF] hover:bg-[#1a5fa6]" />}>
                <Plus className="w-4 h-4 mr-1" />
                新規予約
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>新規予約 — {patient.name}</DialogTitle>
                </DialogHeader>
                <form
                  onSubmit={(e) => {
                    e.preventDefault()
                    setAptOpen(false)
                    toast.success("予約を登録しました", { description: `${patient.name}様の予約を追加しました` })
                  }}
                  className="space-y-4"
                >
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-sm font-medium">日付</label>
                      <Input type="date" className="mt-1" />
                    </div>
                    <div>
                      <label className="text-sm font-medium">時間</label>
                      <Input type="time" className="mt-1" />
                    </div>
                    <div>
                      <label className="text-sm font-medium">診療科</label>
                      <Input placeholder="内科" className="mt-1" />
                    </div>
                    <div>
                      <label className="text-sm font-medium">担当医</label>
                      <Input placeholder="山田 誠" className="mt-1" />
                    </div>
                  </div>
                  <Button type="submit" className="w-full bg-[#1E6FBF]">予約を登録</Button>
                </form>
              </DialogContent>
            </Dialog>
          </div>

          {patient.appointments.length === 0 ? (
            <div className="text-center py-12 text-muted-foreground">予約がありません</div>
          ) : (
            patient.appointments.map((apt) => {
              const aptConfig = aptStatusConfig[apt.status]
              return (
                <Card key={apt.id}>
                  <CardContent className="p-4 flex items-center justify-between">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-sm font-medium">{apt.date}</span>
                        <span className="font-mono text-sm text-muted-foreground">{apt.time}</span>
                      </div>
                      <div className="text-sm text-muted-foreground mt-0.5">
                        {apt.department} / {apt.doctor}
                      </div>
                    </div>
                    <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${aptConfig.color}`}>
                      {aptConfig.label}
                    </span>
                  </CardContent>
                </Card>
              )
            })
          )}
        </TabsContent>
      </Tabs>
    </div>
  )
}
