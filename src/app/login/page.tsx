"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { supabase } from "@/lib/supabase"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Wallet, Eye, EyeOff, Loader2, AlertCircle } from "lucide-react"

export default function LoginPage() {
  const router = useRouter()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  
  const [isLoading, setIsLoading] = useState(false)
  const [isResetting, setIsResetting] = useState(false)
  const [error, setError] = useState("")
  const [message, setMessage] = useState("")
  
  const [showPassword, setShowPassword] = useState(false)

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError("")
    setMessage("")

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    })

    if (error) {
      setError("Login gagal: Email atau password salah.")
      setIsLoading(false)
    } else {
      router.push("/dashboard")
    }
  }

  const handleResetPassword = async () => {
    if (!email) {
      setError("Masukkan email Anda terlebih dahulu di kolom atas untuk mereset password.")
      return
    }

    setIsResetting(true)
    setError("")
    setMessage("")

    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/dashboard`, 
    })

    if (error) {
      setError("Gagal mengirim link pemulihan: " + error.message)
    } else {
      setMessage("Link pemulihan password telah dikirim ke email Anda! Silakan cek kotak masuk atau folder spam.")
    }
    setIsResetting(false)
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 font-sans p-4 selection:bg-blue-200">
      <div className="w-full max-w-md bg-white rounded-[2rem] shadow-xl shadow-slate-200/50 border border-slate-100 p-8 sm:p-10 animate-in fade-in zoom-in-95 duration-500">
        
        <div className="flex flex-col items-center mb-8">
          <Link href="/" className="font-extrabold text-3xl tracking-tighter flex items-center gap-2.5 mb-6 hover:opacity-80 transition-opacity">
            <div className="w-10 h-10 bg-gradient-to-br from-slate-800 to-slate-950 rounded-xl flex items-center justify-center shadow-lg shadow-slate-900/20">
              <Wallet className="w-5 h-5 text-white" />
            </div>
            <div><span className="text-slate-900">Fin</span><span className="text-blue-600">Flow.</span></div>
          </Link>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">Selamat Datang Kembali</h1>
          <p className="text-slate-500 text-sm mt-2 font-medium text-center">
            Masukkan email dan password Anda untuk mengakses dashboard keuangan.
          </p>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-rose-50 border border-rose-100 text-rose-600 rounded-2xl flex items-start gap-3 text-sm font-medium animate-in slide-in-from-top-2">
            <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
            <p>{error}</p>
          </div>
        )}
        
        {message && (
          <div className="mb-6 p-4 bg-emerald-50 border border-emerald-100 text-emerald-700 rounded-2xl flex items-start gap-3 text-sm font-medium animate-in slide-in-from-top-2">
            <div className="w-5 h-5 shrink-0 mt-0.5 rounded-full bg-emerald-200 flex items-center justify-center text-emerald-700">✓</div>
            <p>{message}</p>
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-5">
          <div className="space-y-2">
            <Label className="text-slate-700 font-bold">Email</Label>
            <Input 
              type="email" 
              placeholder="nama@email.com" 
              className="h-12 rounded-xl bg-slate-50 border-slate-200 focus-visible:ring-blue-500"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label className="text-slate-700 font-bold">Password</Label>
              <button 
                type="button" 
                onClick={handleResetPassword}
                disabled={isResetting || isLoading}
                className="text-sm font-bold text-blue-600 hover:text-blue-700 hover:underline disabled:opacity-50"
              >
                {isResetting ? "Mengirim..." : "Lupa password?"}
              </button>
            </div>
            
            <div className="relative">
              <Input 
                type={showPassword ? "text" : "password"} 
                placeholder="••••••••" 
                className="h-12 rounded-xl bg-slate-50 border-slate-200 pr-12 focus-visible:ring-blue-500 font-medium"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <button 
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
                tabIndex={-1}
              >
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
          </div>

          <Button 
            type="submit" 
            disabled={isLoading || isResetting}
            className="w-full h-12 mt-2 bg-slate-950 hover:bg-slate-800 text-white rounded-xl font-bold text-base shadow-lg shadow-slate-900/20 transition-all hover:-translate-y-0.5"
          >
            {isLoading ? (
              <span className="flex items-center gap-2"><Loader2 className="w-5 h-5 animate-spin" /> Memproses...</span>
            ) : (
              "Masuk ke Akun"
            )}
          </Button>
        </form>

        <div className="mt-8 text-center text-sm text-slate-500 font-medium">
          Belum punya akun?{" "}
          <Link href="/register" className="font-bold text-slate-900 hover:text-blue-600 transition-colors underline underline-offset-4">
            Daftar sekarang
          </Link>
        </div>
      </div>
    </div>
  )
}