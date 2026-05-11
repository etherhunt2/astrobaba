import Link from "next/link";
import Image from "next/image";

export default function ConsultVastu() {
  const astrologers = [
    { name: "Vastu Guru", exp: "20 Years", rating: 4.9, price: "₹55/min", status: "Online", skill: "Vastu, Feng Shui" },
    { name: "Astro Raman", exp: "25 Years", rating: 5.0, price: "₹65/min", status: "Online", skill: "Vedic, Vastu" },
    { name: "Pandit Pankaj", exp: "18 Years", rating: 4.9, price: "₹50/min", status: "Busy", skill: "Vastu Shastra" },
  ];

  return (
    <div className="bg-gray-50 min-h-screen pb-20">
      <div className="bg-orange-800 text-white py-12">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-3xl font-black mb-2 flex justify-center items-center gap-3">
             🏠 Consult Vastu Experts Online
          </h1>
          <p className="text-orange-100">Get expert advice on Vastu Shastra for your home or office.</p>
        </div>
      </div>
      <div className="container mx-auto px-4 py-12 max-w-5xl">
         <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {astrologers.map((astro, i) => (
               <div key={i} className="bg-white rounded-3xl p-6 shadow-sm border hover:border-orange-500 transition-all flex gap-6">
                  <div className="relative w-24 h-24 rounded-2xl overflow-hidden shrink-0 border-2 border-gray-100">
                     <Image src="/images/astrologer_placeholder_1777980727036.png" alt={astro.name} fill className="object-cover" />
                  </div>
                  <div className="flex-1 flex flex-col justify-between">
                     <div>
                        <h3 className="font-black text-xl text-gray-900">{astro.name}</h3>
                        <p className="text-gray-500 text-xs font-bold mb-1">{astro.skill}</p>
                        <p className="text-gray-400 text-xs">{astro.exp} • {astro.rating} ★</p>
                     </div>
                     <div className="flex items-center justify-between mt-4">
                        <span className="font-black text-lg">{astro.price}</span>
                        <button className="bg-orange-100 text-orange-800 hover:bg-orange-600 hover:text-white px-6 py-2 rounded-xl font-bold transition-colors">
                           Consult Now
                        </button>
                     </div>
                  </div>
               </div>
            ))}
         </div>
      </div>
    </div>
  );
}
