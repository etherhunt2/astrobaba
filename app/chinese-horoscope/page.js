import Link from "next/link";

export default function ChineseHoroscope() {
  const animals = [
    { name: "Rat", icon: "🐀", years: "1984, 1996, 2008, 2020" },
    { name: "Ox", icon: "🐂", years: "1985, 1997, 2009, 2021" },
    { name: "Tiger", icon: "🐅", years: "1986, 1998, 2010, 2022" },
    { name: "Rabbit", icon: "🐇", years: "1987, 1999, 2011, 2023" },
    { name: "Dragon", icon: "🐉", years: "1988, 2000, 2012, 2024" },
    { name: "Snake", icon: "🐍", years: "1989, 2001, 2013, 2025" },
    { name: "Horse", icon: "🐎", years: "1990, 2002, 2014, 2026" },
    { name: "Goat", icon: "🐐", years: "1991, 2003, 2015, 2027" },
    { name: "Monkey", icon: "🐒", years: "1992, 2004, 2016, 2028" },
    { name: "Rooster", icon: "🐓", years: "1993, 2005, 2017, 2029" },
    { name: "Dog", icon: "🐕", years: "1994, 2006, 2018, 2030" },
    { name: "Pig", icon: "🐖", years: "1995, 2007, 2019, 2031" },
  ];

  return (
    <div className="bg-[#fffdfa] min-h-screen pb-20">
      <div className="bg-red-800 text-white py-16 text-center border-b-[10px] border-yellow-500">
        <h1 className="text-4xl md:text-6xl font-black mb-4 font-serif tracking-wide">Chinese Horoscope</h1>
        <p className="text-xl max-w-2xl mx-auto text-yellow-100">Discover your animal sign and read your detailed Chinese astrology predictions.</p>
      </div>

      <div className="container mx-auto px-4 py-16">
        <h2 className="text-3xl font-black text-center mb-12 text-gray-900">Select Your Zodiac Animal</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {animals.map((animal, i) => (
             <div key={i} className="bg-white rounded-[30px] p-6 text-center shadow-md border-2 border-red-50 hover:border-red-600 transition-all duration-300 cursor-pointer group hover:-translate-y-2 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-5 text-6xl transform rotate-12 group-hover:scale-150 transition-transform">
                  {animal.icon}
                </div>
                <div className="text-6xl mb-4 relative z-10">{animal.icon}</div>
                <h3 className="text-2xl font-black text-gray-900 mb-2 relative z-10">{animal.name}</h3>
                <p className="text-xs text-gray-500 font-bold relative z-10">{animal.years}</p>
             </div>
          ))}
        </div>
      </div>
    </div>
  );
}
