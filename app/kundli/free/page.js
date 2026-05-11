import Link from "next/link";

export default function FreeKundli() {
  return (
    <div className="bg-[#f0f9ff] min-h-screen pb-20">
      <div className="bg-[#0284c7] text-white py-16 text-center">
        <h1 className="text-4xl md:text-5xl font-black mb-4">Free Janam Kundli Online</h1>
        <p className="text-lg max-w-2xl mx-auto text-blue-100">Get your detailed birth chart and personalized astrology report instantly.</p>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="max-w-3xl mx-auto bg-white rounded-[40px] shadow-lg border border-blue-50 p-8 md:p-12">
           <h2 className="text-2xl font-black text-gray-900 mb-8 text-center border-b pb-4">Enter Birth Details</h2>
           <div className="space-y-6">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Name</label>
                <input type="text" placeholder="Enter your full name" className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-blue-500 outline-none bg-blue-50/30" />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Gender</label>
                <div className="flex gap-4">
                   <label className="flex-1 border p-3 rounded-xl flex items-center justify-center gap-2 cursor-pointer hover:bg-blue-50 hover:border-blue-500 transition-colors">
                      <input type="radio" name="gender" /> <span className="font-bold text-gray-700">Male</span>
                   </label>
                   <label className="flex-1 border p-3 rounded-xl flex items-center justify-center gap-2 cursor-pointer hover:bg-blue-50 hover:border-blue-500 transition-colors">
                      <input type="radio" name="gender" /> <span className="font-bold text-gray-700">Female</span>
                   </label>
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Date of Birth</label>
                <input type="date" className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-blue-500 outline-none bg-blue-50/30" />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Time of Birth</label>
                <input type="time" className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-blue-500 outline-none bg-blue-50/30" />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Place of Birth</label>
                <input type="text" placeholder="Enter birth city" className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-blue-500 outline-none bg-blue-50/30" />
              </div>
           </div>
           <div className="mt-10">
             <button className="w-full bg-[#0284c7] hover:bg-blue-700 text-white font-black text-xl py-4 rounded-full shadow-lg transition-all hover:scale-[1.02]">
                Generate Horoscope
             </button>
           </div>
        </div>
      </div>
    </div>
  );
}
