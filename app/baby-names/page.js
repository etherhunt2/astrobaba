export default function BabyNames() {
  return (
    <div className="bg-pink-50 min-h-screen pb-20">
      <div className="bg-pink-500 text-white py-16 text-center">
        <h1 className="text-4xl md:text-5xl font-black mb-4">Hindu Baby Names by Nakshatra</h1>
        <p className="text-xl max-w-2xl mx-auto text-pink-100">Find the perfect, auspicious name for your newborn based on their birth star.</p>
      </div>

      <div className="container mx-auto px-4 py-16">
        <div className="max-w-3xl mx-auto bg-white rounded-[40px] shadow-xl p-8 md:p-12 border border-pink-100">
          <div className="text-center mb-10">
            <span className="text-6xl mb-4 block">👼</span>
            <h2 className="text-2xl font-black text-gray-900">Baby Name Calculator</h2>
            <p className="text-gray-500 font-medium mt-2">Enter the exact birth details to find the starting letter of the name according to Vedic Astrology.</p>
          </div>

          <div className="space-y-6">
             <div className="grid grid-cols-2 gap-4">
                <div>
                   <label className="block text-sm font-bold text-gray-700 mb-2">Gender</label>
                   <select className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-pink-500 outline-none bg-pink-50/50">
                      <option>Boy</option><option>Girl</option><option>Doesn't Matter</option>
                   </select>
                </div>
                <div>
                   <label className="block text-sm font-bold text-gray-700 mb-2">Birth Date</label>
                   <input type="date" className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-pink-500 outline-none bg-pink-50/50" />
                </div>
             </div>
             <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Time of Birth</label>
                <input type="time" className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-pink-500 outline-none bg-pink-50/50" />
             </div>
             <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Place of Birth</label>
                <input type="text" placeholder="Enter City Name" className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-pink-500 outline-none bg-pink-50/50" />
             </div>
             
             <button className="w-full bg-pink-600 hover:bg-pink-700 text-white font-black text-xl py-4 rounded-xl mt-4 shadow-lg transition-all hover:scale-105">
                Generate Letters & Names
             </button>
          </div>
        </div>
      </div>
    </div>
  );
}
