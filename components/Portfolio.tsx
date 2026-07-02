import ProjectCard from "./ProjectCard";
import { Inter, Manrope } from "next/font/google";

const inter = Inter({
  subsets: ["latin"],
  weight: ["700"],
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400"],
});

export default function Portfolio() {
  return (
    <section id="portfolio" className="py-26 px-6 bg-gray-50 text-black pb-40">

      <div className="max-w-6xl mx-auto">

        <h2 className={`${inter.className} text-4xl font-bold text-center`}>
          Our Work
        </h2>

        <p className={`${manrope.className} text-gray-600 text-center mb-8`}>
          A selection of projects we’ve designed and developed for clients.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          <ProjectCard
            title="E-commerce Website"
            image="/images/work1.png"
          />

          <ProjectCard
            title="Brand Identity System"
            image="/images/work2.png"
          />

          <ProjectCard
            title="UI Dashboard Design"
            image="/images/work3.png"
          />

        </div>

      </div>

    </section>
  );
}