"use client";

import { useEffect, useState } from "react";
import ProductCard from "./ProductCard";

export default function ProductSection({
  initialProducts,
  initialTotalPages,
}: any) {
  const [products, setProducts] = useState(initialProducts || []);
  const [totalPages, setTotalPages] = useState(initialTotalPages || 1);
  const [page, setPage] = useState(1);
  const [filter, setFilter] = useState("all");
  const [loading, setLoading] = useState(false);
  const [isFirstLoad, setIsFirstLoad] = useState(true);

  const fetchData = async (pageNumber: number) => {
    try {
      setLoading(true);

      const res = await fetch(`/api/products?page=${pageNumber}`);
      const data = await res.json();

      setProducts(data.products);
      setTotalPages(data.totalPages);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData(page);
  }, [page]);

  const handlePageChange = (p: number) => {
    if (p < 1 || p > totalPages) return;

    setPage(p);

    window.scrollTo({
      top: document.getElementById("product-section")?.offsetTop,
      behavior: "smooth",
    });
  };

  const handleFilterChange = (f: string) => {
    setFilter(f);
    setPage(1);
  };

  const filtered = (products || []).filter((p: any) => {
    if (filter === "discount") return p.isDiscount;
    if (filter === "preorder") return p.isPreorder;
    if (filter === "stock") return p.stock > 0;
    return true;
  });

  const hasData = filtered.length > 0;
  const hasNextPage = hasData && page < totalPages;

  return (
    <section id="product-section" className="px-4 md:px-6 py-20">
      <div className="max-w-7xl mx-auto">
        <div className="mb-10 text-center md:text-left">
          <h2 className="text-3xl md:text-4xl font-bold text-primary">
            Semua Produk
          </h2>
          <p className="text-gray-500 mt-2 text-sm md:text-base">
            Temukan berbagai buku Islami terbaik untuk anak dan keluarga
          </p>

          <div className="mt-2 text-xs text-gray-400">
            Menampilkan {filtered.length} produk • Halaman {page} dari{" "}
            {totalPages}
          </div>
        </div>

        <div className="flex flex-wrap gap-3 mb-8 justify-center md:justify-start">
          {["all", "discount", "preorder", "stock"].map((f) => (
            <button
              key={f}
              onClick={() => handleFilterChange(f)}
              className={`px-4 py-2 rounded-full text-sm transition ${
                filter === f
                  ? "bg-primary text-white"
                  : "bg-gray-100 hover:bg-gray-200 text-gray-600"
              }`}
            >
              {f === "all"
                ? "Semua"
                : f === "discount"
                  ? "Diskon"
                  : f === "preorder"
                    ? "Preorder"
                    : "Tersedia"}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="text-center py-10 text-gray-500">
            Memuat produk...
          </div>
        ) : hasData ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
            {filtered.map((p: any) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 text-gray-500">
            Tidak ada produk ditemukan
          </div>
        )}

        {totalPages > 1 && (
          <div className="flex justify-center items-center gap-2 mt-12 flex-wrap">
            <button
              onClick={() => handlePageChange(page - 1)}
              disabled={page === 1}
              className="px-3 py-2 bg-gray-100 rounded-lg disabled:opacity-50"
            >
              Prev
            </button>

            {Array.from({ length: totalPages }, (_, i) => i + 1)
              .slice(Math.max(page - 2, 0), Math.min(page + 2, totalPages))
              .map((p) => (
                <button
                  key={p}
                  onClick={() => handlePageChange(p)}
                  className={`px-3 py-2 rounded-lg ${
                    page === p
                      ? "bg-primary text-white"
                      : "bg-gray-100 hover:bg-gray-200"
                  }`}
                >
                  {p}
                </button>
              ))}

            <button
              onClick={() => handlePageChange(page + 1)}
              disabled={!hasNextPage}
              className="px-3 py-2 bg-gray-100 rounded-lg disabled:opacity-50"
            >
              Next
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
