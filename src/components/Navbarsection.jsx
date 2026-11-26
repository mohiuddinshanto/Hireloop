"use client";

import React, { useState } from "react";
import { Link, Button } from "@heroui/react";
import { useSession, authClient } from "@/lib/auth-client"; // Better-Auth ক্লায়েন্ট ও সেশন হুক
import { ArrowLeftFromLine } from "@gravity-ui/icons"; // Gravity UI এর লগআউট আইকন
import { useRouter } from "next/navigation";
import { toast } from "react-hot-toast";

export default function Navbarsection() {
  const { data: session, loading } = useSession();
  const user = session?.user;
  const router = useRouter();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // সেন্ট্রাল ন্যাভিগেশন মেনু আইটেম
  const menuItems = [
    { label: "Browse Jobs", href: "/jobs" },
    { label: "Companies", href: "/companies" },
    { label: "Pricing", href: "/plans" },
  ];

  const dashboardLinks = {
    seeker: '/dashboard/seeker',
    recruiter: '/dashboard/recruiter',
    admin: '/dashboard/admin'
  }
  
  if (user?.email) {
    menuItems.push(
      {
        label: 'Dashboard',
        href: dashboardLinks[user?.role || 'seeker'],
      }
    )
  }


  // 🚪 লগআউট হ্যান্ডলার ফাংশন
  // 🚪 লগআউট হ্যান্ডলার ফাংশন
  const handleSignOut = async () => {
    const logoutToast = toast.loading("Logging out...");
    try {
      await authClient.signOut({
        fetchOptions: {
          onSuccess: async () => {
            toast.success("Logged out successfully!", { id: logoutToast });
            setIsMenuOpen(false);

            // 🌟 ১. Better-Auth ক্লায়েন্টের লোকাল মেমোরি স্টেট ইনস্ট্যান্ট রিসেট করার জন্য
            await authClient.$store.set("session", null);
            await authClient.$store.set("user", null);

            // 🌟 ২. প্রথমে লগইন পেজে পুশ করে সাথে সাথে উইন্ডো হার্ড রিফ্রেশ
            router.push("/login");
            setTimeout(() => {
              window.location.reload(); // এটি Next.js এর হার্ড ক্যাশ মেমোরি ক্লিয়ার করে UI ইনস্ট্যান্ট চেঞ্জ করবে
            }, 100);
          },
        },
      });
    } catch (err) {
      toast.error("Failed to log out. Try again.", { id: logoutToast });
      console.error(err);
    }
  };

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-white/5 bg-[#121212]/90 backdrop-blur-md">
      <header className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">

        {/* 👈 বামপাশ: ব্র্যান্ড লোগো */}
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-purple-600 to-fuchsia-500 flex items-center justify-center shadow-lg shadow-purple-500/20">
            <span className="text-white font-black text-sm">P</span>
          </div>
          <Link href="/" className="font-bold text-white text-lg tracking-tight hidden sm:block hover:opacity-100">
            Hire <span className="text-purple-400">Loop</span>
          </Link>
          <Link href="/" className="font-bold text-white text-md tracking-tight block sm:hidden hover:opacity-100">
            HL
          </Link>
        </div>

        {/* 👉 ডানপাশ (ডেস্কটপ): ক্যাপসুল মেনু এবং ডাইনামিক বাটনসমূহ */}
        <div className="hidden sm:flex items-center gap-6">
          {/* ডেস্কটপ সেন্ট্রাল মেনু */}
          <ul className="flex items-center gap-6 bg-[#1a1a1a] border border-white/5 px-6 py-2 rounded-full shadow-inner">
            {menuItems.map((item, index) => (
              <li key={index}>
                <Link
                  href={item.href}
                  className="text-gray-400 hover:text-white text-sm font-medium transition-colors duration-200"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          {/* ভিউলাইন সেপারেটর */}
          <span className="h-5 w-[1px] bg-white/10" />

          {/* 🔐 সেশন অনুযায়ী ডাইনামিক চেঞ্জ (ডেস্কটপ) */}
          {loading ? (
            // ১. সেশন লোড হওয়ার সময় হালকা অ্যানিমেটেড স্কেলেটন দেখাবে (Hydration Lag রোধ করতে)
            <div className="flex items-center gap-3">
              <div className="w-16 h-8 bg-white/5 animate-pulse rounded-xl" />
              <div className="w-20 h-8 bg-white/10 animate-pulse rounded-xl" />
            </div>
          ) : user ? (
            // ২. ইউজার সফলভাবে লগইন থাকলে তার নাম ও লগআউট বাটন দেখাবে
            <div className="flex items-center gap-5">
              <span className="text-sm font-medium text-gray-300">
                Hi, <span className="text-white font-semibold">{user.name}</span>
              </span>
              <Button
                onClick={handleSignOut}
                size="sm"
                className="bg-red-500/10 hover:bg-red-500 text-red-400 hover:text-white font-medium text-xs px-4 py-2 rounded-xl transition-all border border-red-500/20"
                startContent={<ArrowLeftFromLine className="w-4 h-4" />}
              >
                Log Out
              </Button>
            </div>
          ) : (
            // ৩. ইউজার লগআউট থাকলে ডিফল্ট সাইন-ইন/আপ বাটন দেখাবে
            <div className="flex items-center gap-4">
              <Link
                href="/login"
                className="text-purple-400 hover:text-purple-300 text-sm font-semibold transition-colors duration-200"
              >
                Sign In
              </Link>
              <Button
                as={Link}
                href="/signup"
                className="bg-white text-black font-semibold text-sm px-5 py-2 rounded-xl transition-all duration-200 hover:bg-gray-200 shadow-md"
                variant="flat"
              >
                Get Started
              </Button>
            </div>
          )}
        </div>

        {/* 👉 ডানপাশ (মোবাইল): শুধুমাত্র হ্যামবার্গার টগল বাটন */}
        <div className="flex sm:hidden items-center">
          <button
            className="text-white hover:text-purple-400 transition-colors p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
            aria-expanded={isMenuOpen}
          >
            <svg
              className="h-7 w-7"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {isMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

      </header>

      {/* 📱 মোবাইল রেসপন্সিভ ড্রপডাউন মেনু */}
      {isMenuOpen && (
        <div className="border-t border-white/5 bg-[#121212]/95 backdrop-blur-md sm:hidden absolute w-full left-0 top-full shadow-xl">
          <ul className="flex flex-col gap-2 p-5">
            {menuItems.map((item, index) => (
              <li key={index}>
                <Link
                  href={item.href}
                  className="block w-full text-gray-300 text-md py-3 border-b border-white/5 hover:text-purple-400 transition-colors"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.label}
                </Link>
              </li>
            ))}

            {/* 🔐 সেশন অনুযায়ী ডাইনামিক চেঞ্জ (মোবাইল ড্রপডাউন) */}
            <li className="pt-4 flex flex-col gap-3">
              {loading ? (
                <div className="w-full h-12 bg-white/5 animate-pulse rounded-xl" />
              ) : user ? (
                <div className="flex flex-col gap-3 text-center">
                  <p className="text-sm text-gray-400 py-1">
                    Logged in as: <span className="text-white font-semibold">{user.name}</span>
                  </p>
                  <Button
                    onClick={handleSignOut}
                    className="bg-red-500/10 text-red-400 hover:bg-red-500 hover:text-white font-semibold text-md w-full py-3 rounded-xl border border-red-500/20"
                    startContent={<ArrowLeftFromLine className="w-5 h-5" />}
                  >
                    Log Out
                  </Button>
                </div>
              ) : (
                <>
                  <Link
                    href="/login"
                    className="text-purple-400 hover:text-purple-300 text-md font-semibold justify-center py-2 transition-colors duration-200 text-center"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Sign In
                  </Link>
                  <Button
                    as={Link}
                    href="/signup"
                    className="bg-white text-black font-semibold text-md w-full py-3 rounded-xl shadow-md"
                    variant="flat"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Get Started
                  </Button>
                </>
              )}
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
}
