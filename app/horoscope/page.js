import Image from "next/image";
import Link from "next/link";

export const metadata = {
  title: "Today's Free Horoscope - Daily Astrology Predictions",
  description: "Read your daily free horoscope and astrology predictions for all zodiac signs. Get insights into your love, career, and daily life.",
};

export default function Horoscope() {
  const zodiacSigns = [
    { name: "Aries", date: "Mar 21 - Apr 19", icon: "♈" },
    { name: "Taurus", date: "Apr 20 - May 20", icon: "♉" },
    { name: "Gemini", date: "May 21 - Jun 20", icon: "♊" },
    { name: "Cancer", date: "Jun 21 - Jul 22", icon: "♋" },
    { name: "Leo", date: "Jul 23 - Aug 22", icon: "♌" },
    { name: "Virgo", date: "Aug 23 - Sep 22", icon: "♍" },
    { name: "Libra", date: "Sep 23 - Oct 22", icon: "♎" },
    { name: "Scorpio", date: "Oct 23 - Nov 21", icon: "♏" },
    { name: "Sagittarius", date: "Nov 22 - Dec 21", icon: "♐" },
    { name: "Capricorn", date: "Dec 22 - Jan 19", icon: "♑" },
    { name: "Aquarius", date: "Jan 20 - Feb 18", icon: "♒" },
    { name: "Pisces", date: "Feb 19 - Mar 20", icon: "♓" },
  ];

  return (
    <div className="bg-gray-50 min-h-screen pb-16">
      {/* Header Banner */}
      <div className="bg-blue-900 text-white py-12 relative overflow-hidden">
        <div className="absolute top-0 right-0 opacity-20 pointer-events-none">
          <Image src="/images/zodiac_wheel_1777980744765.png" alt="Zodiac Wheel" width={400} height={400} className="object-cover" />
        </div>
        <div className="container mx-auto px-4 relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Today's Horoscope</h1>
          <p className="text-lg max-w-2xl mx-auto text-blue-100">Find out what the stars have aligned for you today. Select your zodiac sign below to read your free daily horoscope prediction.</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        {/* Zodiac Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 max-w-5xl mx-auto mb-16">
          {zodiacSigns.map((sign, index) => (
            <Link key={index} href={`#${sign.name.toLowerCase()}`}>
              <div className="bg-white rounded-2xl p-6 text-center shadow-sm border border-transparent hover:border-[var(--primary)] hover:shadow-lg transition-all duration-300 hover-lift group">
                <div className="w-20 h-20 mx-auto rounded-full bg-blue-50 flex items-center justify-center text-4xl mb-4 group-hover:bg-[var(--primary)] group-hover:text-black transition-colors">
                  {sign.icon}
                </div>
                <h3 className="font-bold text-xl mb-1">{sign.name}</h3>
                <p className="text-xs text-gray-500">{sign.date}</p>
              </div>
            </Link>
          ))}
        </div>

        {/* Content Section */}
        <div className="max-w-4xl mx-auto bg-white p-8 md:p-12 rounded-2xl shadow-sm">
          <h2 className="text-2xl font-bold mb-4">How Can Daily Horoscopes Help You?</h2>
          <p className="text-gray-600 mb-4 leading-relaxed">
            Astrology provides a window into the cosmic energies that shape our daily experiences. By reading your daily horoscope, you can gain valuable insights into the challenges and opportunities that lie ahead. Whether it's making a crucial career decision, navigating relationship dynamics, or simply finding inner peace, the stars offer a guiding light.
          </p>
          <p className="text-gray-600 mb-6 leading-relaxed">
            Our expert astrologers meticulously analyze planetary transits and their impact on each zodiac sign to provide accurate and actionable predictions. Use these readings to prepare yourself, stay positive, and align your actions with the universe.
          </p>
          
          <div className="bg-yellow-50 border-l-4 border-[var(--primary)] p-6 rounded-r-xl">
            <h3 className="font-bold text-lg mb-2">Want a personalized reading?</h3>
            <p className="text-gray-700 mb-4">Get in-depth analysis of your birth chart and answers to your specific questions from our top astrologers.</p>
            <Link href="/consult" className="inline-block bg-[var(--primary)] text-black font-bold px-6 py-2 rounded-lg hover:bg-yellow-500 transition-colors">
              Chat with Astrologer Now
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
