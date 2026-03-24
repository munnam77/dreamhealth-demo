"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  LayoutDashboard,
  Users,
  UserCog,
  CalendarDays,
  ClipboardList,
  LogOut,
  Heart,
  ChevronLeft,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { useAuth } from "@/lib/auth-context"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

interface SidebarProps {
  collapsed?: boolean
  onCollapse?: () => void
  onNavigate?: () => void
}

const navItems = [
  { href: "/dashboard", icon: LayoutDashboard, label: "ダッシュボード" },
  { href: "/patients", icon: Users, label: "患者管理" },
  { href: "/staff", icon: UserCog, label: "スタッフ管理" },
  { href: "/shifts", icon: CalendarDays, label: "シフト管理" },
  { href: "/audit", icon: ClipboardList, label: "操作ログ", adminOnly: true },
]

export function Sidebar({ collapsed, onCollapse, onNavigate }: SidebarProps) {
  const pathname = usePathname()
  const { user, isAdmin, logout } = useAuth()

  return (
    <div className="flex flex-col h-full bg-white border-r border-border">
      {/* Logo */}
      <div className="flex items-center justify-between p-4 border-b">
        <Link href="/dashboard" className="flex items-center gap-2.5" onClick={onNavigate}>
          <div className="w-9 h-9 rounded-lg bg-[#1E6FBF] flex items-center justify-center text-white shrink-0">
            <Heart className="w-5 h-5" />
          </div>
          {!collapsed && (
            <div>
              <div className="font-bold text-sm leading-tight">DreamHealth</div>
              <div className="text-[10px] text-muted-foreground leading-tight">業務管理システム</div>
            </div>
          )}
        </Link>
        {onCollapse && !collapsed && (
          <Button variant="ghost" size="icon" className="h-8 w-8 hidden lg:flex" onClick={onCollapse}>
            <ChevronLeft className="w-4 h-4" />
          </Button>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-3 space-y-1">
        {navItems.map((item) => {
          if (item.adminOnly && !isAdmin) return null
          const isActive = pathname === item.href || pathname.startsWith(item.href + "/")
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onNavigate}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors",
                isActive
                  ? "bg-[#1E6FBF]/10 text-[#1E6FBF]"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              )}
            >
              <item.icon className={cn("w-5 h-5 shrink-0", isActive && "text-[#1E6FBF]")} />
              {!collapsed && <span>{item.label}</span>}
              {item.adminOnly && !collapsed && (
                <Badge variant="outline" className="ml-auto text-[10px] px-1.5 py-0 h-5">
                  管理者
                </Badge>
              )}
            </Link>
          )
        })}
      </nav>

      {/* User info */}
      <div className="p-3 border-t">
        {user && !collapsed && (
          <div className="flex items-center gap-3 px-3 py-2 mb-2">
            <div className="w-8 h-8 rounded-full bg-[#1E6FBF]/10 flex items-center justify-center text-[#1E6FBF] font-semibold text-xs">
              {user.name.charAt(0)}
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-sm font-medium truncate">{user.name}</div>
              <div className="text-xs text-muted-foreground">
                {isAdmin ? "管理者" : "一般スタッフ"} / {user.department}
              </div>
            </div>
          </div>
        )}
        <button
          onClick={() => {
            logout()
            window.location.href = "/login"
          }}
          className="flex items-center gap-3 px-3 py-2 w-full rounded-lg text-sm text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
        >
          <LogOut className="w-4 h-4" />
          {!collapsed && <span>ログアウト</span>}
        </button>
      </div>
    </div>
  )
}
