export default function SessionBooking() {
  return (
    <div className="bg-purple-50 min-h-screen pb-20">
      <div className="bg-purple-900 text-white py-16 text-center">
        <h1 className="text-4xl md:text-5xl font-black mb-4">Book a Private Session</h1>
        <p className="text-xl max-w-2xl mx-auto text-purple-200">Schedule a 1-on-1 video or voice call with our premium experts.</p>
      </div>

      <div className="container mx-auto px-4 py-16">
        <div className="max-w-3xl mx-auto bg-white rounded-[40px] shadow-xl p-8 md:p-12 border border-purple-100">
          <h2 className="text-2xl font-black text-gray-900 mb-8 border-b border-purple-100 pb-4">Appointment Details</h2>
          <div className="space-y-6">
             <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Select Expert Category</label>
                <select className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-purple-500 outline-none">
                   <option>Vedic Astrologer</option>
                   <option>Tarot Reader</option>
                   <option>Numerologist</option>
                   <option>Vastu Expert</option>
                </select>
             </div>
             <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Preferred Date</label>
                <input type="date" className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-purple-500 outline-none" />
             </div>
             <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Preferred Time Slot</label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                   {['10:00 AM', '12:00 PM', '02:00 PM', '04:00 PM', '06:00 PM', '08:00 PM'].map((time, i) => (
                      <label key={i} className="border border-gray-200 p-3 rounded-xl text-center cursor-pointer hover:border-purple-500 hover:bg-purple-50 transition-all font-bold text-gray-700 text-sm">
                         <input type="radio" name="time" className="hidden" /> {time}
                      </label>
                   ))}
                </div>
             </div>
             <div className="pt-6">
                <button className="w-full bg-purple-600 hover:bg-purple-700 text-white font-black text-xl py-4 rounded-xl shadow-lg transition-all hover:scale-105">
                   Proceed to Payment
                </button>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}
