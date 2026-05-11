import Link from "next/link";

export default function ShubhMuhurat() {
  const muhurats = [
    { title: "Vivah Muhurat", desc: "Auspicious dates and timings for Marriage ceremonies.", icon: "💍", color: "text-red-500" },
    { title: "Griha Pravesh", desc: "Best days to enter a new home for prosperity.", icon: "🏠", color: "text-blue-500" },
    { title: "Mundan Muhurat", desc: "Auspicious timings for baby's first haircut.", icon: "👶", color: "text-orange-500" },
    { title: "Vehicle Purchase", desc: "Lucky days to buy a new car or two-wheeler.", icon: "🚗", color: "text-green-500" },
    { title: "Property Purchase", desc: "Favorable timings for buying land or real estate.", icon: "🏢", color: "text-purple-500" },
    { title: "Namkaran Muhurat", desc: "Auspicious naming ceremony dates for newborns.", icon: "🕉️", color: "text-yellow-600" },
  ];

  return (
    <div className="bg-[#f0f9ff] min-h-screen pb-20">
      <div className="bg-[#0369a1] text-white py-16 text-center">
        <h1 className="text-4xl md:text-5xl font-black mb-4">Shubh Muhurat 2026</h1>
        <p className="text-xl max-w-2xl mx-auto text-blue-100">Find the most auspicious timings for all important events in your life.</p>
      </div>

      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
           {muhurats.map((m, i) => (
             <div key={i} className="bg-white rounded-3xl p-8 border border-blue-50 shadow-sm hover:shadow-lg transition-all duration-300 cursor-pointer group hover:-translate-y-1 hover:border-blue-200">
                <div className={`text-4xl mb-4 bg-gray-50 w-16 h-16 rounded-2xl flex items-center justify-center group-hover:bg-blue-50 transition-colors ${m.color}`}>
                   {m.icon}
                </div>
                <h3 className="text-2xl font-black text-gray-900 mb-2">{m.title}</h3>
                <p className="text-gray-500 font-medium mb-6">{m.desc}</p>
                <div className="text-blue-600 font-bold flex items-center gap-2">
                   View Dates <span>→</span>
                </div>
             </div>
           ))}
        </div>
      </div>
    </div>
  );
}
