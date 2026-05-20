import frameworkData from "./framework.json";
import { useState } from "react";

export default function FrameworkListSearchFilter() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedTag, setSelectedTag] = useState("");

  const _searchTerm = searchTerm.toLowerCase();
  const filteredFrameworks = frameworkData.filter((framework) => {
    const matchesSearch =
      framework.name.toLowerCase().includes(_searchTerm) ||
      framework.description.toLowerCase().includes(_searchTerm);
    const matchesTag = selectedTag ? framework.tags.includes(selectedTag) : true;
    return matchesSearch && matchesTag;
  });

  const allTags = [...new Set(frameworkData.flatMap((f) => f.tags))];

  return (
    // Menggunakan bg-linear-to-br (Saran terbaru Tailwind untuk menggantikan bg-gradient-to-br)
    <div className="min-h-screen bg-slate-50 bg-linear-to-br from-blue-50 via-white to-emerald-50 p-4 md:p-10 text-slate-900">
      <div className="mx-auto max-w-6xl">
        
        <header className="mb-12 text-center">
          <h1 className="mb-3 text-5xl font-black tracking-tighter">
            {/* Menggunakan bg-linear-to-r sebagai pengganti bg-gradient-to-r */}
            <span className="bg-linear-to-r from-blue-600 to-emerald-500 bg-clip-text text-transparent">
              Eksplorasi Framework
            </span>
          </h1>
          <p className="text-lg font-medium text-slate-500">
            Katalog teknologi modern untuk pengembang masa depan.
          </p>
        </header>

        <div className="mb-10 flex flex-col gap-4 md:flex-row">
          <div className="relative flex-1">
            <input
              type="text"
              placeholder="Cari nama atau deskripsi..."
              className="w-full rounded-2xl border border-slate-200 bg-white px-5 py-4 pl-12 shadow-sm outline-none transition-all focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <span className="absolute left-4 top-1/2 -translate-y-1/2 opacity-30">🔍</span>
          </div>
          
          <select
            value={selectedTag}
            onChange={(e) => setSelectedTag(e.target.value)}
            className="rounded-2xl border border-slate-200 bg-white px-5 py-4 font-bold text-emerald-600 shadow-sm outline-none transition-all focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 md:w-64"
          >
            <option value="">Semua Kategori</option>
            {allTags.map((tag) => (
              <option key={tag} value={tag}>{tag}</option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {filteredFrameworks.map((item, index) => {
            const isEven = index % 2 === 0;

            return (
              <article
                key={item.id}
                className={`group relative flex flex-col rounded-[2.5rem] border border-white bg-white p-8 shadow-xl transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl ${
                  isEven ? "hover:shadow-blue-500/10" : "hover:shadow-emerald-500/10"
                }`}
              >
                <div className={`absolute -right-2 -top-2 rounded-xl px-4 py-1.5 text-xs font-black uppercase tracking-widest text-white shadow-lg ${
                  isEven ? "bg-blue-600 shadow-blue-500/20" : "bg-emerald-600 shadow-emerald-500/20"
                }`}>
                  {item.details.releaseYear}
                </div>

                <div className="mb-4 flex items-center justify-between">
                  <h2 className={`text-2xl font-black ${isEven ? "text-blue-700" : "text-emerald-700"}`}>
                    {item.name}
                  </h2>
                </div>

                <p className="mb-6 line-clamp-3 text-sm leading-relaxed text-slate-600">
                  {item.description}
                </p>

                <div className="mb-6 flex flex-wrap gap-2">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className={`rounded-lg border px-2.5 py-1 text-[10px] font-bold uppercase ${
                        isEven 
                        ? "border-blue-100 bg-blue-50 text-blue-600" 
                        : "border-emerald-100 bg-emerald-50 text-emerald-600"
                      }`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="mt-auto flex flex-col gap-4">
                  <div className="flex items-center gap-3 rounded-2xl bg-slate-50 p-3">
                    <div className={`flex h-8 w-8 items-center justify-center rounded-full font-bold text-white ${
                      isEven ? "bg-blue-500" : "bg-emerald-500"
                    }`}>
                      {item.details.developer.charAt(0)}
                    </div>
                    <span className="text-xs font-bold text-slate-700">{item.details.developer}</span>
                  </div>

                  <a
                    href={item.details.officialWebsite}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center justify-center gap-2 rounded-xl py-3.5 text-sm font-black text-white transition-all active:scale-95 ${
                      isEven ? "bg-blue-600 hover:bg-blue-700 shadow-blue-500/20" : "bg-emerald-600 hover:bg-emerald-700 shadow-emerald-500/20"
                    }`}
                  >
                    KUNJUNGI SITUS
                    <span>→</span>
                  </a>
                </div>
              </article>
            );
          })}
        </div>

        {filteredFrameworks.length === 0 && (
          <div className="mt-20 flex flex-col items-center justify-center rounded-[3rem] border-2 border-dashed border-slate-200 py-20 bg-white/50 backdrop-blur-sm">
            <span className="mb-4 text-6xl">🔭</span>
            <p className="text-xl font-bold text-slate-400">Tidak ada hasil yang ditemukan...</p>
          </div>
        )}
      </div>
    </div>
  );
}