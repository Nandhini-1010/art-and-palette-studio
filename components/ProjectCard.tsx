import { Inter } from "next/font/google";
import Image from "next/image";
const inter = Inter({
  subsets: ["latin"],
  weight: ["600"],
});
type ProjectCardProps = {
  title: string;
  image: string;
};

export default function ProjectCard({ title, image }: ProjectCardProps) {
  return (
    <div className="group rounded-xl overflow-hidden bg-white border border-gray-200 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:scale-[1.03] hover:shadow-2xl">

      <div className="overflow-hidden">
        <Image
        src={image}
        alt={title}
        width={500}
        height={300}
        className="w-full h-56 object-cover"/>
      </div>

      <div className="p-4">
        <h3 className={`${inter.className} text-lg font-semibold text-center`}>
          {title}
        </h3>
      </div>

    </div>
  );
}