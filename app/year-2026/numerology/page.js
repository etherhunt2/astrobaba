import Link from "next/link";

export const metadata = {
  title: "Numerology 2026 - Yearly Predictions by Numbers",
  description: "Find out what 2026 holds for your Life Path and Destiny Number. Detailed numerology horoscope for all numbers 1 to 9.",
};

export default function Numerology2026() {
  return (
    <div className="bg-teal-50 min-h-screen pb-20">
      <div className="bg-teal-900 text-white py-16 text-center border-b-8 border-teal-500">
        <h1 className="text-4xl md:text-5xl font-black mb-4">Numerology Predictions 2026</h1>
        <p className="text-xl max-w-2xl mx-auto text-teal-100">See what your Life Path Number reveals about your luck, career, and love life in the upcoming year.</p>
      </div>

      <div className="container mx-auto px-4 py-16">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-black text-center mb-10 text-gray-900">Select Your Life Path Number</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
              <Link key={num} href={`#number-${num}`}>
                <div className="bg-white rounded-3xl p-8 text-center shadow-sm hover:shadow-xl border-2 border-transparent hover:border-teal-500 transition-all duration-300 group hover:-translate-y-2">
                  <div className="w-20 h-20 mx-auto rounded-full bg-teal-100 text-teal-700 text-4xl font-black flex items-center justify-center mb-6 group-hover:bg-teal-500 group-hover:text-white transition-colors shadow-inner">
                    {num}
                  </div>
                  <h3 className="text-2xl font-black text-gray-900 mb-2 group-hover:text-teal-600 transition-colors">Number {num}</h3>
                  <p className="text-gray-500 font-medium text-sm">Read full 2026 forecast →</p>
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-16 bg-white p-10 rounded-[40px] shadow-sm border border-gray-100 text-center">
            <h3 className="text-2xl font-black mb-4">Don't know your Life Path Number?</h3>
            <p className="text-gray-600 mb-8 max-w-xl mx-auto">Your life path number is derived from your birth date. Use our free calculator to find out your core numerology numbers instantly.</p>
            <Link href="/numerology" className="bg-teal-600 text-white font-black px-10 py-4 rounded-full hover:bg-teal-700 transition-all shadow-lg inline-block">
              Free Numerology Calculator
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
