import Image from "next/image";
import { Syne } from "next/font/google";

const syne = Syne({
  subsets: ["latin"],
  weight: ["700"], 
});

export default function Navbar() {
  return (
    <nav className="flex justify-between items-center px-4 md:px-6 py-4 md:py-4 fixed top-0 left-0 w-full z-50 bg-zinc-900/80 backdrop-blur-md ">


        <a href="#Hero" className="flex items-center gap-3">
        <Image
          src="/logo1.png"
          alt="Art & Palette Studio Logo"
          width={40}
          height={40}
          className="md:w-[50px] md:h-[50px]"
        />

        <h1 className={`${syne.className} text-lg md:text-2xl font-bold text-white leading-none`}>
          Art & Palette
        </h1>
      </a>

      <ul className="flex gap-4 md:gap-10 text-white text-sm md:text-base">
        <li><a href="#services" className={`${syne.className} inline-block transition-all duration-300 hover:text-indigo-300 hover:scale-105`}>Services</a></li>
        <li><a href="#portfolio" className={`${syne.className} inline-block transition-all duration-300 hover:text-indigo-300 hover:scale-105`}>Portfolio</a></li>
        <li><a href="#contact" className={`${syne.className} inline-block transition-all duration-300 hover:text-indigo-300 hover:scale-105`}>Contact</a></li>
      </ul>
    </nav>
  );
}