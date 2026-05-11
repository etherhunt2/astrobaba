import Image from "next/image";
import Link from "next/link";

export const metadata = {
  title: "Tarot Reading 2026 - Free Yearly Tarot Predictions",
  description: "Get your free yearly tarot reading for 2026. Discover what the cards hold for your love, career, and spiritual growth.",
};

export default function Tarot2026() {
  const zodiacSigns = [
    { name: "Aries", icon: "♈" },
    { name: "Taurus", icon: "♉" },
    { name: "Gemini", icon: "♊" },
    { name: "Cancer", icon: "♋" },
    { name: "Leo", icon: "♌" },
    { name: "Virgo", icon: "♍" },
    { name: "Libra", icon: "♎" },
    { name: "Scorpio", icon: "♏" },
    { name: "Sagittarius", icon: "♐" },
    { name: "Capricorn", icon: "♑" },
    { name: "Aquarius", icon: "♒" },
    { name: "Pisces", icon: "♓" },
  ];

  return (
    <div className="bg-[#f8fafc] min-h-screen pb-20">
      {/* Hero Section */}
      <div className="bg-[#2d1b4e] text-white py-16 relative overflow-hidden text-center border-b-[6px] border-[#d4af37]">
        <div className="absolute inset-0 opacity-10">
           <Image src="/images/zodiac_wheel_1777980744765.png" alt="Tarot Background" fill className="object-cover" />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-[#d4af37] font-bold tracking-widest uppercase mb-4 text-sm">Yearly Prediction</div>
          <h1 className="text-4xl md:text-6xl font-black mb-6">Tarot Reading 2026</h1>
          <p className="text-xl max-w-3xl mx-auto text-gray-300 font-medium">
            Step into the mysterious world of Tarot to uncover what the year 2026 has destined for you. Select your zodiac sign below.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16">
        {/* Zodiac Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6 max-w-5xl mx-auto mb-20">
          {zodiacSigns.map((sign, index) => (
            <Link key={index} href={`#`}>
              <div className="bg-white rounded-[30px] p-6 text-center shadow-sm border-2 border-transparent hover:border-[#d4af37] transition-all duration-300 hover:-translate-y-2 hover:shadow-xl group">
                <div className="w-16 h-16 mx-auto rounded-full bg-purple-50 flex items-center justify-center text-3xl mb-4 group-hover:bg-[#2d1b4e] group-hover:text-white transition-colors">
                  {sign.icon}
                </div>
                <h3 className="font-bold text-gray-900">{sign.name}</h3>
              </div>
            </Link>
          ))}
        </div>

        {/* Article Section */}
        <div className="max-w-4xl mx-auto bg-white rounded-[40px] p-10 md:p-16 shadow-lg border border-gray-100">
          <h2 className="text-3xl font-black text-gray-900 mb-6">What does Tarot 2026 reveal?</h2>
          <div className="prose prose-lg text-gray-600 max-w-none">
            <p className="mb-6">
              The year 2026 is a period of immense transformation and spiritual awakening. According to Tarot, the major arcana cards governing this year suggest a shift towards collective consciousness and personal realization.
            </p>
            <p className="mb-6">
              Whether you are looking for answers about your career trajectory, seeking true love, or wanting to understand your financial stability, the Tarot 2026 predictions act as a guiding compass. The cards will not just predict but empower you to make the right choices.
            </p>
            <div className="bg-purple-50 p-8 rounded-2xl border-l-4 border-[#2d1b4e] my-10">
              <h3 className="text-2xl font-bold text-[#2d1b4e] mb-4">Talk to Expert Tarot Readers</h3>
              <p className="mb-6">Need a personalized reading? Our verified Tarot experts are online to guide you through your specific problems.</p>
              <Link href="/consult" className="inline-block bg-[#d4af37] text-[#2d1b4e] hover:bg-[#c29b2b] px-8 py-3 rounded-full font-bold transition-all shadow-md">
                Consult Now
              </Link>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4 mt-8">How to use this reading?</h3>
            <ul className="list-disc pl-6 space-y-3">
               <li>Select your sun sign or rising sign from the grid above.</li>
               <li>Read through the major themes (Love, Career, Finance).</li>
               <li>Reflect on the guidance provided by the specific card drawn for your sign.</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
