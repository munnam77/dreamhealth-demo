"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Shield, User, Heart, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { useAuth } from "@/lib/auth-context"
import { UserRole } from "@/lib/types"

export default function LoginPage() {
  const [selectedRole, setSelectedRole] = useState<UserRole>("admin")
  const { login, user } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (user) router.push("/dashboard")
  }, [user, router])

  const handleLogin = () => {
    login(selectedRole)
    router.push("/dashboard")
  }

  return (
    <div className="min-h-screen flex">
      {/* Left panel - branding */}
      <div className="hidden lg:flex lg:w-[45%] bg-gradient-to-br from-[#1E6FBF] via-[#1a5fa6] to-[#0d3d6e] text-white flex-col justify-between p-12 relative overflow-hidden">
        {/* Background pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 text-[200px] font-bold leading-none">H+</div>
          <div className="absolute bottom-10 right-10 text-[120px] font-bold leading-none">DH</div>
        </div>

        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center">
              <Heart className="w-7 h-7" />
            </div>
            <span className="text-2xl font-bold tracking-tight">DreamHealth</span>
          </div>
          <p className="text-white/60 text-sm ml-1">Hospital Management System</p>
        </div>

        <div className="relative z-10 space-y-6">
          <h1 className="text-4xl font-bold leading-tight">
            病院のすべてを
            <br />
            ひとつのシステムに
          </h1>
          <p className="text-white/70 text-lg leading-relaxed max-w-md">
            患者管理、スタッフ管理、シフト管理を一元化。
            直感的な操作で業務効率を大幅に改善します。
          </p>
          <div className="flex gap-8 pt-4">
            <div>
              <div className="text-3xl font-bold">847</div>
              <div className="text-white/50 text-sm">総患者数</div>
            </div>
            <div>
              <div className="text-3xl font-bold">14</div>
              <div className="text-white/50 text-sm">スタッフ</div>
            </div>
            <div>
              <div className="text-3xl font-bold">98.5%</div>
              <div className="text-white/50 text-sm">稼働率</div>
            </div>
          </div>
        </div>

        <div className="relative z-10 text-white/40 text-sm">
          &copy; 2026 DreamHealth. Demo Version.
        </div>
      </div>

      {/* Right panel - login */}
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="w-full max-w-md space-y-8">
          {/* Mobile logo */}
          <div className="lg:hidden flex items-center gap-3 justify-center mb-8">
            <div className="w-10 h-10 rounded-xl bg-[#1E6FBF] flex items-center justify-center text-white">
              <Heart className="w-6 h-6" />
            </div>
            <span className="text-xl font-bold text-[#1E6FBF]">DreamHealth</span>
          </div>

          <div className="text-center lg:text-left">
            <h2 className="text-2xl font-bold text-foreground">ログイン</h2>
            <p className="text-muted-foreground mt-1">デモ用のロールを選択してください</p>
          </div>

          <div className="space-y-4">
            {/* Admin role card */}
            <Card
              className={`cursor-pointer transition-all duration-200 ${
                selectedRole === "admin"
                  ? "ring-2 ring-[#1E6FBF] bg-blue-50/50"
                  : "hover:border-[#1E6FBF]/30"
              }`}
              onClick={() => setSelectedRole("admin")}
            >
              <CardContent className="flex items-start gap-4 p-5">
                <div className={`w-12 h-12 rounded-lg flex items-center justify-center shrink-0 ${
                  selectedRole === "admin" ? "bg-[#1E6FBF] text-white" : "bg-muted text-muted-foreground"
                }`}>
                  <Shield className="w-6 h-6" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold text-lg">管理者</h3>
                    <span className="text-xs bg-blue-100 text-[#1E6FBF] px-2 py-0.5 rounded-full">Admin</span>
                  </div>
                  <p className="text-sm text-muted-foreground mt-1">
                    全機能にアクセス可能。患者・スタッフ管理、シフト管理、操作ログの閲覧権限。
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Staff role card */}
            <Card
              className={`cursor-pointer transition-all duration-200 ${
                selectedRole === "staff"
                  ? "ring-2 ring-[#10B981] bg-green-50/50"
                  : "hover:border-[#10B981]/30"
              }`}
              onClick={() => setSelectedRole("staff")}
            >
              <CardContent className="flex items-start gap-4 p-5">
                <div className={`w-12 h-12 rounded-lg flex items-center justify-center shrink-0 ${
                  selectedRole === "staff" ? "bg-[#10B981] text-white" : "bg-muted text-muted-foreground"
                }`}>
                  <User className="w-6 h-6" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold text-lg">一般スタッフ</h3>
                    <span className="text-xs bg-green-100 text-[#10B981] px-2 py-0.5 rounded-full">Staff</span>
                  </div>
                  <p className="text-sm text-muted-foreground mt-1">
                    患者情報の閲覧・編集、シフト確認。操作ログへのアクセスは制限されます。
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Login form fields (decorative) */}
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium text-muted-foreground">メールアドレス</label>
              <input
                type="email"
                value={selectedRole === "admin" ? "sasaki@dreamhealth.jp" : "hayashi@dreamhealth.jp"}
                readOnly
                className="w-full mt-1 px-4 py-2.5 border rounded-lg bg-muted/50 text-muted-foreground text-sm"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-muted-foreground">パスワード</label>
              <input
                type="password"
                value="demo1234"
                readOnly
                className="w-full mt-1 px-4 py-2.5 border rounded-lg bg-muted/50 text-muted-foreground text-sm"
              />
            </div>
          </div>

          <Button
            onClick={handleLogin}
            className="w-full h-12 text-base font-semibold bg-[#1E6FBF] hover:bg-[#1a5fa6]"
          >
            ログイン
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>

          <p className="text-center text-xs text-muted-foreground">
            デモ版です。ロールを切り替えて機能の違いをご確認ください。
          </p>
        </div>
      </div>
    </div>
  )
}
