import { Search, MapPin } from "lucide-react";

export default function Hero() {
  return (
    <section className="bg-gradient-to-br from-green-50 via-white to-green-100 py-24">
      <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">

        {/* Left */}
        <div>
          <span className="bg-green-100 text-green-700 px-5 py-2 rounded-full text-sm font-semibold">
            #1 Healthy Food Platform
          </span>

          <h1 className="text-6xl font-extrabold leading-tight mt-8 text-slate-900">
            Delicious Food <br />
            Delivered To <span className="text-green-500">Your Door</span>
          </h1>

          <p className="text-slate-600 text-lg mt-6 leading-relaxed">
            Discover the best restaurants and healthy meals near you.
            Fast delivery, fresh ingredients, and unbeatable taste.
          </p>

          {/* Search */}
          <div className="bg-white p-4 rounded-3xl shadow-2xl mt-10 flex flex-col md:flex-row gap-4 border border-green-100">

            <div className="flex items-center gap-3 flex-1 border border-gray-100 rounded-2xl px-4">
              <Search className="text-green-500" size={20} />

              <input
                type="text"
                placeholder="Search food or restaurant"
                className="w-full py-4 outline-none"
              />
            </div>

            <div className="flex items-center gap-3 flex-1 border border-gray-100 rounded-2xl px-4">
              <MapPin className="text-green-500" size={20} />

              <input
                type="text"
                placeholder="Your location"
                className="w-full py-4 outline-none"
              />
            </div>

            <button className="bg-green-500 hover:bg-green-600 transition text-white px-10 rounded-2xl font-semibold">
              Search
            </button>
          </div>

          {/* Stats */}
          <div className="flex gap-10 mt-12">
            <div>
              <h3 className="text-3xl font-bold text-slate-900">12K+</h3>
              <p className="text-slate-500">Happy Customers</p>
            </div>

            <div>
              <h3 className="text-3xl font-bold text-slate-900">500+</h3>
              <p className="text-slate-500">Restaurants</p>
            </div>

            <div>
              <h3 className="text-3xl font-bold text-slate-900">4.9</h3>
              <p className="text-slate-500">Rating</p>
            </div>
          </div>
        </div>

        {/* Right */}
        <div className="relative">
          <img
            src="https://images.unsplash.com/photo-1504674900247-0877df9cc836"
            alt="food"
            className="rounded-[40px] shadow-2xl object-cover h-[650px] w-full"
          />

          <div className="absolute -bottom-8 -left-8 bg-white rounded-3xl p-6 shadow-xl border border-green-100">
            <h4 className="font-bold text-lg">Healthy Salad</h4>
            <p className="text-green-500 font-semibold mt-2">$12.99</p>
          </div>
        </div>

      </div>
    </section>
  );
}