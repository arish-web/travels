import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <header className="bg-white shadow">
      {/* TOP BAR */}
      <div className="bg-red-600 text-white text-sm">
        <div className="max-w-7xl mx-auto px-6 py-2 flex justify-end">
          <span>📞 +91 98847 77034</span>
        </div>
      </div>

      {/* MAIN NAV */}
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <div>
          <h1 className="text-xl font-bold text-red-600">
            DEENA TRAVELS
          </h1>
          <p className="text-xs text-gray-500">
            A/C & Non A/C Luxury Vehicles
          </p>
        </div>

        <nav className="flex gap-6 text-sm font-semibold">
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/services">Services</Link>
          <Link to="/testimonials">Testimonials</Link>
          <Link to="/contact">Contact</Link>
        </nav>
      </div>
    </header>
  );
}
