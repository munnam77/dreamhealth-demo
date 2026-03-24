"use client"

import { Bell, Menu } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useAuth } from "@/lib/auth-context"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

interface HeaderProps {
  onMenuClick: () => void
}

const notifications = [
  { id: 1, text: "鈴木 一郎様のバイタルが基準値を超えました", time: "5分前", urgent: true },
  { id: 2, text: "明日のシフト変更リクエスト（清水 優太）", time: "30分前", urgent: false },
  { id: 3, text: "新規患者登録が完了しました", time: "1時間前", urgent: false },
]

export function Header({ onMenuClick }: HeaderProps) {
  const { user, isAdmin } = useAuth()

  return (
    <header className="h-14 border-b bg-white flex items-center justify-between px-4 lg:px-6 shrink-0">
      <div className="flex items-center gap-3">
        <Button variant="ghost" size="icon" className="lg:hidden" onClick={onMenuClick}>
          <Menu className="w-5 h-5" />
        </Button>
        <h1 className="text-sm font-semibold text-foreground hidden sm:block">
          DreamHealth 業務管理システム
        </h1>
      </div>

      <div className="flex items-center gap-2">
        {/* Notifications */}
        <DropdownMenu>
          <DropdownMenuTrigger
            render={<Button variant="ghost" size="icon" className="relative" />}
          >
            <Bell className="w-5 h-5" />
            <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-[#EF4444] text-white text-[10px] rounded-full flex items-center justify-center font-bold">
              3
            </span>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-80">
            <div className="px-3 py-2 border-b">
              <span className="text-sm font-semibold">通知</span>
            </div>
            {notifications.map((n) => (
              <DropdownMenuItem key={n.id} className="flex flex-col items-start gap-1 py-3 cursor-pointer">
                <div className="flex items-center gap-2">
                  {n.urgent && <span className="w-2 h-2 rounded-full bg-[#EF4444] shrink-0" />}
                  <span className="text-sm">{n.text}</span>
                </div>
                <span className="text-xs text-muted-foreground ml-4">{n.time}</span>
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>

        {/* User badge */}
        <div className="hidden sm:flex items-center gap-2 ml-2 pl-2 border-l">
          <div className="w-8 h-8 rounded-full bg-[#1E6FBF]/10 flex items-center justify-center text-[#1E6FBF] font-semibold text-xs">
            {user?.name.charAt(0) ?? "?"}
          </div>
          <div className="text-right">
            <div className="text-sm font-medium">{user?.name}</div>
            <Badge
              variant="outline"
              className={`text-[10px] h-4 ${
                isAdmin ? "border-[#1E6FBF] text-[#1E6FBF]" : "border-[#10B981] text-[#10B981]"
              }`}
            >
              {isAdmin ? "管理者" : "一般スタッフ"}
            </Badge>
          </div>
        </div>
      </div>
    </header>
  )
}
