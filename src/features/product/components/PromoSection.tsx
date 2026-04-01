import ProductCard from "./ProductCard";

export default function PromoSection({ products }: any) {
  const promo = products.filter((p: any) => p.isDiscount);

  return (
    <section className="relative mt-0 w-screen left-1/2 right-1/2 -ml-[50vw] -mr-[50vw] py-16">
 
      <div className="absolute inset-0 bg-gradient-to-b from-gray-50 via-white to-gray-100 -z-10" />

      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="mb-10 flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-primary">
              Promo Spesial
            </h2>
            <p className="text-gray-600 mt-2">
              Diskon terbaik untuk buku pilihan hari ini
            </p>
          </div>

          <div className="text-sm text-accent font-semibold">
            Penawaran terbatas, jangan sampai terlewatkan!
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
          {promo.slice(0, 4).map((p: any) => (
            <ProductCard key={p.id} product={p} isPromo />
          ))}
        </div>
      </div>
    </section>
  );
}
