"use client";

export default function ProductCard({ product, isPromo = false }: any) {
  const handleBuy = () => {
    const msg = encodeURIComponent(
      `Assalamualaikum, saya ingin membeli produk:\n${product.name}\nHarga: ${product.price}`,
    );
    window.open(`https://wa.me/6289675358785?text=${msg}`, "_blank");
  };

  return (
    <div className="group relative z-0 bg-white rounded-2xl p-4 transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 border border-gray-100">
      {isPromo && (
        <div className="absolute top-3 left-3 z-20 bg-accent text-white text-xs px-3 py-1 rounded-full shadow">
          Diskon
        </div>
      )}

      <div className="overflow-hidden rounded-xl mb-3 bg-gray-50 relative z-0">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-36 sm:h-40 md:h-44 object-cover transition duration-500 group-hover:scale-110"
        />
      </div>

      <h3 className="text-sm font-semibold line-clamp-2 min-h-[42px] group-hover:text-primary transition">
        {product.name}
      </h3>

      <div className="mt-2 flex items-center gap-2 flex-wrap">
        {product.originalPrice && (
          <span className="line-through text-gray-400 text-xs">
            {product.originalPrice}
          </span>
        )}
        <span className="text-primary font-bold text-sm">{product.price}</span>
      </div>

      <button
        onClick={handleBuy}
        className="mt-4 w-full py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 bg-accent text-white hover:bg-orange-600 shadow-sm hover:shadow-md"
      >
        Beli Sekarang
      </button>
    </div>
  );
}
