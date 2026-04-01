"use client";

import { useEffect, useState } from "react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleScrollToProduct = () => {
    const section = document.getElementById("product-section");
    section?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/70 backdrop-blur-lg shadow-md text-gray-800 border-b border-gray-100"
          : "bg-transparent text-white"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-4 flex items-center justify-between">
        <h1 className="text-lg md:text-xl font-bold tracking-tight">
          ziyad<span className="text-accent">books</span>
        </h1>

        <button
          onClick={handleScrollToProduct}
          className={`px-4 py-2 rounded-full text-sm md:text-base font-medium transition-all duration-300 ${
            scrolled
              ? "bg-primary text-white hover:bg-primary-dark shadow-sm"
              : "bg-transparent text-white hover:bg-primary"
          }`}
        >
          Lihat Produk
        </button>
      </div>
    </nav>
  );
}
