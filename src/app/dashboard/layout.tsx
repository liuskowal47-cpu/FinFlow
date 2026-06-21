"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { supabase } from "@/lib/supabase"
import { Button } from "@/components/ui/button"
import { LayoutDashboard, LogOut, Receipt, Wallet } from "lucide-react"
import Link from "next/link"

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const cekSesi = async () => {
      const { data: { session } } = await supabase.auth.getSession()
      
      if (!session) {
        router.push("/login") 
      } else {
        setIsLoading(false) 
      }
    }
    cekSesi()
  }, [router])

  const handleLogout = async () => {
    await supabase.auth.signOut()
    router.push("/login")
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 text-slate-500">
        <div className="flex flex-col items-center gap-4">
          <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
          <p className="font-medium text-sm">Memeriksa akses keamanan...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex bg-slate-50 font-sans overflow-hidden">
      
      <aside className="w-64 bg-white border-r border-slate-200 hidden md:flex flex-col z-20">
        <div className="p-6 border-b border-slate-200">
          <Link href="/dashboard" className="font-extrabold text-2xl tracking-tighter flex items-center gap-2.5 hover:opacity-75 transition-opacity cursor-pointer">
            <div className="w-8 h-8 bg-gradient-to-br from-slate-800 to-slate-950 rounded-lg flex items-center justify-center shadow-lg shadow-slate-900/20">
              <Wallet className="w-4 h-4 text-white" />
            </div>
            <div><span className="text-slate-900">Fin</span><span className="text-blue-600">Flow.</span></div>
          </Link>
        </div>
        
        <nav className="flex-1 p-4 space-y-2">
          <Link href="/dashboard" className="block">
            <Button variant="ghost" className="w-full justify-start gap-3 text-slate-600 hover:text-blue-600 hover:bg-slate-50 font-medium">
              <LayoutDashboard className="w-4 h-4" />
              Ringkasan
            </Button>
          </Link>
          <Link href="/dashboard/transactions" className="block">
            <Button variant="ghost" className="w-full justify-start gap-3 text-slate-600 hover:text-blue-600 hover:bg-slate-50 font-medium">
              <Receipt className="w-4 h-4" />
              Transaksi
            </Button>
          </Link>
        </nav>
        
        <div className="p-4 border-t border-slate-200">
          <Button 
            variant="ghost" 
            className="w-full justify-start gap-3 text-rose-600 hover:bg-rose-50 hover:text-rose-700 font-medium" 
            onClick={handleLogout}
          >
            <LogOut className="w-4 h-4" />
            Keluar
          </Button>
        </div>
      </aside>

      <main className="flex-1 flex flex-col h-screen overflow-hidden relative">
        
        <header className="md:hidden bg-white p-4 border-b border-slate-200 flex justify-between items-center z-20">
           <Link href="/dashboard" className="font-extrabold text-xl tracking-tighter flex items-center gap-2 hover:opacity-75 transition-opacity cursor-pointer">
            <div className="w-7 h-7 bg-gradient-to-br from-slate-800 to-slate-950 rounded-md flex items-center justify-center shadow-sm">
              <Wallet className="w-3.5 h-3.5 text-white" />
            </div>
            <div><span className="text-slate-900">Fin</span><span className="text-blue-600">Flow.</span></div>
          </Link>
          <Button variant="ghost" size="icon" onClick={handleLogout}>
            <LogOut className="w-5 h-5 text-rose-500" />
          </Button>
        </header>

        <div className="p-4 md:p-8 flex-1 overflow-y-auto w-full">
          {children}
        </div>
        
      </main>
    </div>
  )
}