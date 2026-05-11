'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';

export default function Login() {
  const [isEmail, setIsEmail] = useState(false);
  const [otpSent, setOtpSent] = useState(false);
  const [phoneNumber, setPhoneNumber] = useState('');
  const [otp, setOtp] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [toast, setToast] = useState({ show: false, message: '', type: 'info' });

  const showToast = (message, type = 'info') => {
    setToast({ show: true, message, type });
    setTimeout(() => setToast({ show: false, message: '', type: 'info' }), 3000);
  };

  const handleSendOTP = () => {
    if (!phoneNumber) {
      showToast('Please enter a valid phone number', 'error');
      return;
    }
    showToast('OTP sent successfully! Your static OTP is 1234', 'success');
    setOtpSent(true);
  };

  const handleLogin = () => {
    showToast('User Not Found', 'error');
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4 md:p-8">
      {/* Toast Notification */}
      {toast.show && (
        <div className={`fixed top-5 right-5 p-4 rounded-lg shadow-lg text-white z-50 transition-all ${toast.type === 'success' ? 'bg-green-600' : toast.type === 'error' ? 'bg-red-600' : 'bg-blue-600'
          }`}>
          {toast.message}
        </div>
      )}

      {/* Main Container */}
      <div className="bg-white rounded-3xl shadow-2xl overflow-hidden max-w-6xl w-full flex flex-col lg:flex-row min-h-[600px] border border-gray-100">

        {/* Left Side: Image (Top in Mobile taking half screen) */}
        <div className="lg:w-3/5 relative h-[50vh] lg:h-auto bg-gray-900">
          <Image
            src="/images/login_hero_v2.png"
            alt="Login Hero"
            fill
            className="object-cover object-center"
          />
          {/* Logo overlay on image */}
          <div className="absolute top-6 left-6 flex items-center gap-2 bg-white/10 backdrop-blur-md p-3 rounded-xl">
            <div className="w-8 h-8 bg-[var(--primary)] rounded-full flex items-center justify-center text-lg font-bold text-black">A</div>
            <span className="text-xl font-black text-black tracking-tighter">ASTRO BABA</span>
          </div>
          {/* Subtle vignette gradient */}
          <div className="absolute inset-0 bg-gradient-to-tr from-black/30 via-transparent to-transparent"></div>
        </div>

        {/* Right Side: Form */}
        <div className="lg:w-2/5 p-8 lg:p-12 flex flex-col justify-center">
          <div className="max-w-md mx-auto w-full">
            <h1 className="text-3xl font-black text-gray-900 mb-2">Welcome to Astro Baba</h1>
            <p className="text-gray-500 text-sm font-medium mb-8">Please login to continue</p>

            {!isEmail ? (
              /* Phone Login Flow */
              <div className="space-y-6">
                {!otpSent ? (
                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">Mobile Number*</label>
                    <div className="flex gap-2">
                      <div className="border border-gray-300 rounded-lg p-3 bg-gray-50 text-gray-500 font-bold">+91</div>
                      <input
                        type="tel"
                        placeholder="Enter mobile number"
                        value={phoneNumber}
                        onChange={(e) => setPhoneNumber(e.target.value)}
                        className="flex-1 border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-[var(--primary)] transition"
                      />
                    </div>
                  </div>
                ) : (
                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">Enter OTP*</label>
                    <input
                      type="text"
                      placeholder="Enter 4-digit OTP"
                      value={otp}
                      onChange={(e) => setOtp(e.target.value)}
                      className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-[var(--primary)] transition"
                      maxLength={4}
                    />
                  </div>
                )}

                {!otpSent ? (
                  <button
                    onClick={handleSendOTP}
                    className="w-full bg-[var(--primary)] hover:bg-[var(--primary-hover)] text-black font-bold py-3 px-4 rounded-lg transition duration-300 shadow-md"
                  >
                    Send OTP
                  </button>
                ) : (
                  <button
                    onClick={handleLogin}
                    className="w-full bg-[var(--primary)] hover:bg-[var(--primary-hover)] text-black font-bold py-3 px-4 rounded-lg transition duration-300 shadow-md"
                  >
                    Login
                  </button>
                )}

                <div className="text-center mt-4">
                  <button
                    onClick={() => setIsEmail(true)}
                    className="text-sm font-bold text-gray-900 hover:text-[var(--primary-hover)] transition border-2 border-[var(--primary)] rounded-lg py-2 px-4 w-full"
                  >
                    Have an email account?
                  </button>
                </div>
              </div>
            ) : (
              /* Email Login Flow */
              <div className="space-y-6">
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">Email*</label>
                  <input
                    type="email"
                    placeholder="Enter email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-[var(--primary)] transition"
                  />
                </div>
                <div>
                  <div className="flex justify-between mb-2">
                    <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider">Password*</label>
                    <Link href="#" className="text-xs font-bold text-[var(--primary-hover)] hover:underline">Forgot Password?</Link>
                  </div>
                  <input
                    type="password"
                    placeholder="Enter password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-[var(--primary)] transition"
                  />
                </div>

                <button
                  onClick={handleLogin}
                  className="w-full bg-[var(--primary)] hover:bg-[var(--primary-hover)] text-black font-bold py-3 px-4 rounded-lg transition duration-300 shadow-md"
                >
                  Log in
                </button>

                <div className="text-center mt-4">
                  <button
                    onClick={() => setIsEmail(false)}
                    className="text-sm font-bold text-gray-900 hover:text-[var(--primary-hover)] transition border-2 border-[var(--primary)] rounded-lg py-2 px-4 w-full"
                  >
                    Log in with Phone Number
                  </button>
                </div>
              </div>
            )}

            {/* WhatsApp updates */}
            <div className="mt-8 flex items-center gap-2">
              <input type="checkbox" id="whatsapp" className="accent-[var(--primary)]" defaultChecked />
              <label htmlFor="whatsapp" className="text-xs text-gray-500 font-medium">Get updates on WhatsApp</label>
            </div>

            {/* Footer Links */}
            <div className="mt-12 text-center text-xs text-gray-400">
              <Link href="#" className="hover:underline">T&C</Link>
              <span className="mx-2">•</span>
              <Link href="#" className="hover:underline">Privacy Policy</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
