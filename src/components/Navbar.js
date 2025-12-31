import { Link } from "react-router-dom";
import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="bg-white shadow">
      {/* TOP BAR */}
      <div className="bg-red-600 text-white text-sm">
        <div className="max-w-7xl mx-auto px-4 py-2 flex justify-end">
          <span>📞 +91 98847 77034</span>
        </div>
      </div>

      {/* MAIN NAV */}
      <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
        {/* LOGO */}
        <div>
          <h1 className="text-xl font-bold text-red-600">
            DEENA TRAVELS
          </h1>
          <p className="text-xs text-gray-500">
            A/C & Non A/C Luxury Vehicles
          </p>
        </div>

        {/* DESKTOP MENU */}
        <nav className="hidden md:flex gap-6 text-sm font-semibold">
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/services">Services</Link>
          <Link to="/testimonials">Testimonials</Link>
          <Link to="/contact">Contact</Link>
        </nav>

        {/* MOBILE MENU BUTTON */}
        <button
          className="md:hidden text-2xl"
          onClick={() => setOpen(!open)}
        >
          ☰
        </button>
      </div>

      {/* MOBILE MENU */}
      {open && (
        <div className="md:hidden bg-white border-t">
          <nav className="flex flex-col px-4 py-3 gap-3 text-sm font-semibold">
            <Link to="/" onClick={() => setOpen(false)}>Home</Link>
            <Link to="/about" onClick={() => setOpen(false)}>About</Link>
            <Link to="/services" onClick={() => setOpen(false)}>Services</Link>
            <Link to="/testimonials" onClick={() => setOpen(false)}>Testimonials</Link>
            <Link to="/contact" onClick={() => setOpen(false)}>Contact</Link>
          </nav>
        </div>
      )}
    </header>
  );
}
