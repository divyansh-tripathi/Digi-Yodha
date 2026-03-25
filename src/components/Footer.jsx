import { Mail, MapPin, Phone, X } from "lucide-react";
import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faInstagram, faLinkedin } from "@fortawesome/free-brands-svg-icons";
import { Link } from "react-router-dom";

const handleSubmit = (e) => {
  e.preventDefault();
};
const Footer = () => {
  return (
    <footer className="w-full bg-gradient-to-b from-[#00132C] to-[#005379] text-white pt-12">
      <div className="flex flex-col md:flex-row justify-center items-center gap-6 mb-10 px-5">
        <img
          className="w-28 h-28 md:w-36 md:h-36 object-contain"
          src="https://www.digitalyodhafoundation.org/logo.png?v=new"
          alt="Digital Yodha"
        />
        <div className="flex flex-col text-center md:text-left">
          <span className="text-3xl md:text-5xl font-light tracking-[0.4em] opacity-90">
            DIGITAL
          </span>
          <span className="text-6xl md:text-8xl font-black text-amber-500 leading-none -mt-2">
            YODHA
          </span>
        </div>
      </div>

      <hr className="border-gray-600/40 w-full" />

      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
          <div className="flex flex-col gap-5">
            <div className="flex items-center gap-3">
              <img
                className="w-22 h-22"
                src="https://www.digitalyodhafoundation.org/logo.png?v=new"
                alt="Logo"
              />
              <div className="flex flex-col leading-none">
                <span className="text-xs font-light tracking-[0.4em] opacity-90 uppercase">
                  Digital
                </span>
                <span className="text-4xl font-bold text-amber-500 uppercase">
                  Yodha
                </span>
              </div>
            </div>
            <p className="text-sm text-gray-300 leading-relaxed font-medium">
              Building a cyber-resilient India through digital literacy, safety
              intervention, and skill development.
            </p>
            <div className="flex gap-4 pt-2">
              {[
                { icon: <X size={18} />, link: "#" },
                { icon: <FontAwesomeIcon icon={faInstagram} />, link: "#" },
                { icon: <FontAwesomeIcon icon={faLinkedin} />, link: "#" },
              ].map((social, idx) => (
                <a
                  key={idx}
                  href={social.link}
                  className="w-10 h-10 border border-gray-500 rounded-full flex items-center justify-center hover:bg-amber-500 hover:border-amber-500 hover:text-[#00132C] transition-all duration-300"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-bold border-l-4 border-amber-500 pl-3 mb-8 uppercase tracking-widest text-sm">
              Quick Links
            </h3>
            <div className="flex flex-col gap-4 text-gray-300 text-sm font-medium">
              <Link to="/" className="hover:text-amber-400 transition-colors">
                Home
              </Link>
              <Link to="/" className="hover:text-amber-400 transition-colors">
                About Us
              </Link>
              <Link to="/" className="hover:text-amber-400 transition-colors">
                Our Projects
              </Link>
              <Link to="/" className="hover:text-amber-400 transition-colors">
                Cyber Safety
              </Link>
              <Link to="/" className="hover:text-amber-400 transition-colors">
                Resources
              </Link>
            </div>
          </div>

          <div>
            <h3 className="font-bold border-l-4 border-amber-500 pl-3 mb-8 uppercase tracking-widest text-sm">
              Contact Us
            </h3>
            <div className="flex flex-col gap-5 text-sm text-gray-300 font-medium">
              <div className="flex items-start gap-3">
                <MapPin className="text-amber-500 shrink-0" size={20} />
                <span>Lucknow, Uttar Pradesh, India</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="text-amber-500 shrink-0" size={20} />
                <span>+91 000 000 0000</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="text-amber-500 shrink-0" size={20} />
                <span>contact@digitalyodha.org</span>
              </div>
            </div>
          </div>

          <div>
            <h3 className="font-bold border-l-4 border-amber-500 pl-3 mb-8 uppercase tracking-widest text-sm">
              Newsletter
            </h3>
            <p className="text-sm text-gray-300 mb-5 font-medium">
              Stay updated with the latest in cyber defense.
            </p>
            <form className="flex flex-col gap-3" onSubmit={handleSubmit}>
              <input
                type="email"
                placeholder="Your Email Address"
                className="bg-white/5 border border-gray-600 rounded-lg px-4 py-2.5 focus:outline-none focus:border-amber-500 text-white placeholder:text-gray-500 transition-all"
              />
              <button className="bg-amber-500 hover:bg-amber-600 text-[#00132C] font-bold py-2.5 rounded-lg transition-all shadow-lg active:scale-95">
                Join the Network
              </button>
            </form>
          </div>
        </div>
      </div>

      <div className="border-t border-gray-600/20 bg-[#00132C]/40 px-6 py-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4 text-[11px] uppercase tracking-widest text-gray-400 font-semibold">
          <p>© 2026 Digital Yodha Foundation. All rights reserved.</p>
          <p className="flex items-center gap-2">
            Powered by{" "}
            <span className="text-amber-500">Codevirus Security</span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
