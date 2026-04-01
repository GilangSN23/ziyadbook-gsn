export default function Hero() {
  return (
    <section className="relative w-screen left-1/2 right-1/2 -ml-[50vw] -mr-[50vw] min-h-screen flex items-center justify-center text-center text-white pt-20 pb-24">
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "url('https://lh3.googleusercontent.com/p/AF1QipMrQie7GX2MdpbF8nNjq7RKH7-a_K2-rONehQow=s1360-w1360-h1020-rw')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />

      <div className="absolute inset-0 bg-black/50" />

      <div className="relative z-10 px-4 md:px-6 max-w-3xl">
        <h1 className="text-3xl md:text-5xl font-bold leading-tight mb-4">
          Temukan Buku Islami Terbaik
        </h1>
        <p className="text-sm md:text-lg text-gray-200">
          Untuk anak dan keluarga dengan kualitas terbaik
        </p>
      </div>
    </section>
  );
}
