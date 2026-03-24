"use client"

import { useState, useMemo } from "react"
import { ChevronLeft, ChevronRight, Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { useAuth } from "@/lib/auth-context"
import { generateWeekShifts, getCurrentWeekStart } from "@/lib/mock-data/shifts"
import { toast } from "sonner"

const shiftTypeConfig: Record<string, { label: string; color: string; bg: string }> = {
  morning: { label: "午前", color: "text-blue-700", bg: "bg-blue-50 border-blue-200" },
  afternoon: { label: "午後", color: "text-green-700", bg: "bg-green-50 border-green-200" },
  night: { label: "夜勤", color: "text-purple-700", bg: "bg-purple-50 border-purple-200" },
  oncall: { label: "当直", color: "text-amber-700", bg: "bg-amber-50 border-amber-200" },
}

const deptColors: Record<string, string> = {
  "内科": "bg-blue-500",
  "循環器科": "bg-red-500",
  "整形外科": "bg-amber-500",
  "神経内科": "bg-purple-500",
  "小児科": "bg-green-500",
  "婦人科": "bg-pink-500",
  "受付": "bg-gray-500",
}

const dayLabels = ["日", "月", "火", "水", "木", "金", "土"]

function formatDate(date: Date): string {
  return `${date.getMonth() + 1}/${date.getDate()}`
}

export default function ShiftsPage() {
  const [weekStart, setWeekStart] = useState(getCurrentWeekStart)
  const [shiftDialogOpen, setShiftDialogOpen] = useState(false)
  const { isAdmin } = useAuth()

  const shifts = useMemo(() => generateWeekShifts(weekStart), [weekStart])

  const weekDates = useMemo(() => {
    return Array.from({ length: 7 }, (_, i) => {
      const d = new Date(weekStart)
      d.setDate(d.getDate() + i)
      return d
    })
  }, [weekStart])

  const prevWeek = () => {
    const d = new Date(weekStart)
    d.setDate(d.getDate() - 7)
    setWeekStart(d)
  }

  const nextWeek = () => {
    const d = new Date(weekStart)
    d.setDate(d.getDate() + 7)
    setWeekStart(d)
  }

  const thisWeek = () => setWeekStart(getCurrentWeekStart())

  // Group shifts by date
  const shiftsByDate = useMemo(() => {
    const map: Record<string, typeof shifts> = {}
    for (const s of shifts) {
      if (!map[s.date]) map[s.date] = []
      map[s.date].push(s)
    }
    return map
  }, [shifts])

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-bold">シフト管理</h1>
          <p className="text-sm text-muted-foreground">週間シフト表</p>
        </div>
        <div className="flex items-center gap-2">
          {isAdmin && (
            <Dialog open={shiftDialogOpen} onOpenChange={setShiftDialogOpen}>
              <DialogTrigger render={<Button className="bg-[#1E6FBF] hover:bg-[#1a5fa6]" />}>
                <Plus className="w-4 h-4 mr-2" />
                シフト追加
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>シフト追加</DialogTitle>
                </DialogHeader>
                <form
                  onSubmit={(e) => {
                    e.preventDefault()
                    setShiftDialogOpen(false)
                    toast.success("シフトを追加しました")
                  }}
                  className="space-y-4"
                >
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-sm font-medium">スタッフ</label>
                      <Input placeholder="山田 誠" className="mt-1" />
                    </div>
                    <div>
                      <label className="text-sm font-medium">日付</label>
                      <Input type="date" className="mt-1" />
                    </div>
                    <div>
                      <label className="text-sm font-medium">開始時間</label>
                      <Input type="time" className="mt-1" />
                    </div>
                    <div>
                      <label className="text-sm font-medium">終了時間</label>
                      <Input type="time" className="mt-1" />
                    </div>
                  </div>
                  <Button type="submit" className="w-full bg-[#1E6FBF]">追加する</Button>
                </form>
              </DialogContent>
            </Dialog>
          )}
        </div>
      </div>

      {/* Week navigation */}
      <div className="flex items-center gap-3">
        <Button variant="outline" size="icon" onClick={prevWeek}>
          <ChevronLeft className="w-4 h-4" />
        </Button>
        <Button variant="outline" size="sm" onClick={thisWeek}>
          今週
        </Button>
        <Button variant="outline" size="icon" onClick={nextWeek}>
          <ChevronRight className="w-4 h-4" />
        </Button>
        <span className="text-sm font-medium">
          {weekDates[0].getFullYear()}年{weekDates[0].getMonth() + 1}月{weekDates[0].getDate()}日 〜 {weekDates[6].getMonth() + 1}月{weekDates[6].getDate()}日
        </span>
      </div>

      {/* Shift calendar grid */}
      <div className="overflow-x-auto -mx-4 px-4 pb-2">
      <div className="grid grid-cols-7 gap-2 min-w-[700px]">
        {/* Day headers */}
        {weekDates.map((date, i) => {
          const isToday = date.toDateString() === new Date().toDateString()
          const isWeekend = i === 0 || i === 6
          return (
            <div
              key={i}
              className={`text-center p-2 rounded-lg ${
                isToday ? "bg-[#1E6FBF] text-white" : isWeekend ? "bg-red-50" : "bg-muted/50"
              }`}
            >
              <div className="text-xs font-medium">{dayLabels[date.getDay()]}</div>
              <div className={`text-lg font-bold ${isToday ? "text-white" : ""}`}>{date.getDate()}</div>
            </div>
          )
        })}

        {/* Shift cells */}
        {weekDates.map((date, i) => {
          const dateStr = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`
          const dayShifts = shiftsByDate[dateStr] || []
          return (
            <div key={`shifts-${i}`} className="space-y-1 min-h-[200px]">
              {dayShifts.map((shift) => {
                const typeConfig = shiftTypeConfig[shift.shiftType]
                const deptColor = deptColors[shift.department] || "bg-gray-500"
                return (
                  <div
                    key={shift.id}
                    className={`p-2 rounded-md border text-xs ${typeConfig.bg} cursor-pointer hover:opacity-80 transition-opacity`}
                  >
                    <div className="flex items-center gap-1.5 mb-0.5">
                      <span className={`w-2 h-2 rounded-full ${deptColor} shrink-0`} />
                      <span className="font-medium truncate">{shift.staffName}</span>
                    </div>
                    <div className={`text-[10px] ${typeConfig.color}`}>
                      {typeConfig.label} {shift.startTime}-{shift.endTime}
                    </div>
                  </div>
                )
              })}
            </div>
          )
        })}
      </div>
      </div>

      {/* Legend */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-wrap gap-4 text-xs">
            <span className="font-medium text-muted-foreground">シフト区分:</span>
            {Object.entries(shiftTypeConfig).map(([key, config]) => (
              <div key={key} className="flex items-center gap-1.5">
                <span className={`px-2 py-0.5 rounded text-[10px] font-medium border ${config.bg} ${config.color}`}>
                  {config.label}
                </span>
              </div>
            ))}
            <span className="font-medium text-muted-foreground ml-4">診療科:</span>
            {Object.entries(deptColors).map(([dept, color]) => (
              <div key={dept} className="flex items-center gap-1">
                <span className={`w-2.5 h-2.5 rounded-full ${color}`} />
                <span>{dept}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
