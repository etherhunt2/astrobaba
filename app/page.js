import Image from "next/image";
import Link from "next/link";

export default function Home() {
  const astrologers = [
    { name: "Astro Deepak", exp: "15 Years", rating: 4.9, price: "₹25/min", free: true },
    { name: "Tarot Bhakti", exp: "8 Years", rating: 4.8, price: "₹20/min", free: true },
    { name: "Astro Raman", exp: "20 Years", rating: 5.0, price: "₹30/min", free: true },
    { name: "Tarot Suman", exp: "5 Years", rating: 4.7, price: "₹15/min", free: true },
  ];

  const zodiacSigns = [
    { name: "Aries", icon: "♈" },
    { name: "Taurus", icon: "♉" },
    { name: "Gemini", icon: "♊" },
    { name: "Cancer", icon: "♋" },
    { name: "Leo", icon: "♌" },
    { name: "Virgo", icon: "♍" },
    { name: "Libra", icon: "♎" },
    { name: "Scorpio", icon: "♏" },
    { name: "Sagittarius", icon: "♐" },
    { name: "Capricorn", icon: "♑" },
    { name: "Aquarius", icon: "♒" },
    { name: "Pisces", icon: "♓" },
  ];

  return (
    <div className="flex flex-col gap-16 pb-20">
      {/* Enhanced Hero Section */}
      <section className="relative w-full min-h-[500px] bg-[#1a0b2e] flex items-center">
        {/* Background Image/Graphics */}
        <div className="absolute inset-0 z-0 overflow-hidden">
          <Image
            src="/images/astrobaba_hero_new.png"
            alt="Astrology Hero"
            fill
            className="object-cover opacity-80"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#1a0b2e] via-transparent to-transparent"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10 py-20">
          <div className="max-w-2xl text-white">
            <div className="inline-block bg-[var(--primary)] text-black px-4 py-1 rounded-full text-sm font-bold mb-6 animate-pulse">
              INDIA'S #1 ASTROLOGY PLATFORM
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-4 leading-tight">
              Confused? Get <br />
              <span className="text-[var(--primary)]">Instant Clarity</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-gray-200">
              Professional guidance for your life's Big Questions.
            </p>
            <div className="flex flex-wrap gap-4">
              <button className="bg-[var(--primary)] hover:bg-[var(--primary-hover)] text-black px-10 py-4 rounded-full text-xl font-black transition-all shadow-[0_0_30px_rgba(251,192,45,0.4)] transform hover:scale-105">
                First Chat FREE
              </button>
            </div>
          </div>
        </div>

        {/* Floating Quick Links */}
        <div className="absolute bottom-0 left-0 right-0 transform translate-y-80 md:translate-y-2/3 z-50">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { title: "Talk", icon: "📞", link: "/consult", color: "bg-white" },
                { title: "Love", icon: "❤️", link: "/consult", color: "bg-white" },
                { title: "Horoscope", icon: "⭐", link: "/horoscope", color: "bg-white" },
                { title: "Kundli", icon: "📜", link: "/kundli", color: "bg-white" },
              ].map((item, index) => (
                <Link key={index} href={item.link}>
                  <div className={`${item.color} rounded-2xl p-6 flex flex-col items-center justify-center text-center shadow-xl hover-lift border border-gray-100 group transition-all duration-300`}>
                    <div className="w-16 h-16 rounded-full bg-[var(--muted)] flex items-center justify-center text-3xl mb-3 group-hover:bg-[var(--primary)] group-hover:scale-110 transition-all">
                      {item.icon}
                    </div>
                    <span className="text-lg font-bold text-gray-800">{item.title}</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Added Spacer for floating cards */}
      <div className="h-32 md:h-22"></div>

      {/* Top Astrologers Section */}
      <section className="container mx-auto px-4">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h2 className="text-3xl font-black text-gray-900">Top Online Astrologers</h2>
            <p className="text-gray-500 font-medium">Verified experts available right now</p>
          </div>
          <Link href="/consult" className="bg-gray-100 hover:bg-[var(--primary)] text-gray-800 font-bold px-6 py-2 rounded-full transition-all">
            View All
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {astrologers.map((astro, i) => (
            <div key={i} className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 hover:border-[var(--primary)] transition-all hover-lift flex flex-col items-center text-center group">
              <div className="relative w-28 h-28 rounded-full overflow-hidden mb-4 border-4 border-gray-50 group-hover:border-[var(--primary)] transition-all">
                <Image
                  src="/images/astrologer_placeholder_1777980727036.png"
                  alt={astro.name}
                  fill
                  className="object-cover"
                />
                <div className="absolute bottom-1 right-3 bg-green-500 w-5 h-5 rounded-full border-4 border-white"></div>
              </div>
              <h3 className="font-black text-xl text-gray-900">{astro.name}</h3>
              <p className="text-gray-500 font-bold text-sm mb-2">{astro.exp} • {astro.rating} ★</p>

              <div className="bg-yellow-50 text-[var(--primary-hover)] font-black text-xs px-4 py-1 rounded-full mb-4">
                POPULAR ASTROLOGER
              </div>

              <div className="flex gap-2 w-full mt-auto">
                <button className="flex-1 py-3 bg-green-50 text-green-700 rounded-xl font-bold hover:bg-green-600 hover:text-white transition-all flex items-center justify-center gap-2">
                  <span>💬</span> Chat
                </button>
                <button className="flex-1 py-3 bg-blue-50 text-blue-700 rounded-xl font-bold hover:bg-blue-600 hover:text-white transition-all flex items-center justify-center gap-2">
                  <span>📞</span> Call
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Yogi Live Mock Section */}
      <section className="bg-red-50 py-16">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center mb-10">
            <div>
              <h2 className="text-3xl font-black text-gray-900 flex items-center gap-3">
                <span className="w-3 h-3 bg-red-600 rounded-full animate-ping"></span>
                Yogi Live
              </h2>
              <p className="text-gray-500 font-medium">Watch live sessions from our experts</p>
            </div>
            <Link href="/yogi-live" className="text-red-600 font-bold hover:underline">See All Live Sessions →</Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {[1, 2, 3, 4, 5].map((item) => (
              <div key={item} className="relative aspect-[9/16] rounded-3xl overflow-hidden shadow-xl hover-lift cursor-pointer group">
                <Image src="/images/astrologer_placeholder_1777980727036.png" alt="Live Session" fill className="object-cover group-hover:scale-110 transition-all duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20"></div>
                <div className="absolute top-4 left-4 bg-red-600 text-white text-[10px] font-black px-3 py-1 rounded-full flex items-center gap-1">
                  <span className="w-1.5 h-1.5 bg-white rounded-full"></span> LIVE
                </div>
                <div className="absolute bottom-4 left-4 right-4">
                  <h4 className="text-white font-bold text-sm">Session with Astro Sunita</h4>
                  <p className="text-gray-300 text-xs">Aries Weekly Prediction</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Today's Prediction Grid */}
      <section className="container mx-auto px-4 py-16 bg-white">
        <h2 className="text-3xl font-black text-center mb-12 text-gray-900">Your Today's Prediction</h2>
        <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-8">
          {zodiacSigns.map((sign, i) => (
            <Link key={i} href={`/horoscope`}>
              <div className="flex flex-col items-center justify-center group cursor-pointer">
                <div className="w-24 h-24 rounded-full bg-gray-50 flex items-center justify-center text-4xl mb-4 group-hover:bg-[var(--primary)] group-hover:rotate-12 transition-all duration-500 shadow-sm border border-gray-100">
                  {sign.icon}
                </div>
                <span className="font-bold text-gray-800 group-hover:text-[var(--primary-hover)] transition-colors">{sign.name}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Consultation Categories */}
      <section className="bg-gray-50 py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-black text-center mb-16">Connect with Best Astrologers for you</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
            {[
              { name: 'Love & Relationship', icon: '❤️' },
              { name: 'Marriage', icon: '💍' },
              { name: 'Career & Jobs', icon: '💼' },
              { name: 'Business & Finance', icon: '💰' },
              { name: 'Health', icon: '🏥' },
              { name: 'Legal Matters', icon: '⚖️' },
            ].map((cat, i) => (
              <div key={i} className="bg-white p-6 rounded-3xl text-center shadow-sm hover:shadow-xl border border-gray-100 transition-all hover-lift cursor-pointer">
                <div className="text-4xl mb-4">{cat.icon}</div>
                <h4 className="font-bold text-gray-800 text-sm leading-tight">{cat.name}</h4>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Free Readings - More Modern */}
      <section className="container mx-auto px-4 py-20">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12">
          <div>
            <h2 className="text-3xl font-black text-gray-900">Explore Free Astrology Readings</h2>
            <p className="text-gray-500 font-medium max-w-xl">Get instant insights with our curated free tools and calculators designed by top experts.</p>
          </div>
          <Link href="/free-readings" className="text-[var(--primary-hover)] font-black hover:underline mt-4 md:mt-0">View All Free Services →</Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            { title: "Daily Horoscope", desc: "Know what your stars say about your day.", icon: "⭐", bg: "bg-blue-50" },
            { title: "Kundli Matching", desc: "Check compatibility with your partner.", icon: "📜", bg: "bg-orange-50" },
            { title: "Numerology", desc: "Discover the magic of numbers in your life.", icon: "🔢", bg: "bg-teal-50" },
            { title: "Tarot Reading", desc: "Get answers to your questions with Tarot.", icon: "🃏", bg: "bg-purple-50" },
            { title: "Baby Names", desc: "Find the perfect name for your little one.", icon: "👶", bg: "bg-pink-50" },
            { title: "Panchang", icon: "📅", desc: "Accurate daily panchang for any location.", bg: "bg-yellow-50" },
          ].map((item, i) => (
            <Link key={i} href="/">
              <div className={`${item.bg} p-8 rounded-[40px] hover-lift group relative overflow-hidden h-full min-h-[200px]`}>
                <div className="relative z-10">
                  <span className="text-5xl mb-6 block group-hover:scale-125 transition-all duration-500">{item.icon}</span>
                  <h3 className="font-black text-2xl mb-3 text-gray-900">{item.title}</h3>
                  <p className="text-gray-600 font-medium">{item.desc}</p>
                </div>
                <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-all text-9xl">
                  {item.icon}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Blogs Section */}
      <section className="container mx-auto px-4 bg-gray-50 py-10 rounded-2xl">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl md:text-3xl font-bold">Latest Astrology Blogs</h2>
          <Link href="/blog" className="text-[var(--primary)] font-semibold hover:underline">View All</Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            "How Planets Affect Your Career in 2026",
            "The Power of Rudraksha: A Complete Guide",
            "Finding Love Through Tarot Reading",
          ].map((title, i) => (
            <div key={i} className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all hover-lift">
              <div className="relative h-48 w-full">
                <Image src="/images/blog_thumbnail_1777980810087.png" alt="Blog Thumbnail" fill className="object-cover" />
              </div>
              <div className="p-5">
                <p className="text-sm text-[var(--primary)] font-semibold mb-2">Astrology</p>
                <h3 className="font-bold text-lg mb-3 line-clamp-2">{title}</h3>
                <p className="text-gray-500 text-sm mb-4">Discover the hidden secrets of astrology and how it impacts your daily life choices...</p>
                <Link href={`/blog`} className="text-[var(--primary)] font-semibold flex items-center gap-1 hover:underline">
                  Read More <span>→</span>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Trust Stats */}
      <section className="container mx-auto px-4 py-8">
        <div className="bg-[#fff9e6] rounded-2xl p-8 flex flex-wrap justify-around text-center gap-6 border border-[var(--primary)]/30">
          <div>
            <h4 className="text-3xl font-bold text-black mb-1">25+</h4>
            <p className="text-gray-600 font-medium">Years of Trust</p>
          </div>
          <div>
            <h4 className="text-3xl font-bold text-black mb-1">50M+</h4>
            <p className="text-gray-600 font-medium">Happy Customers</p>
          </div>
          <div>
            <h4 className="text-3xl font-bold text-black mb-1">5000+</h4>
            <p className="text-gray-600 font-medium">Verified Astrologers</p>
          </div>
          <div>
            <h4 className="text-3xl font-bold text-black mb-1">86</h4>
            <p className="text-gray-600 font-medium">Countries</p>
          </div>
        </div>
      </section>
    </div>
  );
}
