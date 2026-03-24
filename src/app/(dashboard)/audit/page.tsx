"use client"

import { useState } from "react"
import { Shield, ChevronDown, ChevronUp, ArrowLeft } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { useAuth } from "@/lib/auth-context"
import { auditLogs } from "@/lib/mock-data/audit-logs"
import { useRouter } from "next/navigation"

const targetTypeConfig: Record<string, { label: string; color: string }> = {
  patient: { label: "患者", color: "bg-blue-100 text-blue-700" },
  staff: { label: "スタッフ", color: "bg-green-100 text-green-700" },
  appointment: { label: "予約", color: "bg-purple-100 text-purple-700" },
  shift: { label: "シフト", color: "bg-amber-100 text-amber-700" },
}

export default function AuditPage() {
  const { isAdmin } = useAuth()
  const router = useRouter()
  const [expanded, setExpanded] = useState<string | null>(null)
  const [typeFilter, setTypeFilter] = useState<string>("all")

  // Access denied for non-admin
  if (!isAdmin) {
    return (
      <div className="flex flex-col items-center justify-center py-20 space-y-4">
        <div className="w-16 h-16 rounded-full bg-red-50 flex items-center justify-center">
          <Shield className="w-8 h-8 text-red-500" />
        </div>
        <h2 className="text-xl font-bold">アクセス権限がありません</h2>
        <p className="text-muted-foreground text-sm">このページは管理者のみアクセス可能です。</p>
        <Button variant="outline" onClick={() => router.push("/dashboard")}>
          <ArrowLeft className="w-4 h-4 mr-2" />
          ダッシュボードへ戻る
        </Button>
      </div>
    )
  }

  const filtered = typeFilter === "all" ? auditLogs : auditLogs.filter((l) => l.targetType === typeFilter)

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-bold flex items-center gap-2">
          操作ログ
          <Badge variant="outline" className="text-[10px] border-[#1E6FBF] text-[#1E6FBF]">管理者限定</Badge>
        </h1>
        <p className="text-sm text-muted-foreground">システム操作の履歴を確認できます</p>
      </div>

      {/* Filters */}
      <div className="flex gap-1.5">
        {["all", "patient", "staff", "appointment", "shift"].map((t) => (
          <Button
            key={t}
            variant={typeFilter === t ? "default" : "outline"}
            size="sm"
            onClick={() => setTypeFilter(t)}
            className={typeFilter === t ? "bg-[#1E6FBF]" : ""}
          >
            {t === "all" ? "すべて" : targetTypeConfig[t].label}
          </Button>
        ))}
      </div>

      {/* Log entries */}
      <Card>
        <CardContent className="p-0">
          {filtered.map((log) => {
            const typeConf = targetTypeConfig[log.targetType]
            const isExpanded = expanded === log.id
            const timestamp = new Date(log.timestamp)
            const dateStr = `${timestamp.getMonth() + 1}/${timestamp.getDate()}`
            const timeStr = `${String(timestamp.getHours()).padStart(2, "0")}:${String(timestamp.getMinutes()).padStart(2, "0")}`

            return (
              <div key={log.id} className="border-b last:border-0">
                <div
                  className="flex items-center gap-3 p-4 cursor-pointer hover:bg-muted/30 transition-colors"
                  onClick={() => setExpanded(isExpanded ? null : log.id)}
                >
                  <div className="text-xs text-muted-foreground font-mono w-20 shrink-0">
                    <div>{dateStr}</div>
                    <div>{timeStr}</div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-medium text-sm">{log.userName}</span>
                      <span className="text-sm text-muted-foreground">{log.action}</span>
                      <span className={`px-1.5 py-0.5 rounded text-[10px] font-medium ${typeConf.color}`}>
                        {typeConf.label}
                      </span>
                    </div>
                    <div className="text-xs text-muted-foreground mt-0.5">
                      対象: {log.targetName}
                    </div>
                  </div>
                  {isExpanded ? <ChevronUp className="w-4 h-4 text-muted-foreground" /> : <ChevronDown className="w-4 h-4 text-muted-foreground" />}
                </div>
                {isExpanded && (
                  <div className="px-4 pb-4 ml-[92px]">
                    <div className="bg-muted/50 rounded-lg p-3 text-sm space-y-1.5">
                      <div><span className="text-muted-foreground">操作者: </span>{log.userName} ({log.userId})</div>
                      <div><span className="text-muted-foreground">操作内容: </span>{log.action}</div>
                      <div><span className="text-muted-foreground">対象: </span>{log.targetName} ({log.targetId})</div>
                      <div><span className="text-muted-foreground">詳細: </span>{log.details}</div>
                      <div><span className="text-muted-foreground">日時: </span>{log.timestamp}</div>
                    </div>
                  </div>
                )}
              </div>
            )
          })}
        </CardContent>
      </Card>
    </div>
  )
}
