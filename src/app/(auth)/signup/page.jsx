"use client";

import React, { Suspense } from "react";
// আপনার ফাইলের নাম অনুযায়ী নিচের পাথটি নিশ্চিত করুন (যেমন: ./SignUpForm বা ./SignupForm)
import SignUpForm from "./SignUpForm"; 

export default function SignUpPage() {
  return (
    <main className="min-h-screen w-full bg-[#050505] flex items-center justify-center p-6 relative overflow-hidden">
      {/* ব্যাকগ্রাউন্ড পার্পল গ্লো ইফেক্ট */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[120px] pointer-events-none" />

      {/* Suspense বাউন্ডারি বিল্ড এরর আটকাবে */}
      <Suspense fallback={<div className="text-white text-sm">Loading form...</div>}>
        <SignUpForm />
      </Suspense>
    </main>
  );
}