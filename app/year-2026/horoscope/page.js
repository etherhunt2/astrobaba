import Link from "next/link";

export default function Horoscope2026() {
  const zodiacSigns = [
    { name: "Aries", icon: "♈" }, { name: "Taurus", icon: "♉" }, { name: "Gemini", icon: "♊" },
    { name: "Cancer", icon: "♋" }, { name: "Leo", icon: "♌" }, { name: "Virgo", icon: "♍" },
    { name: "Libra", icon: "♎" }, { name: "Scorpio", icon: "♏" }, { name: "Sagittarius", icon: "♐" },
    { name: "Capricorn", icon: "♑" }, { name: "Aquarius", icon: "♒" }, { name: "Pisces", icon: "♓" },
  ];

  return (
    <div className="bg-gray-50 min-h-screen pb-20">
      <div className="bg-blue-900 text-white py-16 text-center border-b-4 border-blue-500">
        <h1 className="text-4xl md:text-6xl font-black mb-4">Horoscope 2026</h1>
        <p className="text-xl max-w-2xl mx-auto text-blue-100">Comprehensive yearly astrology predictions for all 12 zodiac signs.</p>
      </div>

      <div className="container mx-auto px-4 py-16">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-black text-center mb-10 text-gray-900">Choose Your Zodiac Sign</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {zodiacSigns.map((sign, i) => (
              <Link key={i} href={`/horoscope`}>
                <div className="bg-white p-8 rounded-3xl text-center shadow-sm hover:shadow-xl border border-gray-100 hover:border-blue-500 transition-all duration-300 group hover:-translate-y-2">
                  <div className="text-5xl text-blue-500 mb-4 group-hover:scale-125 transition-transform">{sign.icon}</div>
                  <h3 className="font-black text-xl text-gray-900">{sign.name}</h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
