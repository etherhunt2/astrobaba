import Image from "next/image";

export const metadata = {
  title: "Daily Panchang - Today's Tithi, Nakshatra, and Muhurat",
  description: "Get the most accurate daily panchang for any location. Check today's Tithi, Nakshatra, Yoga, Karana, and Shubh Muhurat times.",
};

export default function Panchang() {
  const panchangDetails = [
    { label: "Tithi", value: "Shukla Chaturthi up to 04:30 PM", icon: "🌙" },
    { label: "Nakshatra", value: "Rohini up to 12:15 AM", icon: "✨" },
    { label: "Yoga", value: "Siddha up to 09:45 AM", icon: "🧘" },
    { label: "Karana", value: "Vanija up to 04:30 PM", icon: "🐂" },
    { label: "Sun Rise", value: "05:45 AM", icon: "🌅" },
    { label: "Sun Set", value: "06:50 PM", icon: "🌇" },
    { label: "Moon Rise", value: "08:15 AM", icon: "🌛" },
    { label: "Moon Set", value: "09:30 PM", icon: "🌜" },
  ];

  return (
    <div className="bg-[#fffcf5] min-h-screen pb-20">
      {/* Header */}
      <div className="bg-[#e67e22] text-white py-12 relative overflow-hidden">
        <div className="container mx-auto px-4 relative z-10">
          <h1 className="text-4xl font-black mb-4">Daily Panchang</h1>
          <p className="text-lg opacity-90 font-medium">Get accurate daily planetary information and auspicious timings.</p>
          
          <div className="mt-8 flex flex-wrap gap-4">
            <div className="bg-white/20 backdrop-blur-md border border-white/30 px-6 py-3 rounded-2xl flex items-center gap-3">
              <span>📍</span>
              <span className="font-bold">New Delhi, India</span>
              <span className="text-xs cursor-pointer hover:underline opacity-80">(Change)</span>
            </div>
            <div className="bg-white/20 backdrop-blur-md border border-white/30 px-6 py-3 rounded-2xl flex items-center gap-3">
              <span>📅</span>
              <span className="font-bold">May 05, 2026</span>
              <span className="text-xs cursor-pointer hover:underline opacity-80">(Change)</span>
            </div>
          </div>
        </div>
        <div className="absolute top-0 right-0 opacity-10 p-12 scale-150">
           <Image src="/images/zodiac_wheel_1777980744765.png" alt="Panchang Background" width={300} height={300} />
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Details */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-[40px] p-8 shadow-sm border border-gray-100 mb-8">
              <h2 className="text-2xl font-black mb-8 border-b pb-4 border-gray-50">Today's Panchang Highlights</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6">
                {panchangDetails.map((item, i) => (
                  <div key={i} className="flex items-center justify-between group">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl w-10 h-10 bg-gray-50 rounded-xl flex items-center justify-center group-hover:bg-[#fff9e6] transition-all">{item.icon}</span>
                      <span className="font-bold text-gray-500 uppercase text-[10px] tracking-widest">{item.label}</span>
                    </div>
                    <span className="font-black text-gray-800 text-sm text-right">{item.value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Muhurat Section */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-green-50 rounded-[40px] p-8 border border-green-100">
                <h3 className="text-xl font-black text-green-800 mb-6 flex items-center gap-2">
                   <span>✅</span> Shubh Muhurat
                </h3>
                <div className="space-y-4">
                   <div className="flex justify-between items-center border-b border-green-200 pb-3">
                      <span className="font-bold text-green-700">Abhijit Muhurat</span>
                      <span className="font-black text-green-900">11:45 AM - 12:35 PM</span>
                   </div>
                   <div className="flex justify-between items-center border-b border-green-200 pb-3">
                      <span className="font-bold text-green-700">Amrit Kaal</span>
                      <span className="font-black text-green-900">02:15 PM - 03:50 PM</span>
                   </div>
                   <div className="flex justify-between items-center pb-3">
                      <span className="font-bold text-green-700">Vijay Muhurat</span>
                      <span className="font-black text-green-9000">02:30 PM - 03:20 PM</span>
                   </div>
                </div>
              </div>

              <div className="bg-red-50 rounded-[40px] p-8 border border-red-100">
                <h3 className="text-xl font-black text-red-800 mb-6 flex items-center gap-2">
                   <span>❌</span> Ashubh Kaal
                </h3>
                <div className="space-y-4">
                   <div className="flex justify-between items-center border-b border-red-200 pb-3">
                      <span className="font-bold text-red-700">Rahu Kaal</span>
                      <span className="font-black text-red-900">03:30 PM - 05:05 PM</span>
                   </div>
                   <div className="flex justify-between items-center border-b border-red-200 pb-3">
                      <span className="font-bold text-red-700">Yamaganda</span>
                      <span className="font-black text-red-900">09:15 AM - 10:50 AM</span>
                   </div>
                   <div className="flex justify-between items-center pb-3">
                      <span className="font-bold text-red-700">Gulika Kaal</span>
                      <span className="font-black text-red-900">12:25 PM - 02:00 PM</span>
                   </div>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-8">
            <div className="bg-white rounded-[40px] p-8 shadow-sm border border-gray-100">
               <h3 className="font-black text-lg mb-4 text-gray-900">Hindu Calendar</h3>
               <p className="text-gray-500 text-sm font-medium mb-6 leading-relaxed">
                 Traditional Hindu calendar showing all festivals and vrats for the current month.
               </p>
               <button className="w-full bg-gray-900 text-white font-bold py-4 rounded-2xl hover:bg-black transition-all shadow-lg">
                 Download Full Calendar
               </button>
            </div>

            <div className="bg-gradient-to-br from-orange-400 to-orange-600 rounded-[40px] p-8 text-white">
               <h3 className="font-black text-lg mb-4">Plan Your Big Day?</h3>
               <p className="text-orange-50 text-sm mb-6 leading-relaxed">
                 Connect with our best Muhurat experts to find the most auspicious time for your marriage, business, or house warming.
               </p>
               <button className="w-full bg-white text-orange-600 font-black py-4 rounded-2xl hover:bg-orange-50 transition-all">
                 Consult Expert
               </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
