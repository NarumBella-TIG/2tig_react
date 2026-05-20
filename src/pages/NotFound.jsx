export default function NotFound() {
  return (
    <div className="fixed inset-0 z-[9999] bg-slate-50 flex items-center justify-center p-4">
      {/* Container Utama (Card) */}
      <div className="max-w-4xl w-full bg-white rounded-3xl shadow-2xl shadow-indigo-100 overflow-hidden flex flex-col md:flex-row border border-slate-100">
        
        {/* Sisi Kiri: Teks */}
        <div className="flex-1 p-10 md:p-16 flex flex-col justify-center">
          <p className="text-indigo-600 font-bold tracking-widest uppercase text-sm mb-2">
            Error 404
          </p>
          <h1 className="text-5xl md:text-7xl font-black text-slate-900 mb-4">
            Uh oh!
          </h1>
          <p className="text-lg text-slate-500 mb-8 leading-relaxed">
            Halaman yang kamu cari tidak ditemukan atau mungkin sudah pindah alamat.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="/"
              className="flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-4 px-8 rounded-2xl transition-all shadow-lg shadow-indigo-200 active:scale-95"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
              </svg>
              Kembali ke Beranda
            </a>
          </div>

          {/* Search Box Simpel di bawah */}
          <div className="mt-10 pt-8 border-t border-slate-100">
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3">
                <svg className="h-5 w-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </span>
              <input 
                type="text" 
                placeholder="Cari halaman lain..." 
                className="block w-full pl-10 pr-3 py-3 border border-slate-200 rounded-xl leading-5 bg-slate-50 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all text-sm"
              />
            </div>
          </div>
        </div>

        {/* Sisi Kanan: Visual/Ilustrasi (Opsional) */}
        <div className="hidden md:flex flex-1 bg-indigo-50 items-center justify-center p-12 relative overflow-hidden">
          {/* Ornamen Abstrak */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-200 rounded-full -mr-16 -mt-16 opacity-50"></div>
          <div className="absolute bottom-0 left-0 w-24 h-24 bg-indigo-300 rounded-full -ml-12 -mb-12 opacity-30"></div>
          
          <div className="text-center relative">
             {/* Angka 404 Besar Samar di Background */}
            <span className="text-[180px] font-black text-indigo-100 leading-none select-none">
              404
            </span>
            {/* Kamu bisa ganti icon ini dengan <img> jika ada ilustrasi */}
            <div className="absolute inset-0 flex items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-40 w-40 text-indigo-600 drop-shadow-2xl" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}