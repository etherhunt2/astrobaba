import Image from "next/image";
import Link from "next/link";

export const metadata = {
  title: "Free Tarot Card Reading Online",
  description: "Get free daily tarot card readings. Understand your past, present, and future with our interactive online tarot reading features.",
};

export default function Tarot() {
  const tarotTypes = [
    { title: "One Card Reading", desc: "Quick answer to your immediate question", icon: "🎴" },
    { title: "Three Card Spread", desc: "Past, Present, and Future insights", icon: "🃏" },
    { title: "Love Tarot Reading", desc: "Guidance for your relationships", icon: "❤️" },
    { title: "Career Tarot", desc: "Direction for professional choices", icon: "💼" },
    { title: "Yes or No Tarot", desc: "Straightforward answers", icon: "✅" },
    { title: "Daily Tarot", desc: "Your theme for the day", icon: "🌅" },
  ];

  return (
    <div className="bg-[#f0ece9] min-h-screen pb-20 font-serif">
      {/* Header Banner */}
      <div className="bg-[#2d1b4e] text-[#e8dcc4] py-16 relative overflow-hidden">
        {/* Decorative background elements can go here */}
        <div className="container mx-auto px-4 relative z-10 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-4 tracking-wider">Mystic Tarot Reading</h1>
          <p className="text-xl max-w-2xl mx-auto italic opacity-90">Let the cards reveal the path universe has laid out for you.</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        {/* Interactive Pick A Card Section Mock */}
        <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-xl p-10 mb-16 border border-[#e8dcc4] text-center">
          <h2 className="text-3xl font-bold text-[#2d1b4e] mb-6">Pick a Card for Today's Insight</h2>
          <p className="text-gray-600 mb-8 italic">Close your eyes, think of your question, and select a card when you feel ready.</p>
          
          <div className="flex justify-center gap-4 flex-wrap">
            {[1, 2, 3].map((card) => (
              <div key={card} className="w-32 h-48 sm:w-40 sm:h-56 bg-[url('/images/blog_thumbnail_1777980810087.png')] bg-cover bg-center rounded-xl shadow-md border-2 border-transparent hover:border-[#d4af37] cursor-pointer transition-all duration-300 hover:-translate-y-4 hover:shadow-2xl relative group">
                 <div className="absolute inset-0 bg-[#2d1b4e]/60 rounded-xl group-hover:bg-[#2d1b4e]/20 transition-all"></div>
                 <div className="absolute inset-0 border border-[#d4af37]/50 rounded-xl m-2 opacity-50"></div>
              </div>
            ))}
          </div>
          
          <button className="mt-10 bg-[#d4af37] text-[#2d1b4e] hover:bg-[#c29b2b] px-8 py-3 rounded-full font-bold tracking-wide transition-colors shadow-lg">
            Reveal My Card
          </button>
        </div>

        {/* Tarot Types Grid */}
        <h2 className="text-3xl font-bold text-center text-[#2d1b4e] mb-10">Explore Tarot Readings</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {tarotTypes.map((type, index) => (
            <div key={index} className="bg-white rounded-2xl p-8 text-center shadow-sm hover:shadow-lg border border-[#e8dcc4] hover:border-[#2d1b4e] transition-all duration-300 cursor-pointer group hover-lift">
              <div className="text-5xl mb-4 group-hover:scale-110 transition-transform">{type.icon}</div>
              <h3 className="text-xl font-bold text-[#2d1b4e] mb-2">{type.title}</h3>
              <p className="text-gray-600 text-sm">{type.desc}</p>
            </div>
          ))}
        </div>
        
        {/* Promo Section */}
        <div className="mt-20 bg-[#2d1b4e] rounded-3xl p-8 md:p-12 text-center text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 opacity-10 scale-150 transform -translate-y-1/4 translate-x-1/4">
            <div className="text-9xl">🃏</div>
          </div>
          <div className="relative z-10">
            <h2 className="text-3xl font-bold mb-4 text-[#d4af37]">Need Deep Clarity?</h2>
            <p className="text-lg mb-8 max-w-2xl mx-auto opacity-90">Our expert Tarot readers are online 24/7. Connect now for a live, personalized reading to get answers about love, career, or life in general.</p>
            <Link href="/consult">
              <span className="inline-block bg-[#d4af37] hover:bg-[#c29b2b] text-[#2d1b4e] font-bold px-8 py-4 rounded-full text-lg transition-colors shadow-lg cursor-pointer">
                Consult Tarot Reader Online
              </span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
