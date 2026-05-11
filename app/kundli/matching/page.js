export const metadata = {
  title: "Free Kundli Matching - Guna Milan for Marriage",
  description: "Check marriage compatibility with our free Kundli Matching tool. Get detailed AshtaKoot Guna Milan report.",
};

export default function KundliMatching() {
  return (
    <div className="bg-[#fcf7f7] min-h-screen pb-20">
      <div className="bg-red-700 text-white py-16 text-center">
        <h1 className="text-4xl font-black mb-4">Kundli Matching (Guna Milan)</h1>
        <p className="text-lg max-w-2xl mx-auto text-red-100">Enter birth details of boy and girl to check marriage compatibility.</p>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="max-w-6xl mx-auto bg-white rounded-[40px] shadow-lg border border-red-50 p-8 md:p-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            
            {/* Boy's Details */}
            <div className="space-y-6">
              <h2 className="text-2xl font-black text-blue-800 flex items-center gap-2 border-b-2 border-blue-100 pb-2">
                <span>👨</span> Boy's Details
              </h2>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Name</label>
                <input type="text" placeholder="Enter boy's name" className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-blue-500 outline-none bg-blue-50/30" />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Date of Birth</label>
                <div className="flex gap-2">
                  <input type="number" placeholder="DD" className="w-1/3 px-4 py-3 rounded-xl border border-gray-300 focus:border-blue-500 outline-none text-center" />
                  <input type="number" placeholder="MM" className="w-1/3 px-4 py-3 rounded-xl border border-gray-300 focus:border-blue-500 outline-none text-center" />
                  <input type="number" placeholder="YYYY" className="w-1/3 px-4 py-3 rounded-xl border border-gray-300 focus:border-blue-500 outline-none text-center" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Time of Birth</label>
                <div className="flex gap-2">
                  <input type="number" placeholder="HH" className="w-1/3 px-4 py-3 rounded-xl border border-gray-300 focus:border-blue-500 outline-none text-center" />
                  <input type="number" placeholder="MM" className="w-1/3 px-4 py-3 rounded-xl border border-gray-300 focus:border-blue-500 outline-none text-center" />
                  <select className="w-1/3 px-4 py-3 rounded-xl border border-gray-300 focus:border-blue-500 outline-none">
                     <option>AM</option><option>PM</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Place of Birth</label>
                <input type="text" placeholder="Enter birth city" className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-blue-500 outline-none bg-blue-50/30" />
              </div>
            </div>

            {/* Girl's Details */}
            <div className="space-y-6">
              <h2 className="text-2xl font-black text-pink-700 flex items-center gap-2 border-b-2 border-pink-100 pb-2">
                <span>👩</span> Girl's Details
              </h2>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Name</label>
                <input type="text" placeholder="Enter girl's name" className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-pink-500 outline-none bg-pink-50/30" />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Date of Birth</label>
                <div className="flex gap-2">
                  <input type="number" placeholder="DD" className="w-1/3 px-4 py-3 rounded-xl border border-gray-300 focus:border-pink-500 outline-none text-center" />
                  <input type="number" placeholder="MM" className="w-1/3 px-4 py-3 rounded-xl border border-gray-300 focus:border-pink-500 outline-none text-center" />
                  <input type="number" placeholder="YYYY" className="w-1/3 px-4 py-3 rounded-xl border border-gray-300 focus:border-pink-500 outline-none text-center" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Time of Birth</label>
                <div className="flex gap-2">
                  <input type="number" placeholder="HH" className="w-1/3 px-4 py-3 rounded-xl border border-gray-300 focus:border-pink-500 outline-none text-center" />
                  <input type="number" placeholder="MM" className="w-1/3 px-4 py-3 rounded-xl border border-gray-300 focus:border-pink-500 outline-none text-center" />
                  <select className="w-1/3 px-4 py-3 rounded-xl border border-gray-300 focus:border-pink-500 outline-none">
                     <option>AM</option><option>PM</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Place of Birth</label>
                <input type="text" placeholder="Enter birth city" className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-pink-500 outline-none bg-pink-50/30" />
              </div>
            </div>

          </div>

          <div className="mt-12 text-center border-t border-gray-100 pt-8">
            <button className="bg-red-600 hover:bg-red-700 text-white text-xl font-black px-12 py-4 rounded-full shadow-xl hover:shadow-red-500/30 transition-all hover:scale-105">
              Check Compatibility
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
