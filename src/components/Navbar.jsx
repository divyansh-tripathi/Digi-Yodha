import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="bg-[#041e3f]/90 backdrop-blur-md text-white sticky top-0 z-50">
      
      <div className="max-w-7xl mx-auto flex items-center justify-between px-5 py-2">
        
        <div className="flex items-center gap-3">
          <img
            className="w-12 h-12"
            src="https://www.digitalyodhafoundation.org/logo.png?v=new"
            alt="logo"
          />
          <div className="leading-tight">
            <p className="font-bold text-sm tracking-wide">Digital</p>
            <p className="font-bold text-xl text-amber-500 -mt-1">Yodha</p>
          </div>
        </div>

        <div className="hidden md:flex items-center gap-8 text-sm font-medium">
          <Link to="/" className="hover:text-amber-400 transition">Home</Link>
          <Link to="/about" className="hover:text-amber-400 transition">About</Link>
          <Link to="/team" className="hover:text-amber-400 transition">Team</Link>
          <Link to="/work" className="hover:text-amber-400 transition">Work</Link>
          <Link to="/gallery" className="hover:text-amber-400 transition">Gallery</Link>
          <Link to="/contact" className="hover:text-amber-400 transition">Contact</Link>
        </div>

        <div className="hidden md:block">
          <button className="bg-amber-500 hover:bg-amber-600 transition px-5 py-2 rounded-full font-semibold text-sm shadow-md">
            Donate
          </button>
        </div>

        <div className="md:hidden">
          <button onClick={() => setOpen(!open)}>
            {open ? <X /> : <Menu />}
          </button>
        </div>

      </div>

      {open && (
        <div className="md:hidden px-5 pb-3 flex flex-col gap-3 text-sm">
          <Link to="/" onClick={() => setOpen(false)}>Home</Link>
          <Link to="/about" onClick={() => setOpen(false)}>About</Link>
          <Link to="/team" onClick={() => setOpen(false)}>Team</Link>
          <Link to="/work" onClick={() => setOpen(false)}>Work</Link>
          <Link to="/gallery" onClick={() => setOpen(false)}>Gallery</Link>
          <Link to="/contact" onClick={() => setOpen(false)}>Contact</Link>

          <button className="bg-amber-500 mt-2 py-2 rounded-full">
            Donate
          </button>
        </div>
      )}

    </nav>
  );
};

export default Navbar;