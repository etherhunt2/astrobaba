import Link from "next/link";

export default function WeeklyHoroscope() {
  return (
    <div className="bg-gray-50 min-h-screen pb-20">
      <div className="bg-indigo-900 text-white py-16 text-center">
        <h1 className="text-4xl md:text-5xl font-black mb-4">Weekly Horoscope</h1>
        <p className="text-xl max-w-2xl mx-auto text-indigo-100">Plan your week ahead with accurate astrology predictions.</p>
      </div>
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto bg-white p-10 rounded-[30px] shadow-lg text-center">
           <h2 className="text-2xl font-bold mb-6">Select your Zodiac Sign</h2>
           <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
             {['Aries', 'Taurus', 'Gemini', 'Cancer', 'Leo', 'Virgo', 'Libra', 'Scorpio', 'Sagittarius', 'Capricorn', 'Aquarius', 'Pisces'].map((sign, i) => (
                <Link key={i} href={`/horoscope`} className="p-4 border rounded-2xl hover:border-indigo-500 hover:shadow-md transition-all font-bold text-gray-800">
                  {sign}
                </Link>
             ))}
           </div>
        </div>
      </div>
    </div>
  );
}
