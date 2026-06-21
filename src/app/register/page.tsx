"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"
import { supabase } from "@/lib/supabase"

export default function RegisterPage() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState("")

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setMessage("")

    const { error } = await supabase.auth.signUp({
      email,
      password,
    })

    if (error) {
      setMessage("❌ Gagal mendaftar: " + error.message)
    } else {
      setMessage("✅ Berhasil! Silakan cek kotak masuk email Anda untuk verifikasi.")
    }
    
    setLoading(false)
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 p-4 font-sans">
      <Card className="w-full max-w-md shadow-xl shadow-slate-900/5 border-slate-200">
        <CardHeader className="space-y-2 text-center pb-6">
          <div className="font-extrabold text-2xl tracking-tighter text-slate-900 mb-2">
            Fin<span className="text-slate-500">Flow.</span>
          </div>
          <CardTitle className="text-2xl font-bold tracking-tight text-slate-900">
            Buat Akun Baru
          </CardTitle>
          <CardDescription className="text-slate-500 text-base">
            Mulai perjalanan finansial Anda bersama kami hari ini.
          </CardDescription>
        </CardHeader>
        
        <form onSubmit={handleRegister}>
          <CardContent className="space-y-4">
            <div className="space-y-2 text-left">
              <Label htmlFor="email" className="font-semibold text-slate-700">Email</Label>
              <Input 
                id="email" 
                type="email" 
                placeholder="nama@email.com" 
                className="h-11 bg-white"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required 
              />
            </div>
            <div className="space-y-2 text-left">
              <Label htmlFor="password" className="font-semibold text-slate-700">Password</Label>
              <Input 
                id="password" 
                type="password" 
                placeholder="Minimal 6 karakter"
                className="h-11 bg-white"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required 
              />
            </div>

            {message && (
              <div className={`p-3 text-sm rounded-md ${message.includes("✅") ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}>
                {message}
              </div>
            )}
          </CardContent>
          
          <CardFooter className="flex flex-col space-y-4 pt-4">
            <Button type="submit" className="w-full text-md h-12 shadow-md" disabled={loading}>
              {loading ? "Memproses..." : "Daftar Sekarang"}
            </Button>
            <div className="text-sm text-center text-slate-600 mt-4">
              Sudah punya akun?{" "}
              <Link href="/login" className="font-bold text-slate-900 hover:underline">
                Masuk di sini
              </Link>
            </div>
          </CardFooter>
        </form>
      </Card>
    </div>
  )
}