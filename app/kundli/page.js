import Image from "next/image";

export const metadata = {
  title: "Free Kundli Maker - Online Janam Kundli Generation",
  description: "Generate your free online Janam Kundli (Birth Chart) with Astro Baba. Get detailed astrology reports and predictions based on your birth details.",
};

export default function Kundli() {
  return (
    <div className="bg-[#fdfaf5] min-h-screen pb-20">
      {/* Header */}
      <div className="bg-orange-600 text-white py-12">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold mb-4">Free Kundli Online</h1>
          <p className="text-lg max-w-2xl mx-auto text-orange-100">Get your detailed Janam Kundli based on Vedic Astrology for accurate life predictions.</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12 flex flex-col lg:flex-row gap-12">
        {/* Form Section */}
        <div className="lg:w-2/3">
          <div className="bg-white rounded-2xl shadow-md p-8 border border-orange-100">
            <h2 className="text-2xl font-bold mb-6 text-gray-800">Enter Your Birth Details</h2>
            
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Name</label>
                  <input type="text" placeholder="Enter your full name" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none transition" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Gender</label>
                  <select className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none transition bg-white">
                    <option>Select Gender</option>
                    <option>Male</option>
                    <option>Female</option>
                    <option>Other</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Date of Birth</label>
                <div className="grid grid-cols-3 gap-4">
                  <select className="w-full px-4 py-3 rounded-lg border border-gray-300 bg-white">
                    <option>Day</option>
                    {[...Array(31)].map((_, i) => <option key={i}>{i + 1}</option>)}
                  </select>
                  <select className="w-full px-4 py-3 rounded-lg border border-gray-300 bg-white">
                    <option>Month</option>
                    {['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'].map((m, i) => <option key={i}>{m}</option>)}
                  </select>
                  <select className="w-full px-4 py-3 rounded-lg border border-gray-300 bg-white">
                    <option>Year</option>
                    {[...Array(100)].map((_, i) => <option key={i}>{2026 - i}</option>)}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Time of Birth</label>
                <div className="grid grid-cols-3 gap-4">
                  <select className="w-full px-4 py-3 rounded-lg border border-gray-300 bg-white">
                    <option>HH</option>
                    {[...Array(12)].map((_, i) => <option key={i}>{String(i + 1).padStart(2, '0')}</option>)}
                  </select>
                  <select className="w-full px-4 py-3 rounded-lg border border-gray-300 bg-white">
                    <option>MM</option>
                    {[...Array(60)].map((_, i) => <option key={i}>{String(i).padStart(2, '0')}</option>)}
                  </select>
                  <select className="w-full px-4 py-3 rounded-lg border border-gray-300 bg-white">
                    <option>AM/PM</option>
                    <option>AM</option>
                    <option>PM</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Place of Birth</label>
                <input type="text" placeholder="Enter birth city" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none transition" />
              </div>

              <div className="pt-4">
                <button type="button" className="w-full bg-orange-600 hover:bg-orange-700 text-white font-bold py-4 rounded-lg text-lg transition-colors shadow-lg">
                  Generate Horoscope (Kundli)
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Info Section */}
        <div className="lg:w-1/3">
          <div className="bg-white rounded-2xl shadow-sm p-8 border border-gray-100 mb-6 sticky top-24">
            <h3 className="text-xl font-bold mb-4">What is a Kundli?</h3>
            <p className="text-gray-600 mb-4 text-sm leading-relaxed">
              A Kundli or Birth Chart is an astrological diagram mapping the position of the planets, sun, and moon at the exact time and place of your birth.
            </p>
            <ul className="space-y-3 mb-6">
              <li className="flex items-start gap-2 text-sm text-gray-700">
                <span className="text-green-500">✓</span> Predicts future events
              </li>
              <li className="flex items-start gap-2 text-sm text-gray-700">
                <span className="text-green-500">✓</span> Assesses career paths
              </li>
              <li className="flex items-start gap-2 text-sm text-gray-700">
                <span className="text-green-500">✓</span> Checks marriage compatibility (Kundli Milan)
              </li>
              <li className="flex items-start gap-2 text-sm text-gray-700">
                <span className="text-green-500">✓</span> Identifies planetary doshas
              </li>
            </ul>
            <div className="w-full h-48 relative rounded-lg overflow-hidden border border-gray-200">
               <Image src="/images/zodiac_wheel_1777980744765.png" alt="Kundli Sample" fill className="object-cover" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
