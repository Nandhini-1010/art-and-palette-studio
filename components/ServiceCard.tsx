import { Inter, Manrope } from "next/font/google";

const inter = Inter({
  subsets: ["latin"],
  weight: ["600"],
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400"],
});

export default function ServiceCard({ title, description, icon }: any) {
  return (
    <div className="p-6 rounded-xl border border-gray-100 bg-white shadow-sm hover:shadow-lg transition duration-300 hover:-translate-y-1">

      <div className="text-5xl mb-4">
        {icon}
      </div>

      <h3 className={`${inter.className} text-xl font-semibold`}>
        {title}
      </h3>

      <p className={`${manrope.className} text-gray-600 text-sm leading-relaxed`}>
        {description}
      </p>

    </div>
  );
}