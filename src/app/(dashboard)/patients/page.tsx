"use client"

import { useState, useMemo } from "react"
import Link from "next/link"
import { Search, Plus, Filter } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { patients } from "@/lib/mock-data/patients"
import { Patient } from "@/lib/types"
import { toast } from "sonner"
import { useAuth } from "@/lib/auth-context"

const statusConfig: Record<string, { label: string; dot: string; bg: string }> = {
  active: { label: "通院中", dot: "bg-green-500", bg: "bg-green-50 text-green-700" },
  hospitalized: { label: "入院中", dot: "bg-red-500", bg: "bg-red-50 text-red-700" },
  inactive: { label: "休止", dot: "bg-gray-400", bg: "bg-gray-50 text-gray-600" },
}

type FilterType = "all" | "active" | "hospitalized" | "inactive"

export default function PatientsPage() {
  const [search, setSearch] = useState("")
  const [filter, setFilter] = useState<FilterType>("all")
  const [dialogOpen, setDialogOpen] = useState(false)
  const { isAdmin } = useAuth()

  const filtered = useMemo(() => {
    return patients.filter((p) => {
      const matchSearch =
        !search ||
        p.name.includes(search) ||
        p.nameKana.includes(search) ||
        p.patientNumber.includes(search) ||
        p.primaryDiagnosis.includes(search)
      const matchFilter = filter === "all" || p.status === filter
      return matchSearch && matchFilter
    })
  }, [search, filter])

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault()
    setDialogOpen(false)
    toast.success("新規患者を登録しました", {
      description: "患者番号 P-2026-0001 を発行しました",
    })
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-bold">患者管理</h1>
          <p className="text-sm text-muted-foreground">登録患者数: {patients.length}名</p>
        </div>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger render={<Button className="bg-[#1E6FBF] hover:bg-[#1a5fa6]" />}>
            <Plus className="w-4 h-4 mr-2" />
            新規患者登録
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>新規患者登録</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleRegister} className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-sm font-medium">氏名</label>
                  <Input placeholder="山田 太郎" className="mt-1" />
                </div>
                <div>
                  <label className="text-sm font-medium">フリガナ</label>
                  <Input placeholder="ヤマダ タロウ" className="mt-1" />
                </div>
                <div>
                  <label className="text-sm font-medium">生年月日</label>
                  <Input type="date" className="mt-1" />
                </div>
                <div>
                  <label className="text-sm font-medium">血液型</label>
                  <Input placeholder="A" className="mt-1" />
                </div>
                <div className="col-span-2">
                  <label className="text-sm font-medium">電話番号</label>
                  <Input placeholder="090-XXXX-XXXX" className="mt-1" />
                </div>
                <div className="col-span-2">
                  <label className="text-sm font-medium">住所</label>
                  <Input placeholder="福岡市..." className="mt-1" />
                </div>
                <div className="col-span-2">
                  <label className="text-sm font-medium">保険証番号</label>
                  <Input placeholder="01234567890" className="mt-1" />
                </div>
              </div>
              <Button type="submit" className="w-full bg-[#1E6FBF] hover:bg-[#1a5fa6]">
                登録する
              </Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Search and filters */}
      <div className="flex items-center gap-3 flex-wrap">
        <div className="relative flex-1 min-w-[200px] max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="患者名・カナ・番号・病名で検索"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>
        <div className="flex gap-1.5">
          {(["all", "active", "hospitalized", "inactive"] as FilterType[]).map((f) => (
            <Button
              key={f}
              variant={filter === f ? "default" : "outline"}
              size="sm"
              onClick={() => setFilter(f)}
              className={filter === f ? "bg-[#1E6FBF]" : ""}
            >
              {f === "all" ? "すべて" : statusConfig[f].label}
            </Button>
          ))}
        </div>
      </div>

      {/* Table (desktop) */}
      <Card className="hidden md:block">
        <CardContent className="p-0">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b bg-muted/30">
                <th className="text-left p-3 font-medium text-muted-foreground">患者番号</th>
                <th className="text-left p-3 font-medium text-muted-foreground">氏名</th>
                <th className="text-left p-3 font-medium text-muted-foreground">年齢</th>
                <th className="text-left p-3 font-medium text-muted-foreground">性別</th>
                <th className="text-left p-3 font-medium text-muted-foreground">主病名</th>
                <th className="text-left p-3 font-medium text-muted-foreground">最終来院</th>
                <th className="text-left p-3 font-medium text-muted-foreground">ステータス</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((patient) => {
                const config = statusConfig[patient.status]
                return (
                  <tr key={patient.id} className="border-b last:border-0 hover:bg-muted/50 cursor-pointer">
                    <td className="p-3">
                      <Link href={`/patients/${patient.id}`} className="font-mono text-xs text-[#1E6FBF]">
                        {patient.patientNumber}
                      </Link>
                    </td>
                    <td className="p-3">
                      <Link href={`/patients/${patient.id}`} className="font-medium hover:text-[#1E6FBF]">
                        {patient.name}
                      </Link>
                      <div className="text-xs text-muted-foreground">{patient.nameKana}</div>
                    </td>
                    <td className="p-3">{patient.age}歳</td>
                    <td className="p-3">{patient.gender === "male" ? "男" : "女"}</td>
                    <td className="p-3 text-muted-foreground">{patient.primaryDiagnosis}</td>
                    <td className="p-3 text-muted-foreground text-xs">{patient.lastVisit}</td>
                    <td className="p-3">
                      <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-xs font-medium ${config.bg}`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${config.dot}`} />
                        {config.label}
                      </span>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
          {filtered.length === 0 && (
            <div className="text-center py-12 text-muted-foreground">該当する患者が見つかりません</div>
          )}
        </CardContent>
      </Card>

      {/* Cards (mobile) */}
      <div className="md:hidden space-y-3">
        {filtered.map((patient) => {
          const config = statusConfig[patient.status]
          return (
            <Link key={patient.id} href={`/patients/${patient.id}`}>
              <Card className="hover:border-[#1E6FBF]/30 transition-colors">
                <CardContent className="p-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="font-medium">{patient.name}</div>
                      <div className="text-xs text-muted-foreground">{patient.nameKana} / {patient.patientNumber}</div>
                    </div>
                    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs ${config.bg}`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${config.dot}`} />
                      {config.label}
                    </span>
                  </div>
                  <div className="mt-2 flex gap-4 text-xs text-muted-foreground">
                    <span>{patient.age}歳 {patient.gender === "male" ? "男性" : "女性"}</span>
                    <span>{patient.primaryDiagnosis}</span>
                  </div>
                </CardContent>
              </Card>
            </Link>
          )
        })}
      </div>
    </div>
  )
}
