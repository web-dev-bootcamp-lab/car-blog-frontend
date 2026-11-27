"use client";
import Link from "next/link";
import { Send } from "lucide-react";
import {
  FaFacebook,
  FaTwitter,
  FaInstagram,
  FaLinkedin,
} from "react-icons/fa6";

export function Footer() {
  const navlikns = [
    { name: "Home", path: "/" },
    { name: "Blog", path: "/blog" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
    { name: "Privacy", path: "/privacy" },
  ];
  
  return (
    <footer className="w-full px-4 sm:px-6 lg:px-12 py-6 lg:py-8 text-sm bg-dark text-gray-200">
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-6">
        <Link href="/" className="flex items-center gap-4">
          <div className="h-8 w-8 lg:h-12 lg:w-12 rounded-full bg-primary-light"></div>
          <span className="text-base sm:text-lg lg:text-xl font-bold tracking-tight">
            Car Blog
          </span>
        </Link>

        <nav className="flex flex-wrap justify-center items-center gap-4 md:gap-6 text-sm md:text-base lg:text-lg font-medium">
          {navlikns.map((link, index) => (
            <Link
              key={index}
              href={link.path}
              className="hover:text-primary transition-colors duration-200"
            >
              {link.name}
            </Link>
          ))}
          
          
        </nav>
      </div>

      {/* Newsletter div */}
      <div className="w-full mx-auto mb-8 my-4 flex flex-col lg:flex-row items-center justify-between bg-dark-secondary gap-4 p-6 lg:px-8 lg:py-10 rounded-lg">
        <h2 className="w-full lg:w-3/5 lg:max-w-3xl text-left text-white text-lg md:text-2xl lg:text-3xl font-bold leading-tight">
          Subscribe to our news letter to get latest updates and news
        </h2>

        {/* email input and subscribe btn */}
        <form
          onSubmit={(e) => e.preventDefault()}
          className="flex flex-col sm:flex-row items-center gap-3 w-full lg:w-auto"
        >
          <input
            type="email"
            name="email"
            id="email"
            className="w-full sm:w-auto px-4 py-2.5 rounded-md border border-gray-300 bg-white text-gray-800 font-medium text-sm md:text-base outline-none focus:ring-2 focus:ring-[#ff595f]"
            placeholder="example@email.com"
          />
          <button
            type="submit"
            className="w-full sm:w-auto flex items-center justify-center gap-1.5 px-6 py-2.5 rounded-md bg-primary text-white font-semibold text-sm md:text-base cursor-pointer hover:bg-primary-hover transition-colors whitespace-nowrap"
          >
            Subscribe <Send className="w-4 h-4" />
          </button>
        </form>
      </div>

      {/* Socials */}
      <div className="flex flex-col md:flex-row items-center md:items-end justify-between gap-6 text-center md:text-left ">
        <div className="text-sm md:text-base leading-relaxed text-gray-300">
          <p>Finestreet 118 2561 abctown</p>
          <p>example@yourmail.com &nbsp;|&nbsp; 001 213 454 442</p>
        </div>

        <div className="flex items-center gap-6 text-gray-200">
          <Link
            href="#"
            aria-label="Facebook"
            className="hover:text-primary transition-colors duration-200"
          >
            <FaFacebook className="w-6 h-6" />
          </Link>
          <Link
            href="#"
            aria-label="Twitter"
            className="hover:text-primary transition-colors duration-200"
          >
            <FaTwitter className="w-6 h-6" />
          </Link>
          <Link
            href="#"
            aria-label="Instagram"
            className="hover:text-primary transition-colors duration-200"
          >
            <FaInstagram className="w-6 h-6" />
          </Link>
          <Link
            href="#"
            aria-label="LinkedIn"
            className="hover:text-primary transition-colors duration-200"
          >
            <FaLinkedin className="w-6 h-6" />
          </Link>
        </div>
      </div>
    </footer>
  );
}
