import React from 'react';
// Import data dari file json
import foods from "../../product.json";

export default function FeaturedFoods() {
  return (
    <section className="py-24 bg-green-50">
      <div className="container mx-auto px-6">
        <div className="text-center">
          <span className="text-green-500 font-semibold">Featured Menu</span>
          <h2 className="text-5xl font-bold mt-4 text-slate-900">
            Best Selling Foods
          </h2>
        </div>

        <div className="grid lg:grid-cols-3 gap-10 mt-16">
          {/* Menggunakan data dari file JSON */}
          {foods.map((food) => (
            <div
              key={food.id} // Menggunakan id unik dari json
              className="bg-white rounded-[30px] overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-3"
            >
              <img
                src={food.image}
                alt={food.name}
                className="h-72 w-full object-cover"
              />

              <div className="p-8">
                <div className="flex justify-between items-center">
                  <span className="bg-green-100 text-green-600 px-4 py-2 rounded-full text-sm font-semibold">
                    Popular
                  </span>
                  <span className="text-yellow-500 font-semibold">
                    ⭐ 4.9
                  </span>
                </div>

                <h3 className="text-2xl font-bold mt-6 text-slate-900">
                  {food.name}
                </h3>

                <p className="text-slate-500 mt-2">
                  {food.restaurant}
                </p>

                <div className="flex justify-between items-center mt-8">
                  <span className="text-3xl font-bold text-green-500">
                    {food.price}
                  </span>

                  <button className="bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-2xl font-semibold transition">
                    Order Now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}