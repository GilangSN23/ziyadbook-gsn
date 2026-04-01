export default function Footer() {
  return (
    <footer className="relative w-screen left-1/2 right-1/2 -ml-[50vw] -mr-[50vw] bg-[#179B87] text-white py-16">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
          <div>
            <h3 className="text-2xl font-bold mb-4">
              ziyad<span className="text-[#F47C20]">books</span>
            </h3>

            <p className="text-sm text-white/80 mb-6 max-w-md">
              Penyedia buku Islami berkualitas untuk anak dan keluarga. Kami
              berkomitmen menghadirkan produk terbaik untuk mendukung pendidikan
              dan nilai-nilai Islami.
            </p>

            <div className="text-sm text-white/80 space-y-2">
              <p>📍 Jl. Banyuanyar Selatan No.01, Banyuanyar</p>
              <p>Kota Surakarta, Jawa Tengah</p>
              <p>📞 0812-3456-7890</p>
              <p>✉️ support@ziyadbooks.com</p>
            </div>
          </div>

          <div className="w-full h-[250px] md:h-[300px] rounded-xl overflow-hidden shadow-lg">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3955.332432815173!2d110.80136457453523!3d-7.538676174413892!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e7a141cd054f1c5%3A0xa0ee5ea4ee756c66!2sZiyadbooks!5e0!3m2!1sid!2sid!4v1775053554531!5m2!1sid!2sid"
              className="w-full h-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
        <div className="border-t border-white/20 mt-10 pt-6 text-center text-sm text-white/70">
          © 2026 Ziyad Books. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
