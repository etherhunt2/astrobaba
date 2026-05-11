import Link from "next/link";
import Image from "next/image";

export default function PanchangToday() {
  const panchangDetails = [
    { label: "Tithi", value: "Shukla Chaturthi", icon: "🌙" },
    { label: "Nakshatra", value: "Rohini", icon: "✨" },
    { label: "Yoga", value: "Siddha", icon: "🧘" },
    { label: "Karana", value: "Vanija", icon: "🐂" },
  ];

  return (
    <div className="bg-[#fffcf5] min-h-screen pb-20">
      <div className="bg-[#d35400] text-white py-12 relative overflow-hidden text-center">
        <h1 className="text-4xl font-black mb-2 relative z-10">Today's Panchang</h1>
        <p className="text-lg opacity-90 font-medium relative z-10">Daily planetary positions and auspicious timings for today.</p>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto bg-white rounded-[40px] p-8 shadow-sm border border-gray-100">
          <h2 className="text-2xl font-black mb-8 border-b pb-4 border-gray-50 text-center">Today's Highlights</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {panchangDetails.map((item, i) => (
              <div key={i} className="flex items-center justify-between p-4 bg-orange-50 rounded-2xl">
                <div className="flex items-center gap-3">
                  <span className="text-2xl w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm">{item.icon}</span>
                  <span className="font-bold text-orange-900 uppercase text-xs tracking-widest">{item.label}</span>
                </div>
                <span className="font-black text-gray-900 text-sm">{item.value}</span>
              </div>
            ))}
          </div>
          <div className="mt-8 text-center">
             <Link href="/panchang" className="bg-orange-600 text-white font-bold px-8 py-3 rounded-full hover:bg-orange-700 transition-all shadow-md inline-block">
                View Detailed Panchang
             </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
