import React from "react";
import { Link, useLocation } from "react-router-dom";

const navItems = [
  { name: "Home", path: "/" },
  { name: "Watchlist", path: "/watchlist" }
];

const Header: React.FC = () => {
  const location = useLocation();
  return (
    <header className="bg-neutral-950 shadow-md sticky top-0 z-20">
      <nav className="container mx-auto flex items-center justify-between px-4 py-3">
        <Link to="/" className="text-2xl font-bold text-red-600 tracking-tight">Streamly</Link>
        <ul className="flex gap-6">
          {navItems.map((item) => (
            <li key={item.path}>
              <Link
                to={item.path}
                className={`hover:text-red-500 transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500 ${location.pathname === item.path ? "text-red-500" : "text-white"}`}
              >
                {item.name}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
};

export default Header;
