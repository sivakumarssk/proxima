import { Link } from "react-router-dom";
import { Facebook, Twitter, Linkedin, Youtube, Mail } from "lucide-react";
import logo from '../../assets/images/logo.png'

export default function Footer() {
  return (
    <footer className="relative bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 text-gray-300 pt-16 pb-10">
      <div className="container mx-auto px-6 lg:px-16 grid md:grid-cols-4 gap-10">
        
        {/* Logo + About */}
        <div>
          <img src={logo} alt="logo" className="w-44 h-14 mb-4" />
          <p className="text-sm leading-relaxed">
            The Proxima organizes world-class scientific and technological
            conferences across the globe, fostering collaborations and
            empowering communities with knowledge and innovation.
          </p>
          {/* Social Icons */}
          <div className="flex space-x-4 mt-4">
            <a href="#" className="hover:text-blue-400"><Linkedin size={20} /></a>
            <a href="#" className="hover:text-blue-400"><Twitter size={20} /></a>
            <a href="#" className="hover:text-blue-400"><Facebook size={20} /></a>
            <a href="#" className="hover:text-blue-400"><Youtube size={20} /></a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold mb-4 text-white">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li><Link to="/" className="hover:text-blue-400">Home</Link></li>
            <li><Link to="/about" className="hover:text-blue-400">About Us</Link></li>
            <li><Link to="/services" className="hover:text-blue-400">Services</Link></li>
            <li><Link to="/gallery" className="hover:text-blue-400">Gallery</Link></li>
            <li><Link to="/events" className="hover:text-blue-400">Upcoming Events</Link></li>
            <li><Link to="/sponsors" className="hover:text-blue-400">Sponsors</Link></li>
            <li><Link to="/contact" className="hover:text-blue-400">Contact</Link></li>
          </ul>
        </div>

        {/* Policies */}
        <div>
          <h3 className="text-lg font-semibold mb-4 text-white">Policies</h3>
          <ul className="space-y-2 text-sm">
            <li><Link to="/terms" className="hover:text-blue-400">Terms & Conditions</Link></li>
            <li><Link to="/privacy" className="hover:text-blue-400">Privacy Policy</Link></li>
            <li><Link to="/returns" className="hover:text-blue-400">Return Policy</Link></li>
            <li><Link to="/cookies" className="hover:text-blue-400">Cookie Policy</Link></li>
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h3 className="text-lg font-semibold mb-4 text-white">Stay Connected</h3>
          <p className="text-sm mb-3">
            Subscribe to our newsletter above for updates on upcoming conferences.
          </p>
          {/* <form className="flex bg-gray-800 rounded-lg overflow-hidden">
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full px-3 py-2 bg-transparent text-sm outline-none"
            />
            <button className="px-4 bg-blue-600 hover:bg-blue-700 transition">
              <Mail size={18} />
            </button>
          </form> */}
        </div>
      </div>

      {/* Divider */}
      <div className="border-t border-gray-700 mt-10 pt-6 text-center text-sm text-gray-400">
        © {new Date().getFullYear()} The Proxima. All Rights Reserved.
      </div>
    </footer>
  );
}
