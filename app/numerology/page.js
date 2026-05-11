import Link from "next/link";

export const metadata = {
  title: "Numerology Predictions - Calculate Life Path Number",
  description: "Get daily numerology predictions and calculate your life path number for free. Explore the meaning of numbers in your life.",
};

export default function Numerology() {
  const numerologyCards = [
    { number: 1, title: "Life Path 1", desc: "The Leader" },
    { number: 2, title: "Life Path 2", desc: "The Peacemaker" },
    { number: 3, title: "Life Path 3", desc: "The Creative" },
    { number: 4, title: "Life Path 4", desc: "The Worker" },
    { number: 5, title: "Life Path 5", desc: "The Free Spirit" },
    { number: 6, title: "Life Path 6", desc: "The Nurturer" },
    { number: 7, title: "Life Path 7", desc: "The Seeker" },
    { number: 8, title: "Life Path 8", desc: "The Powerhouse" },
    { number: 9, title: "Life Path 9", desc: "The Humanitarian" },
  ];

  return (
    <div className="bg-[#f4f7f6] min-h-screen pb-20">
      {/* Header */}
      <div className="bg-teal-900 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-teal-300">Numerology Predictions</h1>
          <p className="text-xl max-w-2xl mx-auto text-teal-100">Unlock the secrets hidden in your birth date and name. Discover your life path, destiny, and soul urge numbers.</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        {/* Calculator Widget */}
        <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-lg p-8 -mt-24 relative z-10 border-t-4 border-teal-500 mb-16">
          <h2 className="text-2xl font-bold mb-6 text-center">Free Numerology Calculator</h2>
          <form className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">First Name</label>
                <input type="text" placeholder="Enter first name" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-teal-500 outline-none transition" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Last Name</label>
                <input type="text" placeholder="Enter last name" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-teal-500 outline-none transition" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Date of Birth</label>
              <div className="grid grid-cols-3 gap-4">
                <input type="number" placeholder="DD" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-teal-500 outline-none transition text-center" min="1" max="31" />
                <input type="number" placeholder="MM" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-teal-500 outline-none transition text-center" min="1" max="12" />
                <input type="number" placeholder="YYYY" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-teal-500 outline-none transition text-center" min="1900" max="2026" />
              </div>
            </div>
            <button type="button" className="w-full bg-teal-600 hover:bg-teal-700 text-white font-bold py-4 rounded-lg text-lg transition-colors">
              Calculate Now
            </button>
          </form>
        </div>

        {/* Life Path Grid */}
        <h2 className="text-3xl font-bold text-center mb-10">Explore Life Path Numbers</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {numerologyCards.map((card) => (
            <div key={card.number} className="bg-white rounded-xl p-8 text-center shadow-sm hover:shadow-xl border border-transparent hover:border-teal-400 transition-all duration-300 hover-lift cursor-pointer group">
              <div className="w-16 h-16 mx-auto rounded-full bg-teal-50 text-teal-600 text-3xl font-bold flex items-center justify-center mb-4 group-hover:bg-teal-500 group-hover:text-white transition-colors">
                {card.number}
              </div>
              <h3 className="text-xl font-bold mb-2">{card.title}</h3>
              <p className="text-gray-500">{card.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
