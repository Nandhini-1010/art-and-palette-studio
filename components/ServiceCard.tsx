export default function ServiceCard({ title, description, icon }: any) {
  return (
    <div className="p-6 rounded-xl border border-gray-100 bg-white shadow-sm hover:shadow-lg transition duration-300 hover:-translate-y-1">

      <div className="text-5xl mb-4">
        {icon}
      </div>

      <h3 className="text-xl font-semibold mb-2">
        {title}
      </h3>

      <p className="text-gray-600 text-sm leading-relaxed">
        {description}
      </p>

    </div>
  );
}