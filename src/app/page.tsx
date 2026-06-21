import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Wallet, ShieldCheck, ArrowRight, Zap, BarChart3, Globe } from "lucide-react"

export default function LandingPage() {
  return (
    <div className="min-h-screen font-sans selection:bg-teal-200 relative overflow-hidden bg-slate-50">
      
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
        <div className="absolute -top-[20%] -left-[10%] w-[70%] h-[60%] bg-teal-300/40 blur-[140px] rounded-[100%] mix-blend-multiply transform rotate-12 opacity-80"></div>
        <div className="absolute top-[10%] -right-[10%] w-[60%] h-[70%] bg-cyan-300/40 blur-[140px] rounded-[100%] mix-blend-multiply transform -rotate-12 opacity-80"></div>
        <div className="absolute -bottom-[20%] left-[10%] w-[80%] h-[60%] bg-indigo-300/40 blur-[140px] rounded-[100%] mix-blend-multiply opacity-80"></div>
        <div className="absolute top-[30%] left-[30%] w-[40%] h-[50%] bg-emerald-200/40 blur-[120px] rounded-[100%] mix-blend-multiply opacity-60"></div>
      </div>

      <header className="sticky top-0 z-50 bg-white/40 backdrop-blur-xl border-b border-white/50 shadow-sm">
        <div className="px-6 py-4 flex justify-between items-center max-w-6xl mx-auto">
          <div className="font-extrabold text-2xl tracking-tighter flex items-center gap-2.5">
            <div className="w-8 h-8 bg-gradient-to-br from-slate-800 to-slate-950 rounded-lg flex items-center justify-center shadow-lg shadow-slate-900/20">
              <Wallet className="w-4 h-4 text-white" />
            </div>
            <div><span className="text-slate-900">Fin</span><span className="text-blue-600">Flow.</span></div>
          </div>

          <div className="flex items-center gap-3">
            <Link href="/login" className="hidden sm:block">
              <Button variant="ghost" className="text-slate-700 hover:text-teal-700 font-bold hover:bg-white/50 rounded-xl transition-colors">
                Masuk
              </Button>
            </Link>
            <Link href="/login">
              <Button className="bg-slate-950 hover:bg-slate-800 text-white rounded-xl px-6 font-bold shadow-lg shadow-slate-900/20 transition-all hover:-translate-y-0.5">
                Mulai Gratis
              </Button>
            </Link>
          </div>
        </div>
      </header>

      <section className="max-w-6xl mx-auto px-6 pt-32 pb-24 text-center flex flex-col items-center relative z-10">
        <h1 className="text-5xl md:text-7xl font-black text-slate-900 tracking-tighter max-w-5xl leading-[1.1]">
          Pegang Kendali Atas <br className="hidden md:block" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-600 via-indigo-600 to-cyan-500">
            Arus Kas Anda.
          </span>
        </h1>
        
        <p className="mt-8 text-lg md:text-xl text-slate-700 max-w-2xl leading-relaxed font-medium">
          Ubah cara Anda melihat uang. FinFlow memberikan analitik instan, pencatatan secepat kilat, dan ketenangan pikiran untuk masa depan finansial Anda.
        </p>
        
        <div className="mt-12 flex w-full sm:w-auto justify-center">
          <Link href="/login" className="w-full sm:w-auto">
            <Button className="w-full sm:w-auto bg-slate-950 hover:bg-slate-800 text-white h-14 px-8 rounded-2xl font-bold gap-2 text-base shadow-xl shadow-slate-900/20 transition-all hover:-translate-y-1 hover:shadow-2xl hover:shadow-teal-500/20">
              Buat Akun Gratis <ArrowRight className="w-4.5 h-4.5" />
            </Button>
          </Link>
        </div>
      </section>

      <section className="border-y border-white/50 bg-white/20 backdrop-blur-md relative z-10">
        <div className="max-w-6xl mx-auto px-6 py-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-x divide-slate-300/40">
            <div>
              <p className="text-4xl font-black text-slate-900">10k+</p>
              <p className="text-sm text-slate-700 font-bold mt-1.5">Pengguna Aktif</p>
            </div>
            <div>
              <p className="text-4xl font-black text-slate-900">Rp 50M+</p>
              <p className="text-sm text-slate-700 font-bold mt-1.5">Transaksi Dicatat</p>
            </div>
            <div>
              <p className="text-4xl font-black text-slate-900">99.9%</p>
              <p className="text-sm text-slate-700 font-bold mt-1.5">Uptime Server</p>
            </div>
            <div>
              <p className="text-4xl font-black text-slate-900">4.9/5</p>
              <p className="text-sm text-slate-700 font-bold mt-1.5">Rating Kepuasan</p>
            </div>
          </div>
        </div>
      </section>

      <section id="fitur" className="max-w-6xl mx-auto px-6 py-24 flex-1 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-black text-slate-900 tracking-tight">Semua yang Anda butuhkan.</h2>
          <p className="text-slate-700 mt-4 text-lg font-medium">Didesain untuk kecepatan dan akurasi tinggi.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <Card className="bg-white/50 backdrop-blur-xl border-white shadow-xl shadow-teal-900/5 rounded-3xl md:col-span-2 overflow-hidden group hover:bg-white/70 transition-colors duration-500">
            <CardHeader className="pb-2">
              <div className="w-14 h-14 bg-gradient-to-br from-teal-500 to-indigo-600 rounded-2xl flex items-center justify-center mb-4 shadow-lg shadow-teal-500/30">
                <BarChart3 className="w-7 h-7 text-white" />
              </div>
              <CardTitle className="text-2xl font-black text-slate-900">Analitik Kelas Eksekutif</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-slate-700 text-base max-w-md font-medium leading-relaxed">
                Grafik donat otomatis dan ringkasan bulanan yang membantu Anda melihat kebocoran anggaran sebelum terjadi.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-white/50 backdrop-blur-xl border-white shadow-xl shadow-teal-900/5 rounded-3xl group hover:bg-white/70 transition-colors duration-500">
            <CardHeader className="pb-2">
              <div className="w-12 h-12 bg-emerald-100/80 rounded-xl flex items-center justify-center mb-2">
                <Zap className="w-6 h-6 text-emerald-600" />
              </div>
              <CardTitle className="text-lg font-bold text-slate-900">Input Sekilat Kilat</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-slate-700 text-sm font-medium leading-relaxed">
                Antarmuka bebas gangguan yang memungkinkan Anda mencatat transaksi di kasir dalam hitungan detik.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-white/50 backdrop-blur-xl border-white shadow-xl shadow-teal-900/5 rounded-3xl group hover:bg-white/70 transition-colors duration-500">
            <CardHeader className="pb-2">
              <div className="w-12 h-12 bg-indigo-100/80 rounded-xl flex items-center justify-center mb-2">
                <Globe className="w-6 h-6 text-indigo-600" />
              </div>
              <CardTitle className="text-lg font-bold text-slate-900">Sinkronisasi Cloud</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-slate-700 text-sm font-medium leading-relaxed">
                Akses buku kas Anda dari laptop, tablet, atau smartphone di mana saja dan kapan saja.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-slate-950 border-slate-800 shadow-2xl rounded-3xl md:col-span-2 overflow-hidden text-white relative group">
            <div className="absolute right-0 top-0 w-64 h-64 bg-teal-500/10 rounded-full blur-3xl opacity-50 group-hover:bg-teal-500/20 transition-colors duration-700"></div>
            <CardHeader className="pb-2 relative z-10">
              <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center mb-4 border border-white/10 backdrop-blur-sm">
                <ShieldCheck className="w-7 h-7 text-slate-200" />
              </div>
              <CardTitle className="text-2xl font-black">Keamanan Tingkat Bank</CardTitle>
            </CardHeader>
            <CardContent className="relative z-10">
              <p className="text-slate-400 text-base max-w-md font-medium leading-relaxed">
                Didukung oleh arsitektur Supabase. Data finansial Anda dienkripsi dengan standar industri tertinggi (Row Level Security).
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      <footer className="bg-white/40 backdrop-blur-xl pt-16 pb-8 border-t border-white/50 mt-auto relative z-10">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-y-12 gap-x-8 mb-12">
          
          <div className="sm:col-span-2">
            <div className="font-extrabold text-2xl tracking-tighter flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 bg-gradient-to-br from-slate-800 to-slate-950 rounded-lg flex items-center justify-center">
                <Wallet className="w-4 h-4 text-white" />
              </div>
              <div><span className="text-slate-900">Fin</span><span className="text-blue-600">Flow.</span></div>
            </div>
            <p className="text-slate-600 text-sm max-w-sm font-medium leading-relaxed">
              Membangun literasi finansial melalui teknologi yang intuitif. Catat, pantau, dan capai kebebasan finansial Anda bersama kami.
            </p>
          </div>
          
          <div>
            <h4 className="font-bold text-slate-900 mb-5">Produk</h4>
            <ul className="space-y-1.5 text-sm text-slate-600 font-medium">
              <li><Link href="#fitur" className="block py-1 hover:text-teal-600 transition-colors">Fitur</Link></li>
              <li><Link href="#cara-kerja" className="block py-1 hover:text-teal-600 transition-colors">Cara Kerja</Link></li>
              <li><Link href="#" className="block py-1 hover:text-teal-600 transition-colors">Keamanan</Link></li>
              <li><Link href="#" className="block py-1 hover:text-teal-600 transition-colors">Pembaruan</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold text-slate-900 mb-5">Perusahaan</h4>
            <ul className="space-y-1.5 text-sm text-slate-600 font-medium">
              <li><Link href="#" className="block py-1 hover:text-teal-600 transition-colors">Tentang Kami</Link></li>
              <li><Link href="#" className="block py-1 hover:text-teal-600 transition-colors">Karir</Link></li>
              <li><Link href="#" className="block py-1 hover:text-teal-600 transition-colors">Hubungi Kami</Link></li>
              <li><Link href="#" className="block py-1 hover:text-teal-600 transition-colors">Privasi & Ketentuan</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="max-w-6xl mx-auto px-6 pt-8 border-t border-slate-200/50 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm font-medium text-slate-500">
            &copy; {new Date().getFullYear()} FinFlow Inc. Hak cipta dilindungi.
          </p>
          <div className="flex gap-5 text-slate-500">
            <Globe className="w-5 h-5 hover:text-slate-900 cursor-pointer transition-colors" />
          </div>
        </div>
      </footer>
      
    </div>
  )
}