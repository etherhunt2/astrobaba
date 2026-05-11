import Image from "next/image";
import Link from "next/link";

export const metadata = {
  title: "Astro Baba Store - Buy Authentic Rudraksha, Crystals & Gemstones",
  description: "Shop for authentic and energized astrology products like Rudraksha, Karungali, Crystals, and Evil Eye products at Astro Baba Store.",
};

export default function Store() {
  const categories = [
    { name: "Rudraksha", icon: "📿" },
    { name: "Karungali", icon: "🪵" },
    { name: "Crystals", icon: "💎" },
    { name: "Evil Eye", icon: "🧿" },
    { name: "Gemstones", icon: "💍" },
    { name: "Yantras", icon: "🕉️" },
  ];

  const products = [
    {
      id: 1,
      name: "Original 5 Mukhi Nepal Rudraksha",
      category: "Rudraksha",
      price: "₹1,299",
      oldPrice: "₹1,999",
      rating: 4.8,
      reviews: 124,
      image: "/images/store_rudraksha_1777980771004.png",
      tag: "Best Seller"
    },
    {
      id: 2,
      name: "Amethyst Crystal Tower for Healing",
      category: "Crystals",
      price: "₹899",
      oldPrice: "₹1,299",
      rating: 4.9,
      reviews: 86,
      image: "/images/store_crystal_1777980788843.png",
      tag: "Trending"
    },
    {
      id: 3,
      name: "Karungali Mala 108 Beads Original",
      category: "Karungali",
      price: "₹1,499",
      oldPrice: "₹2,199",
      rating: 4.7,
      reviews: 210,
      image: "/images/store_rudraksha_1777980771004.png",
      tag: "Limited Stock"
    },
    {
      id: 4,
      name: "Clear Quartz Crystal Bracelet",
      category: "Crystals",
      price: "₹599",
      oldPrice: "₹899",
      rating: 4.6,
      reviews: 45,
      image: "/images/store_crystal_1777980788843.png",
      tag: "New"
    },
    {
      id: 5,
      name: "Gauri Shankar Rudraksha Premium",
      category: "Rudraksha",
      price: "₹3,499",
      oldPrice: "₹4,999",
      rating: 5.0,
      reviews: 32,
      image: "/images/store_rudraksha_1777980771004.png",
    },
    {
      id: 6,
      name: "Rose Quartz Love Crystal Tree",
      category: "Crystals",
      price: "₹1,199",
      oldPrice: "₹1,599",
      rating: 4.8,
      reviews: 112,
      image: "/images/store_crystal_1777980788843.png",
    }
  ];

  return (
    <div className="bg-[#fcfaf7] min-h-screen pb-20">
      {/* Store Header Banner */}
      <div className="bg-gradient-to-r from-gray-900 to-gray-800 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-[var(--primary)]">Astro Baba Divine Store</h1>
          <p className="text-xl max-w-2xl mx-auto text-gray-300">100% Authentic, Lab Certified & Energized Products to bring peace, prosperity, and positivity into your life.</p>
        </div>
      </div>

      {/* Category Navigation */}
      <div className="bg-white shadow-sm border-b border-gray-100 sticky top-[72px] z-40">
        <div className="container mx-auto px-4 py-4 overflow-x-auto">
          <div className="flex justify-center space-x-8 min-w-max">
            {categories.map((cat, index) => (
              <div key={index} className="flex flex-col items-center cursor-pointer group hover-lift">
                <div className="w-16 h-16 rounded-full bg-[var(--muted)] border border-transparent group-hover:border-[var(--primary)] flex items-center justify-center text-2xl shadow-sm transition-all mb-2 group-hover:bg-yellow-50">
                  {cat.icon}
                </div>
                <span className="text-sm font-semibold text-gray-700 group-hover:text-[var(--primary)] transition-colors">{cat.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        {/* Featured Banner */}
        <div className="bg-white rounded-2xl overflow-hidden shadow-md mb-12 flex flex-col md:flex-row hover-lift transition-all duration-300">
          <div className="md:w-1/2 p-8 flex flex-col justify-center bg-yellow-50/50">
            <span className="bg-[var(--primary)] text-black text-xs font-bold px-3 py-1 rounded-full w-max mb-4 uppercase tracking-wider">Deal of the Day</span>
            <h2 className="text-3xl font-bold mb-4">Powerful Karungali Strength</h2>
            <p className="text-gray-600 mb-6">Enhance your spiritual journey and find strength in every bead. Get flat 30% off on all Karungali products today.</p>
            <button className="bg-black hover:bg-gray-800 text-white px-8 py-3 rounded-lg font-bold w-max transition-colors">
              Shop Now
            </button>
          </div>
          <div className="md:w-1/2 relative min-h-[300px]">
             <Image src="/images/store_rudraksha_1777980771004.png" alt="Featured Product" fill className="object-cover" />
          </div>
        </div>

        {/* Product Grid */}
        <div className="flex justify-between items-end mb-8 border-b pb-4">
          <h2 className="text-3xl font-bold">Best Sellers</h2>
          <div className="flex gap-2">
             <button className="p-2 border rounded hover:bg-gray-100 transition">←</button>
             <button className="p-2 border rounded hover:bg-gray-100 transition">→</button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {products.map((product) => (
            <div key={product.id} className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl border border-gray-100 transition-all duration-300 hover-lift group flex flex-col">
              <div className="relative h-64 w-full bg-gray-50 overflow-hidden">
                {product.tag && (
                  <div className="absolute top-3 left-3 bg-[var(--primary)] text-black text-xs font-bold px-3 py-1 rounded-full z-10 shadow-sm">
                    {product.tag}
                  </div>
                )}
                <button className="absolute top-3 right-3 w-8 h-8 bg-white rounded-full flex items-center justify-center text-gray-400 hover:text-red-500 hover:bg-red-50 transition z-10 shadow-sm">
                  ♡
                </button>
                <Image 
                  src={product.image} 
                  alt={product.name} 
                  fill 
                  className="object-cover group-hover:scale-105 transition-transform duration-500" 
                />
              </div>
              <div className="p-5 flex flex-col flex-grow">
                <div className="text-xs text-gray-500 mb-2 font-medium uppercase tracking-wider">{product.category}</div>
                <h3 className="font-bold text-gray-800 mb-2 line-clamp-2 min-h-[3rem]">{product.name}</h3>
                <div className="flex items-center gap-1 mb-3">
                  <span className="text-[var(--primary)] text-sm">★★★★★</span>
                  <span className="text-xs text-gray-500">({product.reviews})</span>
                </div>
                <div className="mt-auto">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="text-xl font-bold">{product.price}</span>
                    <span className="text-sm text-gray-400 line-through">{product.oldPrice}</span>
                  </div>
                  <button className="w-full bg-white border-2 border-[var(--primary)] text-black font-bold py-2 rounded-lg hover:bg-[var(--primary)] transition-colors">
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {/* SEO Content Section */}
        <div className="mt-20 bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
          <h2 className="text-2xl font-bold mb-4">Why Buy from Astro Baba Store?</h2>
          <div className="grid md:grid-cols-3 gap-8">
             <div>
               <h3 className="font-bold text-lg mb-2 flex items-center gap-2"><span className="text-[var(--primary)]">✓</span> Lab Certified</h3>
               <p className="text-gray-600 text-sm">All our precious stones and Rudrakshas come with authentic lab certificates to guarantee purity.</p>
             </div>
             <div>
               <h3 className="font-bold text-lg mb-2 flex items-center gap-2"><span className="text-[var(--primary)]">✨</span> Energized Products</h3>
               <p className="text-gray-600 text-sm">Items are energized by our expert astrologers and pandits with specific mantras before shipping.</p>
             </div>
             <div>
               <h3 className="font-bold text-lg mb-2 flex items-center gap-2"><span className="text-[var(--primary)]">🚚</span> Fast Shipping</h3>
               <p className="text-gray-600 text-sm">Secure and fast delivery across India and international locations with tracking.</p>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}
