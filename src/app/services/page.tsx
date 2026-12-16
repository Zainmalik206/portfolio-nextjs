import { servicesData } from "@/data/services";
import Link from "next/link";

export const metadata = {
  title: "Services | Zain Hassan",
  description: "Web development services including MERN Stack apps, Next.js engineering, and API integrations."
};

export default function ServicesPage() {
  return (
    <div className="py-12 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto space-y-12">
      <div className="space-y-4 text-center max-w-2xl mx-auto">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900">Services Offered</h1>
        <p className="text-slate-600">
          Tailored engineering solutions for web applications, frontend design systems, and backend infrastructure.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {servicesData.map((service) => (
          <div
            key={service.id}
            className="flex flex-col justify-between p-6 bg-white border border-slate-200 rounded-xl hover:border-slate-300 transition-all"
          >
            <div className="space-y-4">
              <h2 className="text-xl font-bold text-slate-900">{service.title}</h2>
              <p className="text-sm text-slate-600 leading-relaxed">{service.description}</p>
              <div className="pt-2">
                <h3 className="text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">Deliverables:</h3>
                <ul className="space-y-2">
                  {service.deliverables.map((item, index) => (
                    <li key={index} className="flex items-start text-xs text-slate-700 gap-2">
                      <span className="text-blue-700 font-bold">✓</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="pt-6 mt-6 border-t border-slate-200">
              <Link
                href="/contact"
                className="w-full inline-flex justify-center items-center px-4 py-2 text-xs font-semibold text-blue-700 border border-blue-200 bg-blue-50/40 rounded-lg hover:bg-blue-900/50 transition-colors"
              >
                Request Service
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}