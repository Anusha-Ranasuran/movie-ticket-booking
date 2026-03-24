import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { assets } from "../assets/assets";
import { MenuIcon, SearchIcon, XIcon } from "lucide-react";
import useAuth from "../context/useAuth";

const NavBar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="fixed top-0 z-50 w-full flex items-center justify-between pl-0 pr-6 md:pl-0 md:pr-12 lg:pl-0 lg:pr-36 py-2">
      {/* Logo */}
      <Link to="/" className="flex-shrink-0 z-50">
        <img src={assets.logo} alt="Logo" className="w-36 h-auto" />
      </Link>

      {/* Navigation links */}
      <div
        className={`max-md:absolute max-md:top-0 max-md:left-0 max-md:font-medium max-md:text-lg z-40 flex flex-col md:flex-row items-center max-md:justify-center gap-8 min-md:px-8 py-3 max-md:h-screen min-md:rounded-full backdrop-blur bg-black/70 md:bg-white/10 md:border border-gray-300/20 overflow-hidden transition-[width] duration-300 ${
          isOpen ? "max-md:w-full" : "max-md:w-0"
        }`}
      >
        <XIcon
          className="md:hidden absolute top-6 right-6 w-6 h-6 cursor-pointer"
          onClick={() => setIsOpen(false)}
        />

        <Link
          to="/"
          onClick={() => {
            scrollTo(0, 0);
            setIsOpen(false);
          }}
        >
          Home
        </Link>
        <Link
          to="/movies"
          onClick={() => {
            scrollTo(0, 0);
            setIsOpen(false);
          }}
        >
          Movies
        </Link>
        <Link
          to="/"
          onClick={() => {
            scrollTo(0, 0);
            setIsOpen(false);
          }}
        >
          Theatres
        </Link>
        <Link
          to="/"
          onClick={() => {
            scrollTo(0, 0);
            setIsOpen(false);
          }}
        >
          Releases
        </Link>
        <Link
          to="/favorite"
          onClick={() => {
            scrollTo(0, 0);
            setIsOpen(false);
          }}
        >
          Favorites
        </Link>
        {user && (
          <Link
            to="/bookings"
            onClick={() => {
              scrollTo(0, 0);
              setIsOpen(false);
            }}
          >
            MyBookings
          </Link>
        )}
      </div>

      {/* Right section */}
      <div className="flex items-center gap-8">
        <SearchIcon className="max-md:hidden w-6 h-6 cursor-pointer" />

        {/* Auth section */}
        {!user ? (
          <Link
            to="/login"
            className="px-4 py-1 sm:px-7 sm:py-2 bg-primary hover:bg-primary-dull transition rounded-full font-medium cursor-pointer"
          >
            Login
          </Link>
        ) : (
          <div className="flex items-center gap-4">
            <span className="text-sm text-white hidden sm:block">
              Hi, <span className="font-medium">{user.name}</span>
            </span>
            <button
              onClick={handleLogout}
              className="max-md:hidden px-4 py-1 sm:px-7 sm:py-2 bg-red-500 hover:bg-red-600 transition rounded-full font-medium text-white cursor-pointer"
            >
              Logout
            </button>
          </div>
        )}
      </div>

      {/* Mobile menu icon */}
      <MenuIcon
        className="max-md:ml-4 md:hidden w-8 h-8 cursor-pointer"
        onClick={() => setIsOpen(true)}
      />
    </div>
  );
};

export default NavBar;
