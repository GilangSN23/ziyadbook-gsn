"use client";

import { FaWhatsapp } from "react-icons/fa";

export default function FloatingCTA() {
  const handleClick = () => {
    const msg = encodeURIComponent(
      "Assalamualaikum, saya ingin bertanya tentang produk Ziyad Books",
    );
    window.open(`https://wa.me/6289675358785?text=${msg}`, "_blank");
  };

  return (
    <button
      onClick={handleClick}
      className="fixed bottom-6 right-6 z-50 flex items-center gap-2 bg-[#25D366] text-white px-5 py-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 active:scale-95"
    >
      <FaWhatsapp className="text-lg" />

      <span className="hidden sm:inline text-sm font-medium">Chat Kami</span>
    </button>
  );
}
