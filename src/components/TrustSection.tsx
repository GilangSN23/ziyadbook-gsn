import { FaBoxOpen, FaShippingFast, FaStar } from "react-icons/fa";

export default function TrustSection() {
  const items = [
    {
      icon: <FaBoxOpen />,
      title: "Produk Berkualitas",
      desc: "Buku pilihan dengan kualitas terbaik untuk keluarga Muslim",
    },
    {
      icon: <FaShippingFast />,
      title: "Pengiriman Cepat",
      desc: "Pesanan diproses cepat dan dikirim ke seluruh Indonesia",
    },
    {
      icon: <FaStar />,
      title: "Ribuan Pelanggan",
      desc: "Dipercaya oleh banyak keluarga di seluruh Indonesia",
    },
  ];

  return (
    <section className="relative w-screen left-1/2 right-1/2 -ml-[50vw] -mr-[50vw] py-20">
      <div className="absolute inset-0 bg-gradient-to-b from-gray-50 via-white to-gray-100 -z-10" />
      <div className="max-w-7xl mx-auto px-4 md:px-6 text-center">
        <div className="mb-12">
          <h2 className="text-2xl md:text-4xl font-bold text-primary">
            Kenapa Pilih ZiyadBooks?
          </h2>
          <p className="text-gray-500 mt-2 text-sm md:text-base">
            Kami hadir untuk memberikan pengalaman terbaik bagi Anda
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {items.map((item, i) => (
            <div
              key={i}
              className="group bg-white rounded-2xl p-5 md:p-6 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border border-gray-100"
            >
              <div className="flex justify-center mb-4">
                <div className="text-3xl md:text-4xl text-primary group-hover:scale-110 transition">
                  {item.icon}
                </div>
              </div>

              <h3 className="font-semibold text-base md:text-lg mb-2 group-hover:text-primary transition">
                {item.title}
              </h3>

              <p className="text-xs md:text-sm text-gray-500 leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
