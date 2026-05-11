import Image from "next/image";
import Link from "next/link";

export const metadata = {
  title: "Astrology Blog - Latest Predictions, News and Spiritual Guidance",
  description: "Read the latest astrology articles, zodiac predictions, and spiritual tips on our official blog. Stay updated with the cosmic movements.",
};

export default function Blog() {
  const categories = ["All", "Horoscope", "Tarot", "Numerology", "Festivals", "Planetary Transit", "Vastu"];
  
  const posts = [
    { title: "How Planets Affect Your Career in 2026", cat: "Horoscope", date: "May 04, 2026", author: "Team Astro Baba" },
    { title: "The Power of Rudraksha: A Complete Guide", cat: "Spiritual", date: "May 02, 2026", author: "Astro Raman" },
    { title: "Finding Love Through Tarot Reading", cat: "Tarot", date: "Apr 30, 2026", author: "Tarot Rheeti" },
    { title: "Mercury Retrograde Survival Kit", cat: "Transit", date: "Apr 28, 2026", author: "Team Astro Baba" },
    { title: "Vastu Tips for Your New Home Office", cat: "Vastu", date: "Apr 25, 2026", author: "Vastu Expert" },
    { title: "The Magic of Number 7 in Numerology", cat: "Numerology", date: "Apr 22, 2026", author: "Maya" },
  ];

  return (
    <div className="bg-white min-h-screen pb-20">
      {/* Page Header */}
      <div className="bg-gray-50 py-16 border-b border-gray-100">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-black text-gray-900 mb-4">Astrology Blog</h1>
          <p className="text-lg text-gray-500 font-medium max-w-2xl mx-auto">Your daily source for spiritual insights, planetary movements, and cosmic guidance.</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        {/* Category Bar */}
        <div className="flex flex-wrap justify-center gap-2 mb-16">
          {categories.map((cat, i) => (
            <button key={i} className={`px-6 py-2 rounded-full font-bold transition-all border ${
              i === 0 ? 'bg-[var(--primary)] border-[var(--primary)] text-black' : 'bg-white border-gray-200 text-gray-600 hover:border-[var(--primary)] hover:text-[var(--primary)]'
            }`}>
              {cat}
            </button>
          ))}
        </div>

        {/* Featured Post */}
        <div className="mb-20">
          <div className="bg-gray-900 rounded-[50px] overflow-hidden flex flex-col lg:flex-row items-center hover-lift group cursor-pointer shadow-2xl">
            <div className="lg:w-1/2 relative h-[300px] lg:h-[500px] w-full">
               <Image src="/images/blog_thumbnail_1777980810087.png" alt="Featured Post" fill className="object-cover group-hover:scale-105 transition-all duration-700" />
            </div>
            <div className="lg:w-1/2 p-12 text-white">
               <span className="text-[var(--primary)] font-black text-xs uppercase tracking-widest mb-4 block">Featured Article</span>
               <h2 className="text-3xl md:text-5xl font-black mb-6 leading-tight">Everything You Need to Know About the Upcoming Lunar Eclipse</h2>
               <p className="text-gray-400 text-lg mb-8 leading-relaxed">
                 Discover how the alignment of the sun, moon, and earth will impact your zodiac sign and what spiritual practices you should follow during this powerful celestial event.
               </p>
               <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-[var(--primary)] text-black flex items-center justify-center font-black">A</div>
                  <div>
                    <p className="font-bold">Team Astro Baba</p>
                    <p className="text-xs text-gray-500">May 05, 2026 • 8 min read</p>
                  </div>
               </div>
            </div>
          </div>
        </div>

        {/* Post Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {posts.map((post, i) => (
            <div key={i} className="group cursor-pointer">
              <div className="relative aspect-[16/10] rounded-[40px] overflow-hidden mb-6 shadow-sm border border-gray-100 group-hover:shadow-xl transition-all duration-500">
                 <Image src="/images/blog_thumbnail_1777980810087.png" alt={post.title} fill className="object-cover group-hover:scale-110 transition-all duration-700" />
                 <div className="absolute top-4 left-4 bg-white/90 backdrop-blur text-black text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-tighter">
                   {post.cat}
                 </div>
              </div>
              <p className="text-xs font-bold text-gray-400 mb-3">{post.date} • {post.author}</p>
              <h3 className="text-2xl font-black text-gray-900 mb-4 group-hover:text-[var(--primary-hover)] transition-colors leading-tight">
                {post.title}
              </h3>
              <p className="text-gray-500 font-medium line-clamp-2 mb-6">
                Explore the hidden secrets and deeper meanings of astrology with our expert analysis...
              </p>
              <span className="font-black text-sm text-gray-900 flex items-center gap-2 group-hover:gap-4 transition-all">
                Read Article <span className="text-[var(--primary-hover)]">→</span>
              </span>
            </div>
          ))}
        </div>

        {/* Load More */}
        <div className="mt-20 flex justify-center">
           <button className="bg-white border-2 border-gray-900 text-gray-900 font-black px-12 py-4 rounded-full hover:bg-gray-900 hover:text-white transition-all shadow-lg">
             Explore More Articles
           </button>
        </div>
      </div>
    </div>
  );
}
