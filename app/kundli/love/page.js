import Link from "next/link";

export default function KundliLove() {
  return (
    <div className="bg-pink-50 min-h-screen pb-20 flex flex-col items-center">
      <div className="bg-pink-600 text-white w-full py-16 text-center">
        <h1 className="text-4xl md:text-5xl font-black mb-4">Love Compatibility Test</h1>
        <p className="text-lg max-w-2xl mx-auto text-pink-100">Check how compatible you are with your partner based on astrology.</p>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto bg-white rounded-[40px] shadow-xl p-8 md:p-12 border border-pink-100">
          <div className="text-center mb-10">
             <div className="text-7xl mb-4 animate-pulse">💖</div>
          </div>
          <div className="flex flex-col md:flex-row gap-8 items-center justify-center">
             <div className="w-full">
                <label className="block text-sm font-bold text-gray-700 mb-2 text-center">Your Zodiac Sign</label>
                <select className="w-full px-4 py-4 rounded-2xl border-2 border-gray-100 focus:border-pink-500 outline-none text-center text-lg font-bold">
                   <option>Aries</option><option>Taurus</option><option>Gemini</option>
                </select>
             </div>
             <div className="text-3xl text-pink-300 font-black">+</div>
             <div className="w-full">
                <label className="block text-sm font-bold text-gray-700 mb-2 text-center">Partner's Zodiac Sign</label>
                <select className="w-full px-4 py-4 rounded-2xl border-2 border-gray-100 focus:border-pink-500 outline-none text-center text-lg font-bold">
                   <option>Leo</option><option>Virgo</option><option>Libra</option>
                </select>
             </div>
          </div>
          <div className="mt-12 text-center">
            <button className="bg-pink-600 hover:bg-pink-700 text-white text-xl font-black px-12 py-4 rounded-full shadow-xl transition-all hover:scale-105 w-full md:w-auto">
              Calculate Compatibility
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
