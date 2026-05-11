import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-[#2d2d2d] text-white pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 bg-[var(--primary)] rounded-full flex items-center justify-center text-xl font-bold text-black">A</div>
              <span className="text-2xl font-bold tracking-tight">ASTRO BABA</span>
            </div>
            <p className="text-gray-400 text-sm mb-6">
              Astro Baba is a trusted astrology platform with 25 years of experience. Connect with the best astrologers, tarot readers, and numerologists for guidance.
            </p>
            <div className="flex space-x-4">
              <div className="w-10 h-10 bg-gray-700 rounded flex items-center justify-center hover:bg-[var(--primary)] hover:text-black transition cursor-pointer">📱</div>
              <div className="w-10 h-10 bg-gray-700 rounded flex items-center justify-center hover:bg-[var(--primary)] hover:text-black transition cursor-pointer">🍎</div>
            </div>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-6 border-b border-gray-600 pb-2 inline-block">Quick Links</h3>
            <ul className="space-y-3 text-sm text-gray-300">
              <li><Link href="/consult" className="hover:text-[var(--primary)] transition">Consult Astrologer</Link></li>
              <li><Link href="/horoscope" className="hover:text-[var(--primary)] transition">Today's Horoscope</Link></li>
              <li><Link href="/kundli" className="hover:text-[var(--primary)] transition">Free Kundli</Link></li>
              <li><Link href="/tarot" className="hover:text-[var(--primary)] transition">Tarot Reading</Link></li>
              <li><Link href="/numerology" className="hover:text-[var(--primary)] transition">Numerology</Link></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-6 border-b border-gray-600 pb-2 inline-block">Useful Links</h3>
            <ul className="space-y-3 text-sm text-gray-300">
              <li><Link href="/about" className="hover:text-[var(--primary)] transition">About Us</Link></li>
              <li><Link href="/contact" className="hover:text-[var(--primary)] transition">Contact Us</Link></li>
              <li><Link href="/store" className="hover:text-[var(--primary)] transition">Astro Baba Store</Link></li>
              <li><Link href="/blog" className="hover:text-[var(--primary)] transition">Astrology Blog</Link></li>
              <li><Link href="/privacy" className="hover:text-[var(--primary)] transition">Privacy Policy</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-6 border-b border-gray-600 pb-2 inline-block">Contact</h3>
            <ul className="space-y-3 text-sm text-gray-300">
              <li className="flex items-start gap-2">
                <span>📍</span>
                <span>Netway India Pvt. Ltd.<br/>New Delhi, India</span>
              </li>
              <li className="flex items-center gap-2">
                <span>📧</span>
                <span>customercare@astrobaba.com</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-700 pt-8 mt-8 text-center text-sm text-gray-400 flex flex-col md:flex-row justify-between items-center">
          <p>© {new Date().getFullYear()} Netway India Pvt. Ltd. All rights reserved.</p>
          <div className="flex space-x-4 mt-4 md:mt-0">
            <span className="hover:text-white cursor-pointer transition">Terms & Conditions</span>
            <span className="hover:text-white cursor-pointer transition">Privacy Policy</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
