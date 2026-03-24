"use client"

import { useState, useMemo } from "react"
import Link from "next/link"
import { Search, Plus, LayoutGrid, List } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { staff } from "@/lib/mock-data/staff"
import { useAuth } from "@/lib/auth-context"
import { toast } from "sonner"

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

export default function StaffPage() {
  const [search, setSearch] = useState("")
  const [roleFilter, setRoleFilter] = useState<string>("all")
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")
  const [staffDialogOpen, setStaffDialogOpen] = useState(false)
  const { isAdmin } = useAuth()

  const filtered = useMemo(() => {
    return staff.filter((s) => {
      const matchSearch = !search || s.name.includes(search) || s.nameKana.includes(search) || s.department.includes(search)
      const matchRole = roleFilter === "all" || s.role === roleFilter
      return matchSearch && matchRole
    })
  }, [search, roleFilter])

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-bold">スタッフ管理</h1>
          <p className="text-sm text-muted-foreground">登録スタッフ: {staff.length}名</p>
        </div>
        {isAdmin && (
          <Dialog open={staffDialogOpen} onOpenChange={setStaffDialogOpen}>
            <DialogTrigger render={<Button className="bg-[#1E6FBF] hover:bg-[#1a5fa6]" />}>
              <Plus className="w-4 h-4 mr-2" />
              スタッフ追加
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>スタッフ追加</DialogTitle>
              </DialogHeader>
              <form
                onSubmit={(e) => {
                  e.preventDefault()
                  setStaffDialogOpen(false)
                  toast.success("スタッフを登録しました")
                }}
                className="space-y-4"
              >
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-sm font-medium">氏名</label>
                    <Input placeholder="田中 太郎" className="mt-1" />
                  </div>
                  <div>
                    <label className="text-sm font-medium">フリガナ</label>
                    <Input placeholder="タナカ タロウ" className="mt-1" />
                  </div>
                  <div>
                    <label className="text-sm font-medium">職種</label>
                    <Input placeholder="看護師" className="mt-1" />
                  </div>
                  <div>
                    <label className="text-sm font-medium">所属</label>
                    <Input placeholder="内科" className="mt-1" />
                  </div>
                  <div>
                    <label className="text-sm font-medium">メール</label>
                    <Input placeholder="tanaka@dreamhealth.jp" className="mt-1" />
                  </div>
                  <div>
                    <label className="text-sm font-medium">電話番号</label>
                    <Input placeholder="090-XXXX-XXXX" className="mt-1" />
                  </div>
                </div>
                <Button type="submit" className="w-full bg-[#1E6FBF]">登録する</Button>
              </form>
            </DialogContent>
          </Dialog>
        )}
      </div>

      {/* Filters */}
      <div className="flex items-center gap-3 flex-wrap">
        <div className="relative flex-1 min-w-[200px] max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="氏名・カナ・所属で検索"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>
        <div className="flex gap-1.5">
          {["all", "doctor", "nurse", "receptionist", "admin"].map((r) => (
            <Button
              key={r}
              variant={roleFilter === r ? "default" : "outline"}
              size="sm"
              onClick={() => setRoleFilter(r)}
              className={roleFilter === r ? "bg-[#1E6FBF]" : ""}
            >
              {r === "all" ? "すべて" : roleConfig[r].label}
            </Button>
          ))}
        </div>
        <div className="flex gap-1 ml-auto">
          <Button variant={viewMode === "grid" ? "default" : "outline"} size="icon" className="h-8 w-8" onClick={() => setViewMode("grid")}>
            <LayoutGrid className="w-4 h-4" />
          </Button>
          <Button variant={viewMode === "list" ? "default" : "outline"} size="icon" className="h-8 w-8" onClick={() => setViewMode("list")}>
            <List className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Grid view */}
      {viewMode === "grid" ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((member) => {
            const role = roleConfig[member.role]
            const status = statusConfig[member.status]
            return (
              <Link key={member.id} href={`/staff/${member.id}`}>
                <Card className="hover:border-[#1E6FBF]/30 transition-colors h-full">
                  <CardContent className="p-5">
                    <div className="flex items-start gap-3">
                      <div className="w-12 h-12 rounded-full bg-[#1E6FBF]/10 flex items-center justify-center text-[#1E6FBF] font-bold text-lg shrink-0">
                        {member.name.charAt(0)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="font-semibold">{member.name}</div>
                        <div className="text-xs text-muted-foreground">{member.nameKana}</div>
                        <div className="flex items-center gap-2 mt-2">
                          <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${role.color}`}>{role.label}</span>
                          <span className="text-xs text-muted-foreground">{member.department}</span>
                        </div>
                        {member.specialization && (
                          <div className="text-xs text-muted-foreground mt-1">専門: {member.specialization}</div>
                        )}
                        <div className="flex items-center gap-1.5 mt-2">
                          <span className={`w-2 h-2 rounded-full ${status.dot}`} />
                          <span className="text-xs text-muted-foreground">{status.label}</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            )
          })}
        </div>
      ) : (
        /* List view */
        <Card>
          <CardContent className="p-0">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b bg-muted/30">
                  <th className="text-left p-3 font-medium text-muted-foreground">社員番号</th>
                  <th className="text-left p-3 font-medium text-muted-foreground">氏名</th>
                  <th className="text-left p-3 font-medium text-muted-foreground">職種</th>
                  <th className="text-left p-3 font-medium text-muted-foreground">所属</th>
                  <th className="text-left p-3 font-medium text-muted-foreground">ステータス</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((member) => {
                  const role = roleConfig[member.role]
                  const status = statusConfig[member.status]
                  return (
                    <tr key={member.id} className="border-b last:border-0 hover:bg-muted/50">
                      <td className="p-3 font-mono text-xs">{member.employeeNumber}</td>
                      <td className="p-3">
                        <Link href={`/staff/${member.id}`} className="font-medium hover:text-[#1E6FBF]">{member.name}</Link>
                      </td>
                      <td className="p-3"><span className={`px-2 py-0.5 rounded-full text-xs ${role.color}`}>{role.label}</span></td>
                      <td className="p-3 text-muted-foreground">{member.department}</td>
                      <td className="p-3">
                        <div className="flex items-center gap-1.5">
                          <span className={`w-2 h-2 rounded-full ${status.dot}`} />
                          <span className="text-xs">{status.label}</span>
                        </div>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
