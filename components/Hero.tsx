export default function Hero() {
  return (
    <header id="Hero" className="min-h-screen bg-gradient-to-br from-zinc-950 via-slate-900 to-indigo-950">
      <div className="max-w-5xl mx-auto flex min-h-screen flex-col justify-center items-center gap-6 px-6">

        <h1 className="text-4xl md:text-6xl font-bold text-center text-white">
          Art & Palette Studio
        </h1>

        <p className="text-xl text-gray-300 max-w-2xl text-center">
          Crafting Beautiful Brands and Modern Websites
        </p>

        <button className="bg-indigo-600 text-white px-6 py-3 rounded-3xl hover:bg-indigo-700 transition">
          View Our Work
        </button>

      </div>
    </header>
  );
}