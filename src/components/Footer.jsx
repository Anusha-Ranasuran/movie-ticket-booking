import { Link } from "react-router-dom";
import { assets } from "../assets/assets";

const Footer = () => {
  return (
    <footer className="mt-24 border-t border-white/10 bg-black/40 backdrop-blur">
      <div className="max-w-7xl mx-auto px-6 md:px-16 lg:px-36 py-12">

        {/* Top section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">

          {/* Brand */}
          <div>
            <img src={assets.logo} alt="Logo" className="w-36 mb-4" />
            <p className="text-sm text-gray-400 leading-relaxed">
              Book movie tickets instantly. Discover the latest movies,
              theatres, and showtimes near you with a seamless experience.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-white font-semibold mb-4">Explore</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><Link to="/" className="hover:text-white">Home</Link></li>
              <li><Link to="/movies" className="hover:text-white">Movies</Link></li>
              <li><Link to="/favorite" className="hover:text-white">Favorites</Link></li>
              <li><Link to="/" className="hover:text-white">Releases</Link></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-white font-semibold mb-4">Support</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><Link to="/" className="hover:text-white">Help Center</Link></li>
              <li><Link to="/" className="hover:text-white">Terms & Conditions</Link></li>
              <li><Link to="/" className="hover:text-white">Privacy Policy</Link></li>
              <li><Link to="/" className="hover:text-white">Contact Us</Link></li>
            </ul>
          </div>

        </div>

        {/* Bottom bar */}
        <div className="mt-10 pt-6 border-t border-white/10 text-center text-sm text-gray-500">
          © {new Date().getFullYear()} MovieShow. All rights reserved.
        </div>

      </div>
    </footer>
  );
};

export default Footer;