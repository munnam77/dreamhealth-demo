"use client"

import { useMemo } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useAuth } from "@/lib/auth-context"
import { todayAppointments, weekAppointmentCounts, patientAgeDistribution } from "@/lib/mock-data/appointments"
import { patients } from "@/lib/mock-data/patients"
import { staff } from "@/lib/mock-data/staff"
import { CalendarDays, Users, BedDouble, UserCheck, TrendingUp, Clock } from "lucide-react"
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend,
} from "recharts"

const statusConfig: Record<string, { label: string; color: string }> = {
  scheduled: { label: "予定", color: "bg-blue-100 text-blue-700" },
  completed: { label: "完了", color: "bg-green-100 text-green-700" },
  cancelled: { label: "キャンセル", color: "bg-gray-100 text-gray-600" },
  noshow: { label: "無断欠席", color: "bg-red-100 text-red-700" },
}

function formatToday(): string {
  const now = new Date()
  const days = ["日", "月", "火", "水", "木", "金", "土"]
  return `${now.getFullYear()}年${now.getMonth() + 1}月${now.getDate()}日（${days[now.getDay()]}）`
}

export default function DashboardPage() {
  const { isAdmin } = useAuth()

  const kpiStats = useMemo(() => {
    const completedCount = todayAppointments.filter((a) => a.status === "completed").length
    const remainingCount = todayAppointments.length - completedCount
    const hospitalizedCount = patients.filter((p) => p.status === "hospitalized").length
    const activeStaff = staff.filter((s) => s.status === "active").length
    const onLeaveStaff = staff.filter((s) => s.status === "onleave").length

    return [
      { label: "本日の予約", value: String(todayAppointments.length), sub: `完了 ${completedCount} / 残 ${remainingCount}`, icon: CalendarDays, color: "#1E6FBF" },
      { label: "入院患者数", value: String(hospitalizedCount), sub: "ICU: 1名", icon: BedDouble, color: "#EF4444" },
      { label: "総患者数", value: String(patients.length), sub: "今月 +15", icon: Users, color: "#10B981" },
      { label: "出勤スタッフ", value: String(activeStaff), sub: `休暇中 ${onLeaveStaff}名`, icon: UserCheck, color: "#F59E0B" },
    ]
  }, [])

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">ダッシュボード</h1>
          <p className="text-muted-foreground text-sm">{formatToday()}</p>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {kpiStats.map((stat) => (
          <Card key={stat.label}>
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm text-muted-foreground">{stat.label}</span>
                <div className="w-9 h-9 rounded-lg flex items-center justify-center" style={{ backgroundColor: stat.color + "15" }}>
                  <stat.icon className="w-5 h-5" style={{ color: stat.color }} />
                </div>
              </div>
              <div className="text-3xl font-bold">{stat.value}</div>
              <div className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
                <TrendingUp className="w-3 h-3" />
                {stat.sub}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Charts row */}
      <div className="grid lg:grid-cols-5 gap-4">
        {/* Appointment bar chart */}
        <Card className="lg:col-span-3">
          <CardHeader className="pb-2">
            <CardTitle className="text-base">今週の予約数</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[250px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={weekAppointmentCounts}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="day" fontSize={12} />
                  <YAxis fontSize={12} />
                  {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
                  <Tooltip formatter={(value: any, name: any) => [value, name === "count" ? "予約数" : "完了"]} />
                  <Bar dataKey="count" name="予約数" fill="#1E6FBF" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="completed" name="完了" fill="#10B981" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Age distribution pie */}
        <Card className="lg:col-span-2">
          <CardHeader className="pb-2">
            <CardTitle className="text-base">患者年齢分布</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[250px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={patientAgeDistribution}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={80}
                    paddingAngle={4}
                    dataKey="value"
                  >
                    {patientAgeDistribution.map((entry) => (
                      <Cell key={entry.name} fill={entry.fill} />
                    ))}
                  </Pie>
                  <Legend fontSize={11} />
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Today's appointments */}
      <Card>
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-base flex items-center gap-2">
              <Clock className="w-4 h-4" />
              本日の予約一覧
            </CardTitle>
            <span className="text-sm text-muted-foreground">{todayAppointments.length}件</span>
          </div>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b text-left">
                  <th className="pb-2 font-medium text-muted-foreground">時間</th>
                  <th className="pb-2 font-medium text-muted-foreground">患者名</th>
                  <th className="pb-2 font-medium text-muted-foreground hidden sm:table-cell">診療科</th>
                  <th className="pb-2 font-medium text-muted-foreground hidden md:table-cell">担当医</th>
                  <th className="pb-2 font-medium text-muted-foreground">ステータス</th>
                </tr>
              </thead>
              <tbody>
                {todayAppointments.sort((a, b) => a.time.localeCompare(b.time)).map((apt) => {
                  const config = statusConfig[apt.status]
                  return (
                    <tr key={apt.id} className="border-b last:border-0 hover:bg-muted/50">
                      <td className="py-2.5 font-mono text-xs">{apt.time}</td>
                      <td className="py-2.5 font-medium">{apt.patientName}</td>
                      <td className="py-2.5 hidden sm:table-cell text-muted-foreground">{apt.department}</td>
                      <td className="py-2.5 hidden md:table-cell text-muted-foreground">{apt.doctor}</td>
                      <td className="py-2.5">
                        <span className={`inline-flex px-2 py-0.5 rounded-full text-xs font-medium ${config.color}`}>
                          {config.label}
                        </span>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Admin-only revenue card */}
      {isAdmin && (
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-base flex items-center gap-2">
              <TrendingUp className="w-4 h-4" />
              今月の収益概要
              <Badge variant="outline" className="text-[10px] border-[#1E6FBF] text-[#1E6FBF]">管理者限定</Badge>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-3 gap-4">
              <div>
                <div className="text-sm text-muted-foreground">外来収益</div>
                <div className="text-2xl font-bold">¥12,450,000</div>
              </div>
              <div>
                <div className="text-sm text-muted-foreground">入院収益</div>
                <div className="text-2xl font-bold">¥8,320,000</div>
              </div>
              <div>
                <div className="text-sm text-muted-foreground">前月比</div>
                <div className="text-2xl font-bold text-[#10B981]">+5.2%</div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
