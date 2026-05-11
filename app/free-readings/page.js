import Link from "next/link";

export default function FreeReadings() {
  const tools = [
    { name: "Daily Horoscope", icon: "⭐", link: "/horoscope/daily", desc: "Your daily dose of astrological insights." },
    { name: "Kundli Generator", icon: "📜", link: "/kundli", desc: "Create your detailed Janam Kundli online." },
    { name: "Kundli Matching", icon: "💑", link: "/kundli/matching", desc: "Check marriage compatibility." },
    { name: "Numerology", icon: "🔢", link: "/numerology", desc: "Calculate your life path numbers." },
    { name: "Tarot Reading", icon: "🃏", link: "/tarot", desc: "Pick a card for instant answers." },
    { name: "Panchang", icon: "📅", link: "/panchang", desc: "Daily planetary positions and timings." },
    { name: "Baby Names", icon: "👶", link: "/baby-names", desc: "Find names based on Nakshatra." },
    { name: "Palm Reading", icon: "✋", link: "/palm-reading", desc: "Learn what the lines on your hand say." },
    { name: "Chinese Horoscope", icon: "🐉", link: "/chinese-horoscope", desc: "Your animal sign predictions." },
  ];

  return (
    <div className="bg-gray-50 min-h-screen pb-20">
      <div className="bg-[#2a9d8f] text-white py-16 text-center">
        <h1 className="text-4xl md:text-5xl font-black mb-4">Free Astrology Readings & Tools</h1>
        <p className="text-xl max-w-2xl mx-auto text-green-100">Explore our wide range of free calculators and astrology tools for everyday guidance.</p>
      </div>

      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {tools.map((tool, i) => (
             <Link key={i} href={tool.link}>
                <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm hover:shadow-xl transition-all hover:-translate-y-2 group h-full">
                   <div className="text-5xl mb-4 group-hover:scale-110 transition-transform">{tool.icon}</div>
                   <h3 className="text-xl font-black text-gray-900 mb-2 group-hover:text-[#2a9d8f]">{tool.name}</h3>
                   <p className="text-gray-500 font-medium">{tool.desc}</p>
                </div>
             </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
