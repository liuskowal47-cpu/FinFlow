"use client"

import { useEffect, useState } from "react"
import { supabase } from "@/lib/supabase"
import { Card, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Skeleton } from "@/components/ui/skeleton"
import { ArrowDownRight, ArrowUpRight, Trash2, Receipt, Search, Wallet } from "lucide-react"

interface Transaction {
  id: string
  description: string
  amount: number
  type: "income" | "expense"
  category: string
  created_at: string
}

export default function TransactionsPage() {
  const [transactions, setTransactions] = useState<Transaction[]>([])
  const [isFetching, setIsFetching] = useState(true)
  const [searchQuery, setSearchQuery] = useState("")

  const formatRupiah = (angka: number) => {
    return new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", minimumFractionDigits: 0 }).format(angka)
  }

  const ambilDataTransaksi = async () => {
    setIsFetching(true)
    const { data, error } = await supabase
      .from("transactions")
      .select("*")
      .order("created_at", { ascending: false })

    if (!error && data) {
      setTransactions(data as Transaction[])
    }
    setIsFetching(false)
  }

  useEffect(() => {
    const muatDataAwal = async () => {
      await ambilDataTransaksi()
    }
    muatDataAwal()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const handleHapusTransaksi = async (id: string) => {
    if (confirm("Hapus catatan transaksi ini secara permanen?")) {
      const { error } = await supabase.from("transactions").delete().eq("id", id)
      if (!error) ambilDataTransaksi()
    }
  }

  const filteredTransactions = transactions.filter((t) =>
    t.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
    t.category.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-10">
      
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-slate-100 text-slate-700 rounded-xl">
            <Receipt className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-2xl font-extrabold tracking-tight text-slate-900">Semua Transaksi</h1>
            <p className="text-slate-500 text-sm mt-1 font-medium">Buku besar seluruh riwayat finansial Anda.</p>
          </div>
        </div>
        
        <div className="relative w-full md:w-72">
          <Search className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
          <Input 
            placeholder="Cari transaksi atau kategori..." 
            className="pl-9 h-10 bg-slate-50 border-slate-200 rounded-xl font-medium"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      <Card className="border-slate-200 shadow-sm bg-white rounded-2xl flex flex-col min-h-[500px]">
        <CardHeader className="pb-4 border-b border-slate-100 flex flex-row items-center justify-between">
          <CardTitle className="text-lg font-bold text-slate-900">Daftar Transaksi</CardTitle>
          <Badge variant="secondary" className="bg-slate-100 text-slate-600 rounded-lg">{filteredTransactions.length} Data</Badge>
        </CardHeader>
        
        <div className="overflow-x-auto flex-1">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-slate-500 uppercase bg-slate-50/80 backdrop-blur-sm border-b border-slate-100">
              <tr>
                <th className="px-6 py-4 font-bold tracking-wider">Tanggal & Waktu</th>
                <th className="px-6 py-4 font-bold tracking-wider">Deskripsi</th>
                <th className="px-6 py-4 font-bold tracking-wider">Kategori</th>
                <th className="px-6 py-4 font-bold tracking-wider text-right">Nominal</th>
                <th className="px-6 py-4 text-center w-16">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {isFetching ? (
                Array.from({ length: 6 }).map((_, i) => (
                  <tr key={i}>
                    <td className="px-6 py-5"><Skeleton className="h-4 w-24" /></td>
                    <td className="px-6 py-5"><div className="flex gap-3"><Skeleton className="h-8 w-8 rounded-xl" /><Skeleton className="h-4 w-32 mt-2" /></div></td>
                    <td className="px-6 py-5"><Skeleton className="h-6 w-24 rounded-full" /></td>
                    <td className="px-6 py-5 text-right"><Skeleton className="h-5 w-24 ml-auto" /></td>
                    <td className="px-6 py-5"><Skeleton className="h-8 w-8 rounded-md mx-auto" /></td>
                  </tr>
                ))
              ) : filteredTransactions.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-6 py-32 text-center text-slate-500">
                    <Wallet className="w-12 h-12 text-slate-200 mx-auto mb-3" />
                    <p className="font-medium text-slate-600">
                      {searchQuery ? "Tidak ada transaksi yang cocok dengan pencarian Anda." : "Belum ada transaksi tercatat."}
                    </p>
                  </td>
                </tr>
              ) : (
                filteredTransactions.map((transaksi) => (
                  <tr key={transaksi.id} className="hover:bg-slate-50/80 transition-colors group">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <p className="font-medium text-slate-900">
                        {new Date(transaksi.created_at).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" })}
                      </p>
                      <p className="text-xs text-slate-400 mt-0.5 font-medium">
                        {new Date(transaksi.created_at).toLocaleTimeString("id-ID", { hour: '2-digit', minute: '2-digit' })} WIB
                      </p>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className={`p-2 rounded-xl ${transaksi.type === 'income' ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'}`}>
                          {transaksi.type === 'income' ? <ArrowDownRight className="w-4 h-4" /> : <ArrowUpRight className="w-4 h-4" />}
                        </div>
                        <span className="font-bold text-slate-900">{transaksi.description}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <Badge variant="outline" className="text-slate-600 border-slate-200 bg-white font-medium">
                        {transaksi.category}
                      </Badge>
                    </td>
                    <td className={`px-6 py-4 font-black text-right whitespace-nowrap tracking-tight ${transaksi.type === 'income' ? 'text-emerald-600' : 'text-slate-900'}`}>
                      {transaksi.type === 'income' ? "+" : "-"} {formatRupiah(transaksi.amount)}
                    </td>
                    <td className="px-6 py-4 text-center">
                      <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-400 opacity-0 group-hover:opacity-100 hover:text-rose-600 hover:bg-rose-50 transition-all rounded-lg" onClick={() => handleHapusTransaksi(transaksi.id)}>
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  )
}