import Image from "next/image";
import Link from "next/link";

export const metadata = {
  title: "Horoscope 2026 - Yearly Astrology Predictions for 2026",
  description: "Find out what 2026 has in store for you. Comprehensive yearly predictions for all zodiac signs across love, career, health, and finances.",
};

export default function Year2026() {
  const categories = [
    { name: "Horoscope 2026", icon: "⭐", bg: "bg-blue-600", desc: "Detailed yearly predictions for all 12 zodiac signs." },
    { name: "Numerology 2026", icon: "🔢", bg: "bg-teal-600", desc: "What do numbers say about your success in 2026?" },
    { name: "Tarot 2026", icon: "🃏", bg: "bg-purple-600", desc: "Unlock the mysteries of the cards for the new year." },
    { name: "Festivals 2026", icon: "🎊", bg: "bg-orange-600", desc: "Dates and muhurats of all major festivals in 2026." },
    { name: "Financial 2026", icon: "💰", bg: "bg-green-600", desc: "Investment and wealth growth predictions for 2026." },
    { name: "Love 2026", icon: "❤️", bg: "bg-pink-600", desc: "Relationship and marriage prospects in the new year." },
  ];

  return (
    <div className="bg-[#f8fafc] min-h-screen pb-20">
      {/* Hero */}
      <div className="bg-[#0f172a] text-white py-24 relative overflow-hidden text-center">
         <div className="absolute inset-0 opacity-20 flex justify-center items-center pointer-events-none">
            <div className="text-[300px] font-black tracking-tighter select-none">2026</div>
         </div>
         <div className="container mx-auto px-4 relative z-10">
            <div className="inline-block px-6 py-2 border border-blue-400 rounded-full text-blue-400 font-black text-sm uppercase tracking-widest mb-6">
               Exclusive Predictions
            </div>
            <h1 className="text-5xl md:text-7xl font-black mb-6">Explore Your <span className="text-blue-400">Year 2026</span></h1>
            <p className="text-xl max-w-2xl mx-auto text-gray-400 font-medium">A new year brings new opportunities and challenges. Prepare yourself with our detailed yearly analysis guided by the stars.</p>
         </div>
      </div>

      <div className="container mx-auto px-4 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
           {categories.map((cat, i) => (
             <div key={i} className="bg-white rounded-[40px] p-10 shadow-sm border border-gray-100 hover:shadow-2xl transition-all duration-500 hover-lift group cursor-pointer flex flex-col items-center text-center">
                <div className={`${cat.bg} w-20 h-20 rounded-3xl text-white text-4xl flex items-center justify-center mb-8 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-xl`}>
                   {cat.icon}
                </div>
                <h3 className="text-2xl font-black text-gray-900 mb-4">{cat.name}</h3>
                <p className="text-gray-500 font-medium leading-relaxed mb-8">{cat.desc}</p>
                <button className="mt-auto text-gray-900 font-black border-b-2 border-transparent hover:border-blue-400 transition-all flex items-center gap-2">
                   Read Now <span>→</span>
                </button>
             </div>
           ))}
        </div>

        {/* Feature Section */}
        <div className="mt-32 bg-blue-600 rounded-[50px] overflow-hidden flex flex-col lg:flex-row items-center text-white shadow-2xl">
           <div className="lg:w-1/2 p-12 md:p-20">
              <h2 className="text-4xl font-black mb-6">Get Your Personalized 2026 Yearly Report</h2>
              <p className="text-blue-100 text-lg mb-10 leading-relaxed">
                Want a deeper dive into your specific birth chart? Our experts can provide a 50+ page detailed report covering every aspect of your life for 2026.
              </p>
              <div className="flex flex-wrap gap-4">
                 <button className="bg-white text-blue-600 font-black px-10 py-4 rounded-full shadow-lg hover:bg-blue-50 transition-all">
                    Get My Report
                 </button>
                 <button className="bg-blue-500 text-white border border-blue-400 font-black px-10 py-4 rounded-full hover:bg-blue-400 transition-all">
                    View Sample
                 </button>
              </div>
           </div>
           <div className="lg:w-1/2 relative h-[400px] lg:h-[600px] w-full bg-blue-700/30">
              <Image src="/images/zodiac_wheel_1777980744765.png" alt="2026 Yearly Predictions" fill className="object-contain p-12 opacity-80" />
           </div>
        </div>
      </div>
    </div>
  );
}
