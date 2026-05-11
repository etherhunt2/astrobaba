import Link from "next/link";
import Image from "next/image";

export default function PalmReading() {
  return (
    <div className="bg-[#fff9f0] min-h-screen pb-20">
      <div className="bg-[#b08968] text-white py-16 text-center">
        <h1 className="text-4xl md:text-5xl font-black mb-4">Palm Reading (Chiromancy)</h1>
        <p className="text-xl max-w-2xl mx-auto text-orange-50">Discover your future hidden in the lines of your hands.</p>
      </div>

      <div className="container mx-auto px-4 py-16 max-w-4xl">
         <div className="bg-white rounded-[40px] p-8 md:p-12 shadow-xl border border-orange-100 mb-12">
            <h2 className="text-3xl font-black text-gray-900 mb-6">The Ancient Art of Palmistry</h2>
            <div className="flex flex-col md:flex-row gap-10 items-center">
               <div className="md:w-1/2">
                  <div className="relative w-full aspect-square border-4 border-dashed border-[#b08968] rounded-3xl overflow-hidden flex items-center justify-center bg-orange-50 text-6xl">
                     ✋
                  </div>
               </div>
               <div className="md:w-1/2 prose prose-lg">
                 <p className="text-gray-600 font-medium leading-relaxed mb-4">
                   Palmistry is the practice of evaluating a person's character or future by "reading" the palm of their hand.
                 </p>
                 <ul className="space-y-4">
                   <li><strong className="text-[#b08968]">Heart Line:</strong> Relates to love, emotion, and relationships.</li>
                   <li><strong className="text-[#b08968]">Head Line:</strong> Represents intellect, wisdom, and mind.</li>
                   <li><strong className="text-[#b08968]">Life Line:</strong> Indicates physical health and major life changes.</li>
                   <li><strong className="text-[#b08968]">Fate Line:</strong> Shows how strongly your life is tied to destiny.</li>
                 </ul>
               </div>
            </div>
         </div>

         <div className="text-center bg-[#2d1b4e] p-12 rounded-[40px] text-white shadow-lg">
            <h3 className="text-3xl font-black mb-4 text-[#d4af37]">Want a Personalized Palm Reading?</h3>
            <p className="mb-8 text-lg max-w-lg mx-auto opacity-90">Upload a picture of your palm and consult with our expert Palmists live over chat or call.</p>
            <Link href="/consult" className="bg-[#d4af37] text-black font-black px-10 py-4 rounded-full hover:bg-white transition-all shadow-[0_0_20px_rgba(212,175,55,0.4)]">
               Consult Palmist Now
            </Link>
         </div>
      </div>
    </div>
  );
}
