import ServiceCard from "./ServiceCard";
import { Inter, Manrope } from "next/font/google";

const inter = Inter({
  subsets: ["latin"],
  weight: ["700"],
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400"],
});

export default function Services() {
  return (
    <section id="services" className="py-24 px-6 bg-white text-black">
      
     <div className="max-w-6xl mx-auto">


      <h2 className={`${inter.className} text-4xl font-bold text-center mb-4`}>
        Our Services
      </h2>

      <p className={`${manrope.className} text-gray-600 text-center mb-8`}>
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