import Link from "next/link";
import Image from "next/image";

export default function ConsultFree() {
  return (
    <div className="bg-[#fff9e6] min-h-screen flex items-center justify-center p-4">
       <div className="bg-white rounded-[40px] shadow-2xl overflow-hidden max-w-5xl w-full flex flex-col md:flex-row">
          <div className="md:w-1/2 p-12 md:p-16 flex flex-col justify-center">
             <div className="bg-red-100 text-red-600 font-black text-xs px-4 py-1 rounded-full uppercase tracking-widest inline-block w-max mb-6">Limited Time Offer</div>
             <h1 className="text-5xl md:text-6xl font-black text-gray-900 mb-6 leading-tight">Your First Chat is <span className="text-[var(--primary)]">100% FREE!</span></h1>
             <p className="text-gray-600 text-lg mb-10">Sign up today and get a free 5-minute consultation with any premium astrologer of your choice. No hidden charges.</p>
             <button className="bg-[var(--primary)] text-black text-xl font-black px-10 py-5 rounded-full hover:scale-105 transition-transform shadow-[0_0_30px_rgba(251,192,45,0.4)]">
                Claim Free Session Now
             </button>
             <p className="text-gray-400 text-xs mt-6 text-center font-medium">* Valid for new users only. T&C Apply.</p>
          </div>
          <div className="md:w-1/2 relative min-h-[400px]">
             <Image src="/images/astrobaba_hero_new.png" alt="Free Chat" fill className="object-cover" />
          </div>
       </div>
    </div>
  );
}
