import Link from "next/link";
import Image from "next/image";

export default function DailyHoroscope() {
  return (
    <div className="bg-gray-50 min-h-screen pb-20">
      <div className="bg-blue-900 text-white py-16 text-center">
        <h1 className="text-4xl md:text-5xl font-black mb-4">Daily Horoscope</h1>
        <p className="text-xl max-w-2xl mx-auto text-blue-100">Read your free daily astrology prediction for today.</p>
      </div>
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto bg-white p-10 rounded-[30px] shadow-lg text-center">
           <h2 className="text-2xl font-bold mb-6">Select your Zodiac Sign</h2>
           <p className="mb-10 text-gray-600">Get instant insights into your love life, career, and daily challenges.</p>
           {/* Reusing horoscope grid */}
           <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
             {['Aries', 'Taurus', 'Gemini', 'Cancer', 'Leo', 'Virgo', 'Libra', 'Scorpio', 'Sagittarius', 'Capricorn', 'Aquarius', 'Pisces'].map((sign, i) => (
                <Link key={i} href={`/horoscope`} className="p-4 border rounded-2xl hover:border-blue-500 hover:shadow-md transition-all font-bold text-gray-800">
                  {sign}
                </Link>
             ))}
           </div>
        </div>
      </div>
    </div>
  );
}
