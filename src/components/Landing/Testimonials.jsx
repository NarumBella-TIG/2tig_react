import React from 'react';
// Sesuaikan path import berdasarkan lokasi file Anda
import ulasan from '../../ulasan.json'; 

export default function Testimonials() {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-900">Apa Kata Mereka?</h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {ulasan.map((item) => (
            <div 
              key={item.id} 
              className="bg-green-50 p-8 rounded-[30px] shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="flex items-center mb-6">
                <img 
                  src={item.avatar} 
                  alt={item.name} 
                  className="w-16 h-16 rounded-full border-2 border-green-500"
                />
                <h4 className="ml-4 text-xl font-bold text-slate-900">{item.name}</h4>
              </div>
              <p className="text-slate-600 italic">"{item.review}"</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}