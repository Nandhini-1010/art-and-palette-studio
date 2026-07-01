export default function Navbar() {
  return (
    <nav className="flex justify-between items-center px-6 py-6 fixed top-0 left-0 w-full z-50 bg-zinc-900/80 backdrop-blur-md ">
      <h2 className="text-2xl font-bold text-white">
        Art & Palette
      </h2>

      <ul className="flex gap-6 text-white">
        <li><a href="#Hero" className="inline-block transition-all duration-300 hover:text-indigo-300 hover:scale-105">Home</a></li>
        <li><a href="#services" className="inline-block transition-all duration-300 hover:text-indigo-300 hover:scale-105">Services</a></li>
        <li><a href="#portfolio" className="inline-block transition-all duration-300 hover:text-indigo-300 hover:scale-105">Portfolio</a></li>
        <li><a href="#contact" className="inline-block transition-all duration-300 hover:text-indigo-300 hover:scale-105">Contact</a></li>
      </ul>
    </nav>
  );
}