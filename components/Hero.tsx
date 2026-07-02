import { Inter,Manrope } from "next/font/google";
const inter = Inter({
  subsets: ["latin"],
  weight: ["700"],
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400"],
});

export default function Hero() {
  return (
    <header id="Hero" className="min-h-[80vh] md:min-h-screen bg-gradient-to-br from-zinc-950 via-slate-900 to-indigo-950">
      <div className="max-w-5xl mx-auto flex min-h-screen flex-col justify-center items-center gap-6 px-6">

        <h1 className={`${inter.className} text-4xl md:text-7xl font-bold leading-tight`}>
          Art & Palette Studio
        </h1>

        <p className={`${manrope.className} text-lg md:text-xl text-gray-300 max-w-xs md:max-w-2xl text-center leading-relaxed`}>
          Crafting Beautiful Brands and Modern Websites
        </p>

        <button className="bg-indigo-600 text-white px-10 py-4 font-bold rounded-4xl hover:bg-indigo-700 transition-all duration-300 hover:scale-105">
          View Our Work
        </button>

      </div>
    </header>
  );
}