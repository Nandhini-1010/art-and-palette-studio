import ServiceCard from "./ServiceCard";

export default function Services() {
  return (
    <section id="services" className="py-24 px-6 bg-white text-black">
      
     <div className="max-w-6xl mx-auto">


      <h2 className="text-4xl font-bold text-center mb-4">
        Our Services
      </h2>

      <p className="text-gray-500 text-center mb-12 max-w-2xl mx-auto">
      We help businesses build modern digital experiences with design, development and strategy.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

        <ServiceCard
          icon="🎨"
          title="UI/UX Design"
          description="Designing user-friendly and modern interfaces for web and mobile applications."
        />

        <ServiceCard
          icon="💻"
          title="Web Development"
          description="Building fast, responsive and scalable websites using modern technologies."
        />

        <ServiceCard
          icon="🧩"
          title="Branding"
          description="Creating strong brand identity with logos, colors and visual systems."
        />

        <ServiceCard
          icon="📈"
          title="Digital Marketing"
          description="Helping businesses grow with SEO, ads and social media strategies."
        />
        </div>
      </div>
    </section>
  );
}