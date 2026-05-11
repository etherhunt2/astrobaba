import Link from "next/link";

export const metadata = {
  title: "Hindu Festivals 2026 - Dates, Calendar & Puja Muhurat",
  description: "Check out the comprehensive list of Indian festivals in 2026 with accurate dates, days, and auspicious puja timings.",
};

export default function Festivals() {
  const festivalsData = [
    { month: "January 2026", events: [{ date: "14 Jan", day: "Wednesday", name: "Makar Sankranti" }, { date: "15 Jan", day: "Thursday", name: "Pongal" }, { date: "26 Jan", day: "Monday", name: "Republic Day / Vasant Panchami" }] },
    { month: "February 2026", events: [{ date: "14 Feb", day: "Saturday", name: "Valentine's Day" }, { date: "18 Feb", day: "Wednesday", name: "Maha Shivaratri" }] },
    { month: "March 2026", events: [{ date: "03 Mar", day: "Tuesday", name: "Holi" }, { date: "22 Mar", day: "Sunday", name: "Chaitra Navratri Begins" }, { date: "30 Mar", day: "Monday", name: "Rama Navami" }] },
    { month: "April 2026", events: [{ date: "14 Apr", day: "Tuesday", name: "Baisakhi / Ambedkar Jayanti" }] },
    { month: "August 2026", events: [{ date: "15 Aug", day: "Saturday", name: "Independence Day" }, { date: "26 Aug", day: "Wednesday", name: "Raksha Bandhan" }] },
    { month: "October 2026", events: [{ date: "02 Oct", day: "Friday", name: "Gandhi Jayanti" }, { date: "18 Oct", day: "Sunday", name: "Dussehra" }] },
    { month: "November 2026", events: [{ date: "06 Nov", day: "Friday", name: "Dhanteras" }, { date: "08 Nov", day: "Sunday", name: "Diwali" }, { date: "10 Nov", day: "Tuesday", name: "Bhai Dooj" }] },
  ];

  return (
    <div className="bg-[#fdfaf5] min-h-screen pb-20">
      <div className="bg-orange-600 text-white py-16 relative overflow-hidden">
        <div className="container mx-auto px-4 text-center relative z-10">
          <h1 className="text-4xl md:text-5xl font-black mb-4">Hindu Festivals 2026</h1>
          <p className="text-xl max-w-2xl mx-auto text-orange-100">Plan your celebrations with our complete list of Indian festivals, fasts, and holidays for the year 2026.</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          {festivalsData.map((monthData, i) => (
            <div key={i} className="mb-10 bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
              <h2 className="bg-orange-50 text-orange-800 text-xl font-black py-4 px-6 border-b border-orange-100">
                {monthData.month}
              </h2>
              <div>
                {monthData.events.map((event, j) => (
                  <div key={j} className="flex flex-col sm:flex-row items-start sm:items-center p-6 border-b border-gray-50 hover:bg-gray-50 transition-colors">
                    <div className="w-32 mb-2 sm:mb-0 shrink-0">
                      <span className="bg-orange-100 text-orange-800 font-black text-sm px-3 py-1 rounded-full">{event.date}</span>
                    </div>
                    <div className="w-32 text-gray-500 font-bold text-sm shrink-0 mb-2 sm:mb-0">
                      {event.day}
                    </div>
                    <div className="flex-1">
                      <Link href="#" className="font-bold text-gray-900 text-lg hover:text-orange-600 transition-colors">
                        {event.name}
                      </Link>
                    </div>
                    <div className="shrink-0 mt-3 sm:mt-0">
                      <button className="text-orange-600 border border-orange-600 font-bold px-4 py-1.5 rounded-full text-xs hover:bg-orange-600 hover:text-white transition-all">
                        View Details
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
