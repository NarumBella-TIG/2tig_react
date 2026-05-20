const categories = [
  "Pizza",
  "Burger",
  "Salad",
  "Sushi",
  "Dessert",
  "Drinks",
];

export default function Categories() {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6">

        <div className="text-center">
          <span className="text-green-500 font-semibold">
            Food Categories
          </span>

          <h2 className="text-5xl font-bold mt-4 text-slate-900">
            Popular Categories
          </h2>
        </div>

        <div className="grid md:grid-cols-3 lg:grid-cols-6 gap-8 mt-16">

          {categories.map((item, index) => (
            <div
              key={index}
              className="group bg-green-50 hover:bg-green-500 transition-all duration-300 rounded-3xl p-8 text-center cursor-pointer hover:-translate-y-3"
            >
              <div className="w-20 h-20 mx-auto bg-white rounded-2xl flex items-center justify-center shadow-md">
                🍔
              </div>

              <h3 className="mt-6 font-bold text-lg text-slate-900 group-hover:text-white">
                {item}
              </h3>

              <p className="text-sm text-slate-500 group-hover:text-green-100 mt-2">
                120 Items
              </p>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}