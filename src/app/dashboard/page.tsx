"use client"

import { useEffect, useState } from "react"
import { supabase } from "@/lib/supabase"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ArrowDownRight, ArrowUpRight, Plus, Wallet, Activity, Trash2, Loader2, PieChart as PieChartIcon, AlertTriangle, ChevronLeft, ChevronRight, ArrowRight } from "lucide-react"
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip as RechartsTooltip, Legend } from "recharts"
import Link from "next/link"

interface Transaction {
  id: string
  description: string
  amount: number
  type: "income" | "expense"
  category: string
  created_at: string
}

const COLORS = ['#0f172a', '#334155', '#3b82f6', '#10b981', '#f59e0b', '#ef4444']

export default function DashboardPage() {
  const [isOpen, setIsOpen] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [isFetching, setIsFetching] = useState(true)
  const [isWarningDismissed, setIsWarningDismissed] = useState(false)

  const [transactions, setTransactions] = useState<Transaction[]>([])
  const [totalSaldo, setTotalSaldo] = useState(0)
  const [totalIncome, setTotalIncome] = useState(0)
  const [totalExpense, setTotalExpense] = useState(0)

  const [description, setDescription] = useState("")
  const [amount, setAmount] = useState("")
  const [type, setType] = useState("expense") 
  const [category, setCategory] = useState("")

  const [currentPage, setCurrentPage] = useState(1)
  const itemsPerPage = 5

  const formatRupiah = (angka: number) => {
    return new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", minimumFractionDigits: 0 }).format(angka)
  }

  const isToday = (dateString: string) => {
    const date = new Date(dateString)
    const today = new Date()
    return date.getDate() === today.getDate() &&
      date.getMonth() === today.getMonth() &&
      date.getFullYear() === today.getFullYear()
  }

  const ambilDataTransaksi = async () => {
    setIsFetching(true)
    const { data, error } = await supabase.from("transactions").select("*").order("created_at", { ascending: false })

    if (!error && data) {
      setTransactions(data as Transaction[])
      
      let incomeAllTime = 0
      let expenseAllTime = 0
      let incomeBulanIni = 0
      let expenseBulanIni = 0

      const sekarang = new Date()
      const bulanIni = sekarang.getMonth()
      const tahunIni = sekarang.getFullYear()

      data.forEach((item) => {
        const tanggalItem = new Date(item.created_at) 
        const isBulanIni = tanggalItem.getMonth() === bulanIni && tanggalItem.getFullYear() === tahunIni

        if (item.type === "income") {
          incomeAllTime += Number(item.amount) 
          if (isBulanIni) incomeBulanIni += Number(item.amount) 
        } else {
          expenseAllTime += Number(item.amount) 
          if (isBulanIni) expenseBulanIni += Number(item.amount) 
        }
      })

      setTotalSaldo(incomeAllTime - expenseAllTime)
      setTotalIncome(incomeBulanIni)
      setTotalExpense(expenseBulanIni)
      
      if (expenseBulanIni > incomeBulanIni) {
        setIsWarningDismissed(false)
      }
    }
    setIsFetching(false)
  }

  useEffect(() => {
    const muatData = async () => {
      await ambilDataTransaksi()
    }
    muatData()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const handleSimpanTransaksi = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    const { error } = await supabase.from("transactions").insert([{ description, amount: parseFloat(amount), type, category }])
    setIsLoading(false)

    if (error) {
      alert("❌ Gagal menyimpan data: " + error.message)
    } else {
      setIsOpen(false)
      setDescription("")
      setAmount("")
      setCategory("")
      setType("expense")
      setCurrentPage(1) 
      ambilDataTransaksi()
    }
  }

  const handleHapusTransaksi = async (id: string) => {
    if (confirm("Apakah Anda yakin ingin menghapus catatan transaksi ini?")) {
      const { error } = await supabase.from("transactions").delete().eq("id", id)
      if (!error) ambilDataTransaksi()
    }
  }

  const dataPengeluaran = transactions
    .filter((t) => {
      if (t.type !== "expense") return false
      const sekarang = new Date()
      const tanggalItem = new Date(t.created_at)
      return tanggalItem.getMonth() === sekarang.getMonth() && tanggalItem.getFullYear() === sekarang.getFullYear()
    })
    .reduce((acc: { name: string; value: number }[], curr) => {
      const existing = acc.find((item) => item.name === curr.category)
      if (existing) {
        existing.value += Number(curr.amount)
      } else {
        acc.push({ name: curr.category, value: Number(curr.amount) })
      }
      return acc
    }, [])

  const totalPages = Math.ceil(transactions.length / itemsPerPage)
  
  const activePage = (currentPage > totalPages && totalPages > 0) ? totalPages : currentPage
  
  const indexOfLastItem = activePage * itemsPerPage
  const indexOfFirstItem = indexOfLastItem - itemsPerPage
  const currentTransactions = transactions.slice(indexOfFirstItem, indexOfLastItem)

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      
      {!isFetching && totalExpense > totalIncome && !isWarningDismissed && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-md overflow-hidden animate-in zoom-in-95 duration-300 border border-slate-100">
            <div className="p-8 text-center flex flex-col items-center">
              <div className="w-20 h-20 bg-rose-50 text-rose-600 rounded-full flex items-center justify-center mb-6 shadow-sm border border-rose-100">
                <AlertTriangle className="w-10 h-10" />
              </div>
              <h3 className="text-2xl font-black text-slate-900 mb-3 tracking-tight">Peringatan Defisit!</h3>
              <p className="text-sm text-slate-600 mb-8 leading-relaxed font-medium">
                Total pengeluaran Anda bulan ini (<span className="font-bold text-rose-600">{formatRupiah(totalExpense)}</span>) telah melampaui total pemasukan Anda (<span className="font-bold text-slate-900">{formatRupiah(totalIncome)}</span>). Harap batasi pengeluaran Anda.
              </p>
              <Button 
                onClick={() => setIsWarningDismissed(true)} 
                className="w-full h-12 bg-rose-600 hover:bg-rose-700 text-white rounded-xl font-bold shadow-lg shadow-rose-600/20 transition-all hover:-translate-y-0.5"
              >
                Saya Mengerti
              </Button>
            </div>
          </div>
        </div>
      )}
      
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">Ringkasan Finansial</h1>
          <p className="text-slate-500 mt-1 font-medium">Pantau arus kas Anda bulan ini dengan lebih detail.</p>
        </div>
        
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
          <DialogTrigger asChild>
            <Button className="gap-2 shadow-sm transition-all h-11 px-6 bg-slate-950 hover:bg-slate-800 text-white rounded-xl font-bold">
              <Plus className="w-5 h-5" /> Catat Transaksi
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-md font-sans rounded-2xl">
            <DialogHeader>
              <DialogTitle>Catat Transaksi Baru</DialogTitle>
              <DialogDescription>Masukkan detail pemasukan atau pengeluaran Anda di sini.</DialogDescription>
            </DialogHeader>
            
            <form onSubmit={handleSimpanTransaksi} className="space-y-4 pt-4">
              <div className="space-y-2">
                <Label>Jenis Transaksi</Label>
                <Select value={type} onValueChange={setType} required>
                  <SelectTrigger className="h-11">
                    <SelectValue placeholder="Pilih jenis" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="expense">Pengeluaran (Uang Keluar)</SelectItem>
                    <SelectItem value="income">Pemasukan (Uang Masuk)</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Nominal (Rp)</Label>
                <Input type="number" placeholder="Contoh: 50000" className="h-11" value={amount} onChange={(e) => setAmount(e.target.value)} required />
              </div>

              <div className="space-y-2">
                <Label>Deskripsi Singkat</Label>
                <Input placeholder="Contoh: Makan siang, Beli aset..." className="h-11" value={description} onChange={(e) => setDescription(e.target.value)} required />
              </div>

              <div className="space-y-2">
                <Label>Kategori</Label>
                <Select value={category} onValueChange={setCategory} required>
                  <SelectTrigger className="h-11">
                    <SelectValue placeholder="Pilih kategori" />
                  </SelectTrigger>
                  <SelectContent>
                    {type === "expense" ? (
                      <>
                        <SelectItem value="Makanan">Makanan & Minuman</SelectItem>
                        <SelectItem value="Transportasi">Transportasi</SelectItem>
                        <SelectItem value="Kesehatan">Kesehatan & Kebugaran</SelectItem>
                        <SelectItem value="Hiburan">Hiburan & Game</SelectItem>
                        <SelectItem value="Lainnya">Lainnya</SelectItem>
                      </>
                    ) : (
                      <>
                        <SelectItem value="Gaji">Gaji / Upah</SelectItem>
                        <SelectItem value="Bisnis">Bisnis / Afiliasi</SelectItem>
                        <SelectItem value="Investasi">Hasil Investasi</SelectItem>
                        <SelectItem value="Lainnya">Lainnya</SelectItem>
                      </>
                    )}
                  </SelectContent>
                </Select>
              </div>
              <Button type="submit" className="w-full h-11 mt-4 bg-slate-950 hover:bg-slate-800 text-white rounded-xl font-bold" disabled={isLoading}>
                {isLoading ? "Menyimpan Data..." : "Simpan Transaksi"}
              </Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {!isFetching && totalExpense > totalIncome && (
        <div className="p-4 bg-rose-50 border border-rose-200 rounded-2xl flex items-start gap-3.5 text-rose-950 animate-in fade-in slide-in-from-top-3 duration-500 shadow-sm">
          <div className="p-2 bg-rose-100 rounded-xl text-rose-600 mt-0.5 shadow-sm">
            <AlertTriangle className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-bold text-sm text-slate-900">Defisit Anggaran Terdeteksi!</h3>
            <p className="text-xs text-slate-600 mt-1 leading-relaxed font-medium">
              Total pengeluaran Anda bulan ini (<span className="font-bold text-rose-600">{formatRupiah(totalExpense)}</span>) melampaui pemasukan. Harap batasi pengeluaran non-esensial untuk menjaga stabilitas kas Anda.
            </p>
          </div>
        </div>
      )}

      <div className="grid gap-6 md:grid-cols-3">
        <Card className="bg-slate-950 text-white border-transparent shadow-md rounded-2xl relative overflow-hidden group">
          <div className="absolute right-0 top-0 w-32 h-32 bg-slate-800 rounded-full blur-3xl opacity-50 group-hover:bg-blue-500/20 transition-colors duration-700"></div>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 relative z-10">
            <CardTitle className="text-sm font-bold text-slate-300 uppercase tracking-wider">Total Saldo</CardTitle>
            <div className="p-2 bg-slate-800/80 rounded-xl">
              <Wallet className="h-5 w-5 text-slate-300" />
            </div>
          </CardHeader>
          <CardContent className="relative z-10">
            <div className="text-4xl font-extrabold tracking-tight">
              {isFetching ? "..." : formatRupiah(totalSaldo)}
            </div>
            <p className="text-sm text-slate-400 mt-3 flex items-center gap-1.5 font-medium">
              <Activity className="w-4 h-4" /> Sisa uang Anda saat ini
            </p>
          </CardContent>
        </Card>

        <Card className="border-slate-200 shadow-sm bg-white rounded-2xl group hover:shadow-md transition-all">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-bold text-slate-600 uppercase tracking-wider">Pemasukan (Bulan Ini)</CardTitle>
            <div className="p-2 bg-emerald-50 rounded-xl text-emerald-600 group-hover:bg-emerald-100 transition-colors">
              <ArrowDownRight className="h-5 w-5" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-extrabold text-slate-900 tracking-tight">
              {isFetching ? "..." : formatRupiah(totalIncome)}
            </div>
          </CardContent>
        </Card>

        <Card className="border-slate-200 shadow-sm bg-white rounded-2xl group hover:shadow-md transition-all">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-bold text-slate-600 uppercase tracking-wider">Pengeluaran (Bulan Ini)</CardTitle>
            <div className="p-2 bg-rose-50 rounded-xl text-rose-600 group-hover:bg-rose-100 transition-colors">
              <ArrowUpRight className="h-5 w-5" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-extrabold text-slate-900 tracking-tight">
              {isFetching ? "..." : formatRupiah(totalExpense)}
            </div>
          </CardContent>
        </Card>
      </div>
      
      <div className="grid gap-6 lg:grid-cols-3 mt-8">
        <Card className="border-slate-200 shadow-sm bg-white lg:col-span-1 rounded-2xl">
          <CardHeader className="pb-2">
            <CardTitle className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <PieChartIcon className="w-5 h-5 text-slate-500" /> Analisis Pengeluaran
            </CardTitle>
          </CardHeader>
          <CardContent>
            {dataPengeluaran.length > 0 ? (
              <div className="h-[300px] w-full mt-4 text-xs font-medium">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={dataPengeluaran}
                      cx="50%"
                      cy="50%"
                      innerRadius={50}
                      outerRadius={75}
                      paddingAngle={5}
                      dataKey="value"
                      label={({ percent = 0 }) => `${(percent * 100).toFixed(0)}%`}
                      labelLine={true} 
                    >
                      {dataPengeluaran.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <RechartsTooltip formatter={(value) => formatRupiah(Number(value))} />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            ) : (
              <div className="h-[300px] flex items-center justify-center text-slate-400 text-sm font-medium">
                Belum ada data pengeluaran bulan ini.
              </div>
            )}
          </CardContent>
        </Card>

        <Card className="border-slate-200 shadow-sm bg-white lg:col-span-2 rounded-2xl flex flex-col">
          <CardHeader className="pb-4 border-b border-slate-100 flex flex-row items-center justify-between">
            <CardTitle className="text-lg font-bold text-slate-900">Transaksi Terbaru</CardTitle>
            <Link href="/dashboard/transactions">
              <Button variant="ghost" size="sm" className="text-blue-600 hover:bg-blue-50 hover:text-blue-700 h-8 px-3 text-xs font-bold rounded-lg transition-colors">
                Lihat Semua <ArrowRight className="w-3 h-3 ml-1.5" />
              </Button>
            </Link>
          </CardHeader>
          
          <div className="overflow-x-auto flex-1">
            <table className="w-full text-sm text-left">
              <thead className="text-xs text-slate-500 uppercase bg-slate-50 sticky top-0 z-10 border-b border-slate-100">
                <tr>
                  <th className="px-6 py-4 font-bold">Deskripsi</th>
                  <th className="px-6 py-4 font-bold">Kategori</th>
                  <th className="px-6 py-4 font-bold text-right">Nominal</th>
                  <th className="px-6 py-4 text-center w-20">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {isFetching ? (
                  <tr>
                    <td colSpan={4} className="px-6 py-10 text-center text-slate-500">
                      <div className="flex items-center justify-center gap-2 font-medium">
                        <Loader2 className="w-5 h-5 animate-spin" /> Memuat...
                      </div>
                    </td>
                  </tr>
                ) : transactions.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="px-6 py-16 text-center text-slate-500 font-medium">
                      Belum ada transaksi tercatat.
                    </td>
                  </tr>
                ) : (
                  currentTransactions.map((transaksi) => (
                    <tr key={transaksi.id} className="hover:bg-slate-50/80 transition-colors group">
                      <td className="px-6 py-4 font-medium text-slate-900 flex items-center gap-3">
                        <div className={`p-2 rounded-xl ${transaksi.type === 'income' ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'}`}>
                          {transaksi.type === 'income' ? <ArrowDownRight className="w-4 h-4" /> : <ArrowUpRight className="w-4 h-4" />}
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="truncate max-w-[150px] sm:max-w-[200px]">{transaksi.description}</div>
                          {isToday(transaksi.created_at) && (
                            <span className="px-2 py-0.5 rounded-full bg-blue-50 text-blue-600 text-[10px] font-bold uppercase tracking-wider border border-blue-100 hidden sm:inline-block">
                              Baru
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="px-6 py-4 text-slate-500 font-medium">{transaksi.category}</td>
                      <td className={`px-6 py-4 font-black text-right tracking-tight whitespace-nowrap ${transaksi.type === 'income' ? 'text-emerald-600' : 'text-slate-900'}`}>
                        {transaksi.type === 'income' ? "+ " : "- "} {formatRupiah(transaksi.amount)}
                      </td>
                      <td className="px-6 py-4 text-center">
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-400 opacity-0 group-hover:opacity-100 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-all" onClick={() => handleHapusTransaksi(transaksi.id)}>
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {transactions.length > 0 && totalPages > 1 && (
            <div className="flex items-center justify-between px-6 py-4 border-t border-slate-100 bg-slate-50/50 rounded-b-2xl">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                disabled={activePage <= 1}
                className="h-8 rounded-lg text-xs font-bold text-slate-600 border-slate-200 hover:bg-white shadow-sm transition-colors"
              >
                <ChevronLeft className="w-4 h-4 mr-1" /> Sebelumnya
              </Button>
              <span className="text-xs font-bold text-slate-500">
                Hal {activePage} / {totalPages}
              </span>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                disabled={activePage >= totalPages}
                className="h-8 rounded-lg text-xs font-bold text-slate-600 border-slate-200 hover:bg-white shadow-sm transition-colors"
              >
                Selanjutnya <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            </div>
          )}

        </Card>
      </div>
    </div>
  )
}