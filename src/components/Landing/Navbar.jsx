import { Menu } from "lucide-react";
import { NavLink } from "react-router-dom";
export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-green-100 shadow-sm">
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex items-center gap-2 cursor-pointer">
            <h1 className="text-4xl font-extrabold tracking-tight text-slate-900">
              Sedap
              <span className="text-green-500">.</span>
            </h1>
          </div>

          {/* Menu Desktop */}
          <nav className="hidden lg:flex items-center gap-10">
            <a
              href="#"
              className="text-slate-700 hover:text-green-600 font-medium transition"
            >
              Home
            </a>

            <a
              href="#"
              className="text-slate-700 hover:text-green-600 font-medium transition"
            >
              Menu
            </a>

            <a
              href="#"
              className="text-slate-700 hover:text-green-600 font-medium transition"
            >
              Categories
            </a>

            <a
              href="#"
              className="text-slate-700 hover:text-green-600 font-medium transition"
            >
              About
            </a>

            <a
              href="#"
              className="text-slate-700 hover:text-green-600 font-medium transition"
            >
              Contact
            </a>
          </nav>

          {/* Right Section */}
          <div className="flex items-center gap-4">
            {/* Search */}
            <div className="hidden md:flex items-center bg-green-50 border border-green-100 rounded-full px-4 py-2">
              <input
                type="text"
                placeholder="Search food..."
                className="bg-transparent outline-none text-sm w-40"
              />
            </div>

            {/* Login Button */}
            <NavLink
              to="/login" // Sesuaikan dengan path di route Anda (misal: /auth/login)
              className="hidden md:flex items-center justify-center bg-green-500 hover:bg-green-600 text-white font-semibold px-6 py-3 rounded-full shadow-lg shadow-green-200 transition-all duration-300"
            >
              Login
            </NavLink>

            {/* Mobile Menu */}
            <button className="lg:hidden bg-green-100 p-3 rounded-xl text-green-700">
              <Menu size={22} />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
