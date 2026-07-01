import ProjectCard from "./ProjectCard";

export default function Portfolio() {
  return (
    <section id="portfolio" className="py-24 px-6 bg-gray-50 text-black">

      <div className="max-w-6xl mx-auto">

        <h2 className="text-4xl font-bold text-center mb-4">
          Our Work
        </h2>

        <p className="text-gray-500 text-center mb-12 max-w-2xl mx-auto leading-relaxed">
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