"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Eye,
  EyeOff,
  Lock,
  Mail,
  User,
  Phone,
  ArrowRight,
  Sparkles,
  Flame,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useAuth } from "@/context/AuthContext";
import { Header } from "@/components/Header";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export default function LoginPage() {
  const router = useRouter();
  const { login, register, sendOtp, loginWithOtp, isAuthenticated, user } = useAuth();

  const [activeTab, setActiveTab] = useState<"login" | "register" | "otp">("login");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const isDevMode = process.env.NODE_ENV !== "production";

  // Form states
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");

  const [regName, setRegName] = useState("");
  const [regEmail, setRegEmail] = useState("");
  const [regPassword, setRegPassword] = useState("");
  const [regPhone, setRegPhone] = useState("");

  const [otpPhone, setOtpPhone] = useState("");
  const [otpCode, setOtpCode] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [demoCodeNotice, setDemoCodeNotice] = useState<string | null>(null);

  // If already logged in, show logged-in card
  if (isAuthenticated && user) {
    return (
      <main className="min-h-screen flex flex-col bg-[#DDE2D1] text-[#2D2721]">
        <Header />
        <Navbar />
        <div className="flex-1 flex items-center justify-center p-4 sm:p-8">
          <div className="bg-[#FFFDF8] max-w-md w-full rounded-3xl p-8 shadow-2xl border-2 border-stone-200 text-center space-y-6">
            <div className="w-16 h-16 bg-emerald-100 text-emerald-700 rounded-full mx-auto flex items-center justify-center">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <div>
              <h2 className="font-retro text-2xl text-[#221A5A] uppercase">
                Welcome back, {user.name}!
              </h2>
              <p className="text-stone-600 text-xs mt-1">
                You are currently logged in as <span className="font-bold">{user.email}</span>.
              </p>
            </div>
            <div className="flex flex-col gap-3">
              <Link
                href="/account"
                className="w-full py-3.5 bg-[#BE5F4E] hover:bg-[#9F4B3C] text-white font-extrabold text-xs uppercase tracking-wider rounded-full shadow-md transition-all"
              >
                Go to My Account Dashboard
              </Link>
              <Link
                href="/favourites"
                className="w-full py-3.5 border-2 border-[#221A5A] text-[#221A5A] hover:bg-[#221A5A] hover:text-white font-bold text-xs uppercase tracking-wider rounded-full transition-all"
              >
                View Saved Favourites
              </Link>
              <Link
                href="/"
                className="text-stone-500 hover:text-stone-800 text-xs font-bold pt-2 underline"
              >
                Return to Spice Catalog
              </Link>
            </div>
          </div>
        </div>
        <Footer />
      </main>
    );
  }

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);

    const res = await login(loginEmail, loginPassword);
    setIsLoading(false);

    if (!res.success) {
      setError(res.error || "Invalid email or password");
    } else {
      router.push("/account");
    }
  };

  const handleRegisterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);

    const res = await register(regName, regEmail, regPassword, regPhone);
    setIsLoading(false);

    if (!res.success) {
      setError(res.error || "Registration failed");
    } else {
      router.push("/account");
    }
  };

  const handleSendOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!otpPhone || otpPhone.length < 10) {
      setError("Please enter a valid 10-digit mobile number");
      return;
    }

    setIsLoading(true);
    const res = await sendOtp(otpPhone);
    setIsLoading(false);

    if (res.success) {
      setOtpSent(true);
      if (res.demoOtp) {
        setDemoCodeNotice(`Dev OTP: ${res.demoOtp} (Auto-filled in development mode)`);
        setOtpCode(res.demoOtp);
      }
    } else {
      setError(res.error || "Failed to send OTP");
    }
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);

    const res = await loginWithOtp(otpPhone, otpCode);
    setIsLoading(false);

    if (!res.success) {
      setError(res.error || "Invalid OTP");
    } else {
      router.push("/account");
    }
  };

  const handleDemoFill = () => {
    setLoginEmail("demo@ramniklal.com");
    setLoginPassword("spices1985");
    setError(null);
    setSuccessMsg("Filled local dev credentials. Click 'Sign In' below.");
  };

  return (
    <main className="min-h-screen flex flex-col bg-[#DDE2D1] text-[#2D2721]">
      <Header />
      <Navbar />

      <div className="flex-1 flex items-center justify-center p-4 sm:p-8 md:py-16">
        <div className="bg-[#FFFDF8] max-w-lg w-full rounded-3xl overflow-hidden shadow-2xl border-2 border-stone-200">
          
          {/* Header Banner */}
          <div className="bg-gradient-to-r from-[#171142] via-[#221A5A] to-[#2B1B78] text-white p-6 sm:p-8 text-center relative overflow-hidden">
            <div className="relative z-10 space-y-2">
              <div className="inline-flex items-center gap-1.5 bg-amber-400/20 text-amber-300 text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full border border-amber-400/30">
                <Flame className="w-3.5 h-3.5" />
                RAMNIKLAL PRIVILEGE CLUB
              </div>
              <h1 className="font-retro text-2xl sm:text-3xl text-amber-200 uppercase tracking-tight">
                WELCOME TO RAMNIKLAL
              </h1>
              <p className="text-stone-300 text-xs font-medium">
                Log in to sync your wishlist, track spice orders, and earn spice club rewards.
              </p>
            </div>
          </div>

          {/* Quick Demo Fill Notice - DEV ONLY */}
          {isDevMode && (
            <div className="bg-amber-50 border-b border-amber-200 px-6 py-2.5 flex items-center justify-between text-xs">
              <div className="flex items-center gap-1.5 text-amber-900 font-bold">
                <Sparkles className="w-3.5 h-3.5 text-amber-600" />
                <span>Development Mode Active</span>
              </div>
              <button
                onClick={handleDemoFill}
                type="button"
                className="text-[#BE5F4E] hover:underline font-extrabold text-[11px] uppercase tracking-wider"
              >
                1-Click Dev Fill →
              </button>
            </div>
          )}

          {/* Navigation Tabs */}
          <div className="flex [&>button]:flex-1 border-b border-stone-200 text-xs font-extrabold uppercase">
            <button
              onClick={() => {
                setActiveTab("login");
                setError(null);
              }}
              className={`py-3.5 transition-colors border-b-2 ${
                activeTab === "login"
                  ? "border-[#BE5F4E] text-[#BE5F4E] bg-stone-50/50"
                  : "border-transparent text-stone-500 hover:text-stone-800"
              }`}
            >
              Sign In
            </button>
            <button
              onClick={() => {
                setActiveTab("register");
                setError(null);
              }}
              className={`py-3.5 transition-colors border-b-2 ${
                activeTab === "register"
                  ? "border-[#BE5F4E] text-[#BE5F4E] bg-stone-50/50"
                  : "border-transparent text-stone-500 hover:text-stone-800"
              }`}
            >
              Register
            </button>
            {isDevMode && process.env.NEXT_PUBLIC_DEMO_OTP === "true" && <button
              onClick={() => {
                setActiveTab("otp");
                setError(null);
              }}
              className={`py-3.5 transition-colors border-b-2 ${
                activeTab === "otp"
                  ? "border-[#BE5F4E] text-[#BE5F4E] bg-stone-50/50"
                  : "border-transparent text-stone-500 hover:text-stone-800"
              }`}
            >
              Demo OTP
            </button>}
          </div>

          <div className="p-6 sm:p-8 space-y-6">
            
            {/* Error & Success Messages */}
            <AnimatePresence>
              {error && (
                <motion.div
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-2xl text-xs font-medium flex items-center gap-2"
                >
                  <AlertCircle className="w-4 h-4 shrink-0 text-red-600" />
                  <span>{error}</span>
                </motion.div>
              )}

              {successMsg && (
                <motion.div
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  className="bg-emerald-50 border border-emerald-200 text-emerald-800 px-4 py-3 rounded-2xl text-xs font-medium flex items-center gap-2"
                >
                  <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-600" />
                  <span>{successMsg}</span>
                </motion.div>
              )}
            </AnimatePresence>

            {/* TAB 1: LOGIN */}
            {activeTab === "login" && (
              <form onSubmit={handleLoginSubmit} className="space-y-4">
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider">
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="email"
                      required
                      placeholder="e.g. yourname@domain.com"
                      value={loginEmail}
                      onChange={(e) => setLoginEmail(e.target.value)}
                      className="w-full bg-[#F7F3EA] border border-stone-300 rounded-2xl py-3 pl-10 pr-4 text-sm font-medium focus:ring-2 focus:ring-[#BE5F4E] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className="flex justify-between items-center">
                    <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider">
                      Password
                    </label>
                  </div>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type={showPassword ? "text" : "password"}
                      required
                      placeholder="••••••••"
                      value={loginPassword}
                      onChange={(e) => setLoginPassword(e.target.value)}
                      className="w-full bg-[#F7F3EA] border border-stone-300 rounded-2xl py-3 pl-10 pr-10 text-sm font-medium focus:ring-2 focus:ring-[#BE5F4E] focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-700"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full py-4 bg-[#BE5F4E] hover:bg-[#9F4B3C] disabled:bg-stone-400 text-white font-extrabold text-xs uppercase tracking-wider rounded-full shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2 mt-2"
                >
                  {isLoading ? (
                    <span>AUTHENTICATING...</span>
                  ) : (
                    <>
                      <span>SIGN IN TO MY ACCOUNT</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>
            )}

            {/* TAB 2: REGISTER */}
            {activeTab === "register" && (
              <form onSubmit={handleRegisterSubmit} className="space-y-4">
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider">
                    Full Name
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      required
                      placeholder="e.g. Ramesh Patel"
                      value={regName}
                      onChange={(e) => setRegName(e.target.value)}
                      className="w-full bg-[#F7F3EA] border border-stone-300 rounded-2xl py-3 pl-10 pr-4 text-sm font-medium focus:ring-2 focus:ring-[#BE5F4E] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider">
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="email"
                      required
                      placeholder="e.g. ramesh@domain.com"
                      value={regEmail}
                      onChange={(e) => setRegEmail(e.target.value)}
                      className="w-full bg-[#F7F3EA] border border-stone-300 rounded-2xl py-3 pl-10 pr-4 text-sm font-medium focus:ring-2 focus:ring-[#BE5F4E] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider">
                    Phone Number (Optional)
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="tel"
                      placeholder="e.g. +91 98765 43210"
                      value={regPhone}
                      onChange={(e) => setRegPhone(e.target.value)}
                      className="w-full bg-[#F7F3EA] border border-stone-300 rounded-2xl py-3 pl-10 pr-4 text-sm font-medium focus:ring-2 focus:ring-[#BE5F4E] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider">
                    Create Password
                  </label>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type={showPassword ? "text" : "password"}
                      required
                      placeholder="8+ chars with uppercase, lowercase & number"
                      value={regPassword}
                      onChange={(e) => setRegPassword(e.target.value)}
                      className="w-full bg-[#F7F3EA] border border-stone-300 rounded-2xl py-3 pl-10 pr-10 text-sm font-medium focus:ring-2 focus:ring-[#BE5F4E] focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-700"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                  <p className="text-[10px] text-stone-500 font-medium">
                    Must be at least 8 characters with uppercase, lowercase, and a number.
                  </p>
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full py-4 bg-[#221A5A] hover:bg-[#1B1449] disabled:bg-stone-400 text-white font-extrabold text-xs uppercase tracking-wider rounded-full shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2 mt-2"
                >
                  {isLoading ? (
                    <span>CREATING ACCOUNT...</span>
                  ) : (
                    <>
                      <span>JOIN RAMNIKLAL CLUB</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>
            )}

            {/* TAB 3: PHONE OTP LOGIN */}
            {activeTab === "otp" && (
              <div className="space-y-4">
                {!otpSent ? (
                  <form onSubmit={handleSendOtp} className="space-y-4">
                    <div className="space-y-1.5">
                      <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider">
                        Enter Mobile Number
                      </label>
                      <div className="relative">
                        <Phone className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          type="tel"
                          required
                          placeholder="e.g. 9876543210"
                          value={otpPhone}
                          onChange={(e) => setOtpPhone(e.target.value)}
                          className="w-full bg-[#F7F3EA] border border-stone-300 rounded-2xl py-3 pl-10 pr-4 text-sm font-medium focus:ring-2 focus:ring-[#BE5F4E] focus:outline-none"
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={isLoading}
                      className="w-full py-4 bg-[#BE5F4E] hover:bg-[#9F4B3C] disabled:bg-stone-400 text-white font-extrabold text-xs uppercase tracking-wider rounded-full shadow-lg transition-all flex items-center justify-center gap-2"
                    >
                      {isLoading ? <span>SENDING OTP...</span> : <span>SEND 6-DIGIT OTP</span>}
                    </button>
                  </form>
                ) : (
                  <form onSubmit={handleVerifyOtp} className="space-y-4">
                    {demoCodeNotice && (
                      <div className="bg-amber-100/70 border border-amber-300 text-amber-900 text-xs font-bold p-3 rounded-2xl flex items-center gap-2">
                        <Sparkles className="w-4 h-4 text-amber-600 shrink-0" />
                        <span>{demoCodeNotice}</span>
                      </div>
                    )}

                    <div className="space-y-1.5">
                      <div className="flex justify-between items-center">
                        <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider">
                          Enter 6-Digit OTP
                        </label>
                        <button
                          type="button"
                          onClick={() => setOtpSent(false)}
                          className="text-[11px] text-[#BE5F4E] hover:underline font-bold"
                        >
                          Change Number
                        </button>
                      </div>
                      <input
                        type="text"
                        maxLength={6}
                        required
                        placeholder="••••••"
                        value={otpCode}
                        onChange={(e) => setOtpCode(e.target.value)}
                        className="w-full bg-[#F7F3EA] border border-stone-300 rounded-2xl py-3 px-4 text-center tracking-[0.5em] font-mono text-lg font-bold focus:ring-2 focus:ring-[#BE5F4E] focus:outline-none"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={isLoading}
                      className="w-full py-4 bg-emerald-700 hover:bg-emerald-800 disabled:bg-stone-400 text-white font-extrabold text-xs uppercase tracking-wider rounded-full shadow-lg transition-all flex items-center justify-center gap-2"
                    >
                      {isLoading ? <span>VERIFYING...</span> : <span>VERIFY & LOG IN</span>}
                    </button>
                  </form>
                )}
              </div>
            )}

            {/* Trust Footer Guarantee */}
            <div className="pt-4 border-t border-stone-200 flex items-center justify-center gap-2 text-stone-500 text-[11px] font-bold">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>256-Bit SSL Encrypted & 100% Secure</span>
            </div>

          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
