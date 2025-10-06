import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";
import logo from '../../assets/images/logo.png'

function NavBar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-4 left-1/2 transform -translate-x-1/2 w-[90%] md:w-[80%] bg-white rounded-2xl shadow-lg px-6 py-4 z-50">
      <div className="flex justify-between items-center">
        {/* Logo */}
        <div className="text-xl font-bold">
          <Link to="/"><img src={logo}  alt="logo" className="w-36 h-10"/></Link>
        </div>

        {/* Desktop Menu */}
        <ul className="hidden md:flex space-x-6 font-medium text-gray-700">
          <li><Link to="/" className="hover:text-blue-500">Home</Link></li>
          <li><Link to="/about" className="hover:text-blue-500">About Us</Link></li>
          <li><Link to="/services" className="hover:text-blue-500">Services</Link></li>
          <li><Link to="/gallery" className="hover:text-blue-500">Gallery</Link></li>
          <li><Link to="/events" className="hover:text-blue-500">Upcoming Events</Link></li>
          <li><Link to="/sponsors" className="hover:text-blue-500">Sponsors</Link></li>
          <li><Link to="/contact" className="hover:text-blue-500">Contact</Link></li>
        </ul>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden text-gray-700"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {open && (
        <ul className="flex flex-col mt-4 space-y-3 md:hidden font-medium text-gray-700">
          <li><Link to="/" onClick={() => setOpen(false)} className="hover:text-blue-500">Home</Link></li>
          <li><Link to="/about" onClick={() => setOpen(false)} className="hover:text-blue-500">About Us</Link></li>
          <li><Link to="/services" onClick={() => setOpen(false)} className="hover:text-blue-500">Services</Link></li>
          <li><Link to="/gallery" onClick={() => setOpen(false)} className="hover:text-blue-500">Gallery</Link></li>
          <li><Link to="/events" onClick={() => setOpen(false)} className="hover:text-blue-500">Upcoming Events</Link></li>
          <li><Link to="/sponsors" onClick={() => setOpen(false)} className="hover:text-blue-500">Sponsors</Link></li>
          <li><Link to="/contact" onClick={() => setOpen(false)} className="hover:text-blue-500">Contact</Link></li>
        </ul>
      )}
    </nav>
  );
}

export default NavBar;
