import Image from "next/image";

export default function VideoHub() {
  const videos = [
    { title: "Weekly Horoscope Predictions", views: "15k Views", duration: "10:05", cat: "Horoscope" },
    { title: "Learn Tarot Reading Basics", views: "45k Views", duration: "15:20", cat: "Tarot" },
    { title: "Vastu Tips for New Home", views: "30k Views", duration: "08:45", cat: "Vastu" },
    { title: "How to read your Janam Kundli", views: "100k Views", duration: "25:00", cat: "Kundli" },
    { title: "Numerology: Life Path Number 7", views: "12k Views", duration: "12:10", cat: "Numerology" },
    { title: "Planetary Transits in 2026", views: "50k Views", duration: "20:30", cat: "Transit" },
  ];

  return (
    <div className="bg-[#111] min-h-screen pb-20 text-white">
      <div className="py-16 text-center border-b border-gray-800">
        <h1 className="text-4xl md:text-5xl font-black mb-4">Astrology Videos</h1>
        <p className="text-xl text-gray-400">Watch our latest videos, daily predictions, and spiritual guidance.</p>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {videos.map((vid, i) => (
            <div key={i} className="group cursor-pointer">
              <div className="relative aspect-video rounded-3xl overflow-hidden mb-4 border border-gray-800 group-hover:border-red-600 transition-colors shadow-lg">
                 <Image src="/images/astrologer_placeholder_1777980727036.png" alt={vid.title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                 <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition-colors"></div>
                 <div className="absolute top-3 left-3 bg-red-600 text-[10px] font-black uppercase px-3 py-1 rounded-full">
                    {vid.cat}
                 </div>
                 <div className="absolute bottom-3 right-3 bg-black/80 px-2 py-1 rounded-md text-xs font-bold">
                    {vid.duration}
                 </div>
                 <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(220,38,38,0.5)]">
                       <span className="text-2xl ml-1">▶</span>
                    </div>
                 </div>
              </div>
              <h3 className="font-bold text-lg mb-1 group-hover:text-red-500 transition-colors line-clamp-2">{vid.title}</h3>
              <p className="text-gray-500 text-sm font-medium">{vid.views} • Team Astro Baba</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
