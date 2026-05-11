import Image from "next/image";
import Link from "next/link";

export const metadata = {
  title: "Yogi Live - Watch Live Astrology Sessions Online",
  description: "Watch live sessions from top astrologers, tarot readers, and numerologists. Ask questions and get instant guidance in real-time.",
};

export default function YogiLive() {
  const liveSessions = [
    { name: "Astro Sunita", title: "Aries Weekly Prediction", viewers: "1.2k", category: "Horoscope" },
    { name: "Tarot Rahul", title: "Love Tarot Reading Live", viewers: "850", category: "Tarot" },
    { name: "Acharya Deep", title: "Business Growth Tips", viewers: "2.1k", category: "Career" },
    { name: "Vastu Guru", title: "Home Vastu Correction", viewers: "600", category: "Vastu" },
    { name: "Numerologist Maya", title: "Calculate Your Fortune", viewers: "1.5k", category: "Numerology" },
    { name: "Dr. Surajyogi", title: "Vedic Solutions for Peace", viewers: "3k", category: "Vedic" },
  ];

  return (
    <div className="bg-[#111] min-h-screen pb-20 text-white">
      {/* Hero */}
      <div className="container mx-auto px-4 py-16">
        <div className="flex flex-col md:flex-row justify-between items-center gap-12">
           <div className="md:w-1/2">
              <div className="inline-flex items-center gap-2 bg-red-600 text-white px-4 py-1 rounded-full text-xs font-black uppercase mb-6 animate-pulse">
                 <span className="w-2 h-2 bg-white rounded-full"></span> Live Now
              </div>
              <h1 className="text-5xl md:text-7xl font-black mb-6 tracking-tight">Yogi <span className="text-red-600">Live</span></h1>
              <p className="text-xl text-gray-400 font-medium mb-10 leading-relaxed max-w-lg">
                Join live streaming sessions with India's most trusted astrologers. Ask your questions and get instant clarity for free in the chat.
              </p>
              <div className="flex items-center gap-6">
                 <div className="flex -space-x-3">
                   {[1,2,3,4].map(i => (
                     <div key={i} className="w-12 h-12 rounded-full border-4 border-[#111] bg-gray-700 overflow-hidden relative">
                       <Image src="/images/astrologer_placeholder_1777980727036.png" alt="User" fill className="object-cover" />
                     </div>
                   ))}
                   <div className="w-12 h-12 rounded-full border-4 border-[#111] bg-red-600 flex items-center justify-center text-xs font-black">+10k</div>
                 </div>
                 <span className="text-gray-500 font-bold">Waiting for you!</span>
              </div>
           </div>
           
           {/* Featured Live Preview */}
           <div className="md:w-1/2 w-full">
              <div className="relative aspect-video rounded-[40px] overflow-hidden border-4 border-red-600 shadow-[0_0_50px_rgba(220,38,38,0.3)] group cursor-pointer">
                 <Image src="/images/astrologer_placeholder_1777980727036.png" alt="Featured Live" fill className="object-cover" />
                 <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
                 <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-20 h-20 bg-red-600 rounded-full flex items-center justify-center shadow-2xl transform group-hover:scale-110 transition-all duration-500">
                       <span className="text-4xl">▶</span>
                    </div>
                 </div>
                 <div className="absolute bottom-8 left-8">
                    <h3 className="text-2xl font-black mb-2">Live with Dr. Surajyogi</h3>
                    <p className="text-red-500 font-black flex items-center gap-2">
                       <span className="w-2 h-2 bg-red-500 rounded-full"></span> 3,421 Watching
                    </p>
                 </div>
              </div>
           </div>
        </div>
      </div>

      {/* Live Grid */}
      <div className="container mx-auto px-4 py-20">
        <div className="flex justify-between items-center mb-12">
           <h2 className="text-3xl font-black">Upcoming & Live Sessions</h2>
           <div className="flex gap-4">
              <button className="px-6 py-2 bg-[#222] rounded-full font-bold text-sm hover:bg-[#333] transition-all">All</button>
              <button className="px-6 py-2 bg-red-600 rounded-full font-bold text-sm">Live</button>
              <button className="px-6 py-2 bg-[#222] rounded-full font-bold text-sm hover:bg-[#333] transition-all">Today</button>
           </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
           {liveSessions.map((session, i) => (
             <div key={i} className="bg-[#1a1a1a] rounded-[32px] overflow-hidden group hover:bg-[#222] transition-all duration-500 hover-lift border border-[#333] hover:border-red-600">
                <div className="relative aspect-[4/5] w-full">
                   <Image src="/images/astrologer_placeholder_1777980727036.png" alt={session.name} fill className="object-cover group-hover:scale-110 transition-all duration-700" />
                   <div className="absolute top-4 left-4 bg-red-600 text-white text-[10px] font-black px-3 py-1 rounded-full flex items-center gap-1 shadow-xl">
                      <span className="w-1.5 h-1.5 bg-white rounded-full"></span> LIVE
                   </div>
                   <div className="absolute bottom-4 left-4 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-black">
                      👥 {session.viewers} Watching
                   </div>
                </div>
                <div className="p-6">
                   <span className="text-red-500 text-[10px] font-black uppercase tracking-widest mb-2 block">{session.category}</span>
                   <h4 className="text-lg font-bold mb-1 line-clamp-1">{session.title}</h4>
                   <p className="text-gray-500 text-sm font-bold">{session.name}</p>
                   <button className="w-full mt-6 py-3 bg-red-600/10 text-red-600 rounded-2xl font-black group-hover:bg-red-600 group-hover:text-white transition-all shadow-sm">
                      Join Session
                   </button>
                </div>
             </div>
           ))}
        </div>
      </div>
    </div>
  );
}
