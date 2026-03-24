"use client"

import { use, useMemo } from "react"
import { useRouter } from "next/navigation"
import { ArrowLeft, Mail, Phone } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { staff } from "@/lib/mock-data/staff"
import { attendanceRecords } from "@/lib/mock-data/attendance"

const roleConfig: Record<string, { label: string; color: string }> = {
  doctor: { label: "医師", color: "bg-blue-100 text-blue-700" },
  nurse: { label: "看護師", color: "bg-green-100 text-green-700" },
  receptionist: { label: "受付", color: "bg-purple-100 text-purple-700" },
  admin: { label: "管理", color: "bg-amber-100 text-amber-700" },
}

const statusConfig: Record<string, { label: string; dot: string }> = {
  active: { label: "出勤中", dot: "bg-green-500" },
  onleave: { label: "休暇中", dot: "bg-amber-500" },
  offduty: { label: "退勤", dot: "bg-gray-400" },
}

const typeColors: Record<string, string> = {
  work: "bg-green-500",
  leave: "bg-blue-400",
  halfday: "bg-amber-400",
  absent: "bg-red-400",
}

export default function StaffDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const router = useRouter()
  const member = staff.find((s) => s.id === id)

  const records = useMemo(() => {
    return attendanceRecords.filter((r) => r.staffId === id).sort((a, b) => b.date.localeCompare(a.date))
  }, [id])

  // Build calendar data for March 2026
  const calendarDays = useMemo(() => {
    const year = 2026, month = 3
    const firstDay = new Date(year, month - 1, 1).getDay()
    const daysInMonth = new Date(year, month, 0).getDate()
    const days: { day: number; type?: string }[] = []

    // Empty cells for days before the 1st
    for (let i = 0; i < firstDay; i++) days.push({ day: 0 })

    for (let d = 1; d <= daysInMonth; d++) {
      const dateStr = `${year}-${String(month).padStart(2, "0")}-${String(d).padStart(2, "0")}`
      const record = records.find((r) => r.date === dateStr)
      days.push({ day: d, type: record?.type })
    }
    return days
  }, [records])

  const workDays = records.filter((r) => r.type === "work").length
  const leaveDays = records.filter((r) => r.type === "leave").length

  if (!member) {
    return (
      <div className="text-center py-20 text-muted-foreground">
        スタッフが見つかりません
        <br />
        <Button variant="link" onClick={() => router.push("/staff")}>スタッフ一覧に戻る</Button>
      </div>
    )
  }

  const role = roleConfig[member.role]
  const status = statusConfig[member.status]

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => router.push("/staff")}>
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <div className="w-14 h-14 rounded-full bg-[#1E6FBF]/10 flex items-center justify-center text-[#1E6FBF] font-bold text-xl shrink-0">
          {member.name.charAt(0)}
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-bold">{member.name}</h1>
            <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${role.color}`}>{role.label}</span>
            <div className="flex items-center gap-1">
              <span className={`w-2 h-2 rounded-full ${status.dot}`} />
              <span className="text-xs text-muted-foreground">{status.label}</span>
            </div>
          </div>
          <p className="text-sm text-muted-foreground">{member.nameKana} / {member.employeeNumber}</p>
        </div>
      </div>

      <Tabs defaultValue="info">
        <TabsList>
          <TabsTrigger value="info">基本情報</TabsTrigger>
          <TabsTrigger value="attendance">勤怠管理</TabsTrigger>
        </TabsList>

        <TabsContent value="info">
          <div className="grid md:grid-cols-2 gap-4">
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-base">スタッフ情報</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                <div className="flex justify-between"><span className="text-muted-foreground">氏名</span><span className="font-medium">{member.name}</span></div>
                <div className="flex justify-between"><span className="text-muted-foreground">フリガナ</span><span>{member.nameKana}</span></div>
                <div className="flex justify-between"><span className="text-muted-foreground">社員番号</span><span className="font-mono text-xs">{member.employeeNumber}</span></div>
                <div className="flex justify-between"><span className="text-muted-foreground">職種</span><span>{role.label}</span></div>
                <div className="flex justify-between"><span className="text-muted-foreground">所属</span><span>{member.department}</span></div>
                {member.specialization && (
                  <div className="flex justify-between"><span className="text-muted-foreground">専門</span><span>{member.specialization}</span></div>
                )}
                <div className="flex justify-between"><span className="text-muted-foreground">入職日</span><span>{member.hireDate}</span></div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-base">連絡先</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                <div className="flex items-center gap-2"><Mail className="w-4 h-4 text-muted-foreground" /><span>{member.email}</span></div>
                <div className="flex items-center gap-2"><Phone className="w-4 h-4 text-muted-foreground" /><span>{member.phone}</span></div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="attendance" className="space-y-4">
          {/* Summary */}
          <div className="grid grid-cols-3 gap-4">
            <Card>
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold text-green-600">{workDays}</div>
                <div className="text-xs text-muted-foreground">出勤日数</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold text-blue-600">{leaveDays}</div>
                <div className="text-xs text-muted-foreground">休暇取得</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold text-amber-600">12</div>
                <div className="text-xs text-muted-foreground">有給残日数</div>
              </CardContent>
            </Card>
          </div>

          {/* Calendar */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base">2026年3月 勤怠カレンダー</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-7 gap-1 text-center text-xs">
                {["日", "月", "火", "水", "木", "金", "土"].map((d) => (
                  <div key={d} className="p-2 font-medium text-muted-foreground">{d}</div>
                ))}
                {calendarDays.map((cell, i) => (
                  <div key={i} className={`p-2 rounded-md ${cell.day === 0 ? "" : "border"}`}>
                    {cell.day > 0 && (
                      <>
                        <div className="text-xs mb-1">{cell.day}</div>
                        {cell.type && (
                          <div className={`w-3 h-3 rounded-full mx-auto ${typeColors[cell.type] || "bg-gray-200"}`} />
                        )}
                      </>
                    )}
                  </div>
                ))}
              </div>
              <div className="flex gap-4 mt-4 text-xs">
                <div className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-full bg-green-500" /> 出勤</div>
                <div className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-full bg-blue-400" /> 有給</div>
                <div className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-full bg-red-400" /> 欠勤</div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
