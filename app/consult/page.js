import Image from "next/image";
import Link from "next/link";

export const metadata = {
  title: "Talk to Astrologer - Online Astrology Consultation",
  description: "Connect with India's best astrologers online. Get instant consultation via call or chat for love, career, and life guidance.",
};

export default function Consult() {
  const astrologers = [
    { name: "Dr. Surajyogi", exp: "20 Years", rating: 4.9, reviews: "25000+", price: "₹55/min", status: "Online", lang: "English, Hindi", skill: "Vedic, Vastu" },
    { name: "Tarot Rheeti", exp: "12 Years", rating: 4.8, reviews: "18000+", price: "₹45/min", status: "Busy", lang: "English, Hindi", skill: "Tarot, Healing" },
    { name: "Astro Raman", exp: "25 Years", rating: 5.0, reviews: "35000+", price: "₹65/min", status: "Online", lang: "Hindi, Punjabi", skill: "Vedic, Nadi" },
    { name: "Acharya Sarthak", exp: "15 Years", rating: 4.7, reviews: "12000+", price: "₹40/min", status: "Offline", lang: "English, Hindi", skill: "Numerology" },
    { name: "Pandit Pankaj", exp: "18 Years", rating: 4.9, reviews: "22000+", price: "₹50/min", status: "Online", lang: "English, Hindi", skill: "Vedic, KP" },
    { name: "Tarot Ishani", exp: "8 Years", rating: 4.6, reviews: "9000+", price: "₹35/min", status: "Online", lang: "English, Bengali", skill: "Tarot, Psychic" },
  ];

  return (
    <div className="bg-gray-50 min-h-screen pb-20">
      {/* Banner */}
      <div className="bg-[var(--primary)] py-8">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl font-black text-gray-900 mb-2">Talk to Astrologers Online</h1>
          <p className="font-medium text-gray-800">Connect with expert astrologers for instant guidance and clarity.</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar */}
          <div className="lg:w-1/4">
            <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 sticky top-32">
              <h3 className="font-black text-xl mb-6">Filter By</h3>
              
              <div className="space-y-6">
                <div>
                  <h4 className="font-bold text-sm text-gray-500 uppercase tracking-widest mb-4">Skill</h4>
                  <div className="space-y-3">
                    {['Vedic Astrology', 'Tarot Reading', 'Numerology', 'Vastu', 'Psychic Reading'].map((skill) => (
                      <label key={skill} className="flex items-center gap-3 cursor-pointer group">
                        <input type="checkbox" className="w-5 h-5 accent-[var(--primary)]" />
                        <span className="text-gray-700 font-medium group-hover:text-[var(--primary-hover)]">{skill}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="font-bold text-sm text-gray-500 uppercase tracking-widest mb-4">Language</h4>
                  <div className="space-y-3">
                    {['English', 'Hindi', 'Punjabi', 'Bengali', 'Marathi'].map((lang) => (
                      <label key={lang} className="flex items-center gap-3 cursor-pointer group">
                        <input type="checkbox" className="w-5 h-5 accent-[var(--primary)]" />
                        <span className="text-gray-700 font-medium group-hover:text-[var(--primary-hover)]">{lang}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="font-bold text-sm text-gray-500 uppercase tracking-widest mb-4">Price Range</h4>
                  <input type="range" className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-[var(--primary)]" />
                  <div className="flex justify-between text-xs font-bold text-gray-500 mt-2">
                    <span>₹10/min</span>
                    <span>₹200/min</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Astrologer List */}
          <div className="lg:w-3/4">
            {/* Search Bar */}
            <div className="bg-white rounded-3xl p-4 shadow-sm border border-gray-100 mb-8 flex items-center gap-4">
              <span className="text-xl px-2">🔍</span>
              <input type="text" placeholder="Search by Name, Skill, or Language..." className="flex-1 outline-none font-medium text-gray-800" />
              <button className="bg-[var(--primary)] text-black px-6 py-2 rounded-2xl font-bold">Search</button>
            </div>

            {/* List */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {astrologers.map((astro, i) => (
                <div key={i} className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 hover:border-[var(--primary)] transition-all hover-lift flex gap-6 group">
                  <div className="relative w-24 h-24 sm:w-32 sm:h-32 rounded-3xl overflow-hidden shrink-0 border-4 border-gray-50 group-hover:border-[var(--primary)] transition-all">
                    <Image src="/images/astrologer_placeholder_1777980727036.png" alt={astro.name} fill className="object-cover" />
                    <div className={`absolute top-2 left-2 px-2 py-0.5 rounded-full text-[8px] font-black uppercase text-white shadow-sm ${
                      astro.status === 'Online' ? 'bg-green-500' : astro.status === 'Busy' ? 'bg-red-500' : 'bg-gray-400'
                    }`}>
                      {astro.status}
                    </div>
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-black text-xl text-gray-900">{astro.name}</h3>
                      <div className="flex items-center gap-1 bg-yellow-50 px-2 py-0.5 rounded-lg border border-yellow-200">
                        <span className="text-[var(--primary-hover)] text-xs font-black">{astro.rating} ★</span>
                      </div>
                    </div>
                    <p className="text-gray-500 text-xs font-bold mb-3">{astro.skill} • {astro.exp}</p>
                    <div className="space-y-1 mb-4">
                      <div className="flex items-center gap-2 text-xs font-medium text-gray-600">
                        <span>🗣️</span> {astro.lang}
                      </div>
                      <div className="flex items-center gap-2 text-xs font-medium text-gray-600">
                        <span>💬</span> {astro.reviews} consultations
                      </div>
                    </div>
                    <div className="flex items-center justify-between mt-auto">
                      <span className="font-black text-lg">{astro.price}<span className="text-[10px] text-gray-400 font-normal">/min</span></span>
                      <div className="flex gap-2">
                        <button className="w-10 h-10 rounded-xl bg-green-50 text-green-600 flex items-center justify-center hover:bg-green-600 hover:text-white transition-all shadow-sm">💬</button>
                        <button className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center hover:bg-blue-600 hover:text-white transition-all shadow-sm">📞</button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Pagination */}
            <div className="mt-12 flex justify-center gap-2">
              <button className="w-10 h-10 rounded-xl border border-gray-200 flex items-center justify-center font-bold text-gray-400 hover:border-[var(--primary)] hover:text-[var(--primary)] transition-all">←</button>
              {[1, 2, 3, 4, 5].map((p) => (
                <button key={p} className={`w-10 h-10 rounded-xl border flex items-center justify-center font-bold transition-all ${
                  p === 1 ? 'bg-[var(--primary)] border-[var(--primary)] text-black shadow-md' : 'border-gray-200 text-gray-400 hover:border-[var(--primary)] hover:text-[var(--primary)]'
                }`}>{p}</button>
              ))}
              <button className="w-10 h-10 rounded-xl border border-gray-200 flex items-center justify-center font-bold text-gray-400 hover:border-[var(--primary)] hover:text-[var(--primary)] transition-all">→</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
