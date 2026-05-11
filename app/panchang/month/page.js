import Link from "next/link";

export default function PanchangMonth() {
  return (
    <div className="bg-[#fffcf5] min-h-screen pb-20">
      <div className="bg-[#f39c12] text-white py-12 text-center">
        <h1 className="text-4xl font-black mb-2">Monthly Panchang Calendar</h1>
        <p className="text-lg opacity-90 font-medium">Detailed Hindu calendar showing all Tithis, Nakshatras, and Vrats for the month.</p>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="max-w-5xl mx-auto bg-white rounded-[40px] shadow-lg border border-orange-100 overflow-hidden">
           <div className="bg-orange-50 p-6 border-b border-orange-100 flex justify-between items-center">
              <button className="text-orange-800 font-black hover:text-orange-500 transition-colors">← Previous Month</button>
              <h2 className="text-2xl font-black text-gray-900">May 2026</h2>
              <button className="text-orange-800 font-black hover:text-orange-500 transition-colors">Next Month →</button>
           </div>
           <div className="p-8 text-center py-32">
              <span className="text-6xl mb-4 block">📅</span>
              <h3 className="text-2xl font-bold text-gray-800 mb-2">Interactive Calendar View</h3>
              <p className="text-gray-500">Select any date to view detailed panchang information.</p>
              <Link href="/panchang" className="mt-8 bg-orange-600 text-white font-bold px-8 py-3 rounded-full hover:bg-orange-700 transition-all shadow-md inline-block">
                 View Today's Details
              </Link>
           </div>
        </div>
      </div>
    </div>
  );
}
