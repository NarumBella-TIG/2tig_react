import React from "react";

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-white pt-24 pb-10">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-14">
          {/* Kolom 1: Brand & Social Media */}
          <div>
            <h2 className="text-4xl font-extrabold">
              Sedap<span className="text-green-500">.</span>
            </h2>
            <p className="text-slate-400 mt-6 leading-relaxed">
              Bringing delicious and healthy meals to your doorstep everyday.
            </p>
            {/* Tautan Sosial Media */}
            <div className="flex gap-4 mt-8">
              <a
                href="#"
                className="bg-slate-900 p-3 rounded-full hover:bg-green-500 transition"
              >
                IG
              </a>
              <a
                href="#"
                className="bg-slate-900 p-3 rounded-full hover:bg-green-500 transition"
              >
                FB
              </a>
              <a
                href="#"
                className="bg-slate-900 p-3 rounded-full hover:bg-green-500 transition"
              >
                TW
              </a>
            </div>
          </div>

          {/* Kolom 2: Navigasi */}
          <div>
            <h3 className="font-bold text-lg mb-6">Company</h3>
            <ul className="space-y-4 text-slate-400">
              <li>About Us</li>
              <li>Careers</li>
              <li>Blog</li>
            </ul>
          </div>

          {/* Kolom 3: Informasi Kontak */}
          <div>
            <h3 className="font-bold text-lg mb-6">Contact Us</h3>
            <ul className="space-y-4 text-slate-400">
              <li>📍 Jl. Kuliner No. 123, Riau</li>
              <li>📧 support@sedap.com</li>
              <li>📞 +62 812-3456-7890</li>
            </ul>
          </div>

          {/* Kolom 4: Partner Logos */}
          {/* Ganti bagian "Our Partners" dengan kode ini */}
          <div>
            <h3 className="font-bold text-lg mb-6">Our Partners</h3>
            <div className="grid grid-cols-2 gap-4">
              {/* Menggunakan link placeholder online, jadi tidak perlu file lokal */}
              <img
                src="https://placehold.co/200x100/1e293b/white?text=Partner+1"
                alt="Partner 1"
                className="h-16 w-full object-contain p-2 bg-slate-900 rounded-lg border border-slate-800"
              />
              <img
                src="https://placehold.co/200x100/1e293b/white?text=Partner+2"
                alt="Partner 2"
                className="h-16 w-full object-contain p-2 bg-slate-900 rounded-lg border border-slate-800"
              />
              <img
                src="https://placehold.co/200x100/1e293b/white?text=Partner+3"
                alt="Partner 3"
                className="h-16 w-full object-contain p-2 bg-slate-900 rounded-lg border border-slate-800"
              />
              <img
                src="https://placehold.co/200x100/1e293b/white?text=Partner+4"
                alt="Partner 4"
                className="h-16 w-full object-contain p-2 bg-slate-900 rounded-lg border border-slate-800"
              />
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-slate-800 mt-20 pt-8 text-center text-slate-500">
          © 2025 Sedap. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
