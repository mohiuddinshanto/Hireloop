"use client";

import React, { useState } from "react";
import { Link, Button } from "@heroui/react";
import { authClient } from "@/lib/auth-client"; 
import { Eye, EyeSlash } from "@gravity-ui/icons";
import { useRouter, useSearchParams } from "next/navigation";
import { toast } from "react-hot-toast";

export default function SignInForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectTo = searchParams.get("redirect");
  
  // ফর্ম স্টেট
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const getSignInErrorMessage = (error) => {
    const code = error?.code || error?.cause?.code;
    const status = error?.status || error?.statusCode || error?.response?.status;

    if (code === 'INVALID_EMAIL') return 'সঠিক ইমেইল ঠিকানা লিখুন।';
    if (code === 'INVALID_EMAIL_OR_PASSWORD' || code === 'INVALID_PASSWORD' || code === 'USER_NOT_FOUND' || status === 401) {
      return 'ইমেইল অথবা পাসওয়ার্ড সঠিক নয়। আবার চেষ্টা করুন।';
    }
    if (status === 429) return 'অনেকবার চেষ্টা করা হয়েছে। কিছুক্ষণ পর আবার চেষ্টা করুন।';
    if (status >= 500) return 'সার্ভারে সমস্যা হচ্ছে। কিছুক্ষণ পর আবার চেষ্টা করুন।';

    const message = error?.message || error?.error?.message;
    if (typeof message === 'string' && message.trim() && message !== 'Sign in failed!') return message;
    return 'লগইন করা যায়নি। ইমেইল ও পাসওয়ার্ড যাচাই করে আবার চেষ্টা করুন।';
  };

  // ইনপুট চেঞ্জ হ্যান্ডলার
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // ফর্ম সাবমিট ও Better-Auth সাইন-ইন কানেকশন
  const handleSignIn = async (e) => {
    e.preventDefault();
    setLoading(true);

    const loginToast = toast.loading("Signing you in...");

    try {
      const { data, error: authError } = await authClient.signIn.email({
        email: formData.email,
        password: formData.password,
      });

      if (authError) {
        toast.error(getSignInErrorMessage(authError), { id: loginToast });
        setLoading(false);
      } else {
        toast.success("Welcome back! Redirecting to home...", {
          id: loginToast,
          duration: 2000,
        });

        setLoading(false);

        setTimeout(() => {
          router.push(redirectTo || "/"); 
        }, 1500);
      }
    } catch (err) {
      toast.error(getSignInErrorMessage(err), { id: loginToast });
      setLoading(false);
      console.error(err);
    }
  };

  return (
    <div className="w-full max-w-md bg-[#0c0c0c]/80 backdrop-blur-md border border-white/[0.04] p-8 rounded-2xl shadow-2xl relative z-10">
      
      {/* ব্র্যান্ড হেডার */}
      <div className="flex flex-col items-center gap-2 mb-8 text-center">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-purple-600 to-fuchsia-500 flex items-center justify-center shadow-lg shadow-purple-500/20">
          <span className="text-white font-black text-base">P</span>
        </div>
        <h1 className="text-2xl font-bold text-white tracking-tight mt-2">Welcome Back</h1>
        <p className="text-sm text-gray-500">Sign in to your Programming Hero account</p>
      </div>

      {/* সাইন-ইন ফর্ম */}
      <form onSubmit={handleSignIn} className="flex flex-col gap-5">
        
        {/* ইমেইল ফিল্ড */}
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Email Address</label>
          <input
            type="email"
            name="email"
            required
            value={formData.email}
            onChange={handleChange}
            placeholder="name@company.com"
            className="w-full bg-[#121212] border border-white/5 rounded-xl px-4 py-3 text-white placeholder-gray-600 text-sm focus:outline-none focus:border-purple-500/50 transition-colors"
          />
        </div>

        {/* পাসওয়ার্ড ফিল্ড */}
        <div className="flex flex-col gap-1.5 relative">
          <div className="flex items-center justify-between">
            <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Password</label>
            <Link href="#" className="text-xs text-purple-400 hover:text-purple-300 transition-colors">
              Forgot password?
            </Link>
          </div>
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              required
              value={formData.password}
              onChange={handleChange}
              placeholder="••••••••"
              className="w-full bg-[#121212] border border-white/5 rounded-xl pl-4 pr-12 py-3 text-white placeholder-gray-600 text-sm focus:outline-none focus:border-purple-500/50 transition-colors"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300 transition-colors"
            >
              {showPassword ? <EyeSlash className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* সাবমিট বাটন */}
        <Button
          type="submit"
          isLoading={loading}
          className="w-full bg-white text-black font-semibold text-sm h-12 rounded-xl mt-2 hover:bg-gray-200 transition-all shadow-lg"
        >
          {loading ? "Signing In..." : "Sign In"}
        </Button>
      </form>

      {/* ফুটার সাইন-আপ লিংক */}
      <p className="text-center text-sm text-gray-500 mt-6">
        Don&apos;t have an account?{" "}
        <Link href={`/signup?redirect=${redirectTo}`} className="text-purple-400 hover:text-purple-300 font-medium text-sm transition-colors">
          Sign Up
        </Link>
      </p>

    </div>
  );
}
