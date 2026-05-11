"use client";
import Link from 'next/link';
import Image from 'next/image';
import { useState, useEffect } from 'react';

export default function Header() {
  const [activeMenu, setActiveMenu] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [expandedMobile, setExpandedMobile] = useState(null);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [mobileMenuOpen]);

  const menuItems = [
    { name: 'Home', href: '/' },
    { 
      name: 'Consult Now', 
      href: '/consult', 
      mega: [
        { title: 'Chat with Astrologer', href: '/consult/chat' },
        { title: 'Talk to Astrologer', href: '/consult/talk' },
        { title: 'Tarot Readers', href: '/tarot' },
        { title: 'Numerologists', href: '/numerology' },
        { title: 'Vastu Experts', href: '/consult/vastu' },
        { title: 'Free Consultation', href: '/consult/free' },
      ]
    },
    { 
      name: 'Horoscope', 
      href: '/horoscope',
      mega: [
        { title: 'Daily Horoscope', href: '/horoscope/daily' },
        { title: 'Weekly Horoscope', href: '/horoscope/weekly' },
        { title: 'Monthly Horoscope', href: '/horoscope/monthly' },
        { title: 'Yearly Horoscope', href: '/horoscope/yearly' },
        { title: 'Love Horoscope', href: '/horoscope/love' },
      ]
    },
    { 
      name: 'Year 2026', 
      href: '/year-2026',
      mega: [
        { title: 'Horoscope 2026', href: '/year-2026/horoscope' },
        { title: 'Numerology 2026', href: '/year-2026/numerology' },
        { title: 'Tarot 2026', href: '/year-2026/tarot' },
        { title: 'Festivals 2026', href: '/year-2026/festivals' },
      ]
    },
    { 
      name: 'Panchang', 
      href: '/panchang',
      mega: [
        { title: 'Today Panchang', href: '/panchang/today' },
        { title: 'Tomorrow Panchang', href: '/panchang/tomorrow' },
        { title: 'Month Panchang', href: '/panchang/month' },
        { title: 'Shubh Muhurat', href: '/panchang/shubh-muhurat' },
      ]
    },
    { 
      name: 'Kundli', 
      href: '/kundli',
      mega: [
        { title: 'Free Kundli', href: '/kundli/free' },
        { title: 'Kundli Matching', href: '/kundli/matching' },
        { title: 'Love Horoscope', href: '/kundli/love' },
      ]
    },
    { name: 'Numerology', href: '/numerology' },
    { name: 'Tarot', href: '/tarot' },
    { 
      name: 'Free Readings', 
      href: '/free-readings',
      mega: [
        { title: 'Zodiac Signs', href: '/horoscope' },
        { title: 'Palm Reading', href: '/palm-reading' },
        { title: 'Baby Names', href: '/baby-names' },
        { title: 'Chinese Horoscope', href: '/chinese-horoscope' },
      ]
    },
    { name: 'Yogi Live', href: '/yogi-live', badge: 'Watch', badgeColor: 'bg-red-500' },
    { name: 'Video', href: '/video' },
    { name: 'Blog', href: '/blog' },
    { name: 'Session Booking', href: '/session-booking' },
    { name: 'Store', href: '/store', badge: 'New', badgeColor: 'bg-[var(--primary)]' },
  ];

  const toggleMobileSubmenu = (index) => {
    setExpandedMobile(expandedMobile === index ? null : index);
  };

  return (
    <>
      <header className="bg-white shadow-sm sticky top-0 z-50">
        {/* Top Bar */}
        <div className="border-b border-gray-100 py-2">
          <div className="container mx-auto px-4 flex justify-between items-center">
            {/* Left: Hamburger + Logo */}
            <div className="flex items-center space-x-4">
              {/* Hamburger - Mobile Only */}
              <button
                className="lg:hidden flex flex-col justify-center items-center w-8 h-8 space-y-1.5"
                onClick={() => setMobileMenuOpen(true)}
                aria-label="Open menu"
              >
                <span className="block w-6 h-0.5 bg-gray-800"></span>
                <span className="block w-6 h-0.5 bg-gray-800"></span>
                <span className="block w-6 h-0.5 bg-gray-800"></span>
              </button>

              {/* Logo */}
              <Link href="/" className="flex items-center space-x-2">
                <div className="w-10 h-10 md:w-12 md:h-12 relative">
                  <div className="absolute inset-0 bg-[var(--primary)] rounded-lg transform rotate-45"></div>
                  <div className="absolute inset-0 flex items-center justify-center text-black font-black text-lg md:text-xl z-10">A</div>
                </div>
                <div className="flex flex-col">
                  <span className="text-lg md:text-xl font-black tracking-tighter leading-none">ASTRO BABA</span>
                  <span className="text-[8px] md:text-[10px] text-gray-500 font-bold tracking-widest uppercase hidden sm:block">25 Years of Timeless Trust</span>
                </div>
              </Link>
            </div>

            {/* Right: Language + Bell + Sign In (desktop) */}
            <div className="flex items-center space-x-4 md:space-x-6">
              <div className="flex items-center space-x-2 text-sm font-bold text-gray-600 cursor-pointer hover:text-[var(--primary)]">
                <span>🌐</span>
                <span>Eng</span>
                <span className="hidden sm:inline">▾</span>
              </div>
              <div className="relative cursor-pointer group">
                <span className="text-xl">🔔</span>
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">2</span>
              </div>
              <button className="hidden md:block bg-[var(--primary)] hover:bg-[var(--primary-hover)] text-black px-6 py-2 rounded-lg font-bold transition-all shadow-md">
                Sign In
              </button>
            </div>
          </div>
        </div>

        {/* Desktop Nav with Mega Menu - Hidden on mobile */}
        <nav className="relative hidden lg:block">
          <div className="container mx-auto px-4">
            <ul className="flex items-center justify-between py-3 text-[13px] font-bold text-gray-700">
              {menuItems.map((item, index) => (
                <li 
                  key={index}
                  className="relative group py-2"
                  onMouseEnter={() => item.mega && setActiveMenu(index)}
                  onMouseLeave={() => setActiveMenu(null)}
                >
                  <Link href={item.href} className="flex items-center space-x-1 hover:text-[var(--primary)] transition-colors whitespace-nowrap">
                    <span>{item.name}</span>
                    {item.mega && <span className="text-[8px] mt-1">▼</span>}
                    {item.badge && (
                      <span className={`${item.badgeColor} text-white text-[8px] px-1 rounded absolute -top-2 left-1/2 -translate-x-1/2 uppercase`}>
                        {item.badge}
                      </span>
                    )}
                  </Link>

                  {/* Mega Menu Dropdown */}
                  {item.mega && activeMenu === index && (
                    <div className="absolute top-full left-0 bg-white shadow-2xl border-t-2 border-[var(--primary)] p-6 min-w-[200px] grid grid-cols-1 gap-2 rounded-b-xl">
                      {item.mega.map((sub, sIndex) => (
                        <Link 
                          key={sIndex} 
                          href={sub.href}
                          className="text-gray-600 hover:text-[var(--primary)] hover:bg-gray-50 px-3 py-2 rounded-md transition-all whitespace-nowrap"
                        >
                          {sub.title}
                        </Link>
                      ))}
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </nav>
      </header>

      {/* ===== MOBILE SIDE DRAWER ===== */}
      {/* Overlay */}
      <div
        className={`fixed inset-0 bg-black/50 z-[60] transition-opacity duration-300 lg:hidden ${
          mobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={() => setMobileMenuOpen(false)}
      />

      {/* Drawer */}
      <div
        className={`fixed top-0 left-0 h-full w-[280px] bg-white z-[70] shadow-2xl transform transition-transform duration-300 ease-in-out lg:hidden overflow-y-auto ${
          mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Drawer Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-100 bg-gray-50">
          <Link href="/" onClick={() => setMobileMenuOpen(false)} className="flex items-center space-x-2">
            <div className="w-10 h-10 relative">
              <div className="absolute inset-0 bg-[var(--primary)] rounded-lg transform rotate-45"></div>
              <div className="absolute inset-0 flex items-center justify-center text-black font-black text-lg z-10">A</div>
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-black tracking-tighter leading-none">ASTRO BABA</span>
            </div>
          </Link>
          <button
            onClick={() => setMobileMenuOpen(false)}
            className="w-8 h-8 flex items-center justify-center text-gray-600 hover:text-black"
            aria-label="Close menu"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
        </div>

        {/* Drawer Menu Items */}
        <div className="py-2">
          {menuItems.map((item, index) => (
            <div key={index} className="border-b border-gray-50">
              <div className="flex items-center justify-between">
                <Link
                  href={item.href}
                  onClick={() => { if (!item.mega) setMobileMenuOpen(false); }}
                  className="flex-1 px-5 py-3.5 text-[15px] font-semibold text-gray-800 hover:text-[var(--primary)] transition-colors flex items-center gap-3"
                >
                  <span>{item.name}</span>
                  {item.badge && (
                    <span className={`${item.badgeColor} text-white text-[9px] px-2 py-0.5 rounded-full font-black`}>
                      {item.badge}
                    </span>
                  )}
                </Link>
                {item.mega && (
                  <button
                    onClick={() => toggleMobileSubmenu(index)}
                    className="px-4 py-3.5 text-gray-400 hover:text-gray-800 transition-colors"
                    aria-label={`Expand ${item.name}`}
                  >
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className={`transform transition-transform duration-200 ${expandedMobile === index ? 'rotate-180' : ''}`}
                    >
                      <polyline points="6 9 12 15 18 9"></polyline>
                    </svg>
                  </button>
                )}
              </div>

              {/* Mobile Submenu */}
              {item.mega && expandedMobile === index && (
                <div className="bg-gray-50 border-t border-gray-100">
                  {item.mega.map((sub, sIndex) => (
                    <Link
                      key={sIndex}
                      href={sub.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="block px-8 py-3 text-sm text-gray-600 hover:text-[var(--primary)] hover:bg-gray-100 transition-colors border-b border-gray-100 last:border-0"
                    >
                      {sub.title}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* ===== MOBILE BOTTOM NAVIGATION BAR ===== */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-50 lg:hidden shadow-[0_-2px_10px_rgba(0,0,0,0.08)]">
        <div className="flex items-center justify-around py-2">
          {/* Home */}
          <Link href="/" className="flex flex-col items-center justify-center py-1 px-2 group">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-600 group-hover:text-[var(--primary)]">
              <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
              <polyline points="9 22 9 12 15 12 15 22"></polyline>
            </svg>
            <span className="text-[10px] font-bold text-gray-600 mt-0.5 group-hover:text-[var(--primary)]">Home</span>
          </Link>

          {/* Call/Chat */}
          <Link href="/consult" className="flex flex-col items-center justify-center py-1 px-2 group">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-600 group-hover:text-[var(--primary)]">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
            </svg>
            <span className="text-[10px] font-bold text-gray-600 mt-0.5 group-hover:text-[var(--primary)]">Call/Chat</span>
          </Link>

          {/* Store */}
          <Link href="/store" className="flex flex-col items-center justify-center py-1 px-2 group relative">
            <span className="absolute -top-1 right-0 bg-red-500 text-white text-[7px] font-black px-1.5 py-0.5 rounded-full leading-none">New</span>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-600 group-hover:text-[var(--primary)]">
              <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
              <line x1="3" y1="6" x2="21" y2="6"></line>
              <path d="M16 10a4 4 0 0 1-8 0"></path>
            </svg>
            <span className="text-[10px] font-bold text-gray-600 mt-0.5 group-hover:text-[var(--primary)]">Store</span>
          </Link>

          {/* Yogi Live */}
          <Link href="/yogi-live" className="flex flex-col items-center justify-center py-1 px-2 group">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-600 group-hover:text-[var(--primary)]">
              <polygon points="23 7 16 12 23 17 23 7"></polygon>
              <rect x="1" y="5" width="15" height="14" rx="2" ry="2"></rect>
            </svg>
            <span className="text-[10px] font-bold text-gray-600 mt-0.5 group-hover:text-[var(--primary)]">Yogi Live</span>
          </Link>

          {/* Sign In */}
          <Link href="#" className="flex flex-col items-center justify-center py-1 px-2 group">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-600 group-hover:text-[var(--primary)]">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
              <circle cx="12" cy="7" r="4"></circle>
            </svg>
            <span className="text-[10px] font-bold text-gray-600 mt-0.5 group-hover:text-[var(--primary)]">Sign In</span>
          </Link>
        </div>
      </nav>
    </>
  );
}
