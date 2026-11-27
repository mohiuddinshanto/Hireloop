"use client";

import { Description, Label, Radio, RadioGroup } from "@heroui/react";
import React, { useState } from "react"; 
import { Link } from "@heroui/react";
import { authClient } from "@/lib/auth-client"; 
import { Eye, EyeSlash } from "@gravity-ui/icons";
import { useRouter, useSearchParams } from "next/navigation";
import { toast } from "react-hot-toast";

export default function SignUpForm() {
  const searchParams = useSearchParams();
  const redirectParam = searchParams.get("redirect");
  const redirectTo = redirectParam && redirectParam !== "null" ? redirectParam : null;
  const router = useRouter();

  const [formData, setFormData] = useState({ name: "", email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [role, setRole] = useState("seeker");
  const [passwordStrength, setPasswordStrength] = useState({ score: 0, label: '', color: '' });

  const getSignUpErrorMessage = (error) => {
    const messagesByCode = {
      USER_ALREADY_EXISTS_USE_ANOTHER_EMAIL: 'এই ইমেইল দিয়ে আগে থেকেই অ্যাকাউন্ট আছে। লগ ইন করুন অথবা অন্য ইমেইল ব্যবহার করুন।',
      USER_ALREADY_EXISTS: 'এই ইমেইল দিয়ে আগে থেকেই অ্যাকাউন্ট আছে। লগ ইন করুন অথবা অন্য ইমেইল ব্যবহার করুন।',
      INVALID_EMAIL: 'সঠিক ইমেইল ঠিকানা লিখুন।',
      PASSWORD_TOO_SHORT: 'পাসওয়ার্ড কমপক্ষে ৬ অক্ষরের হতে হবে।',
      PASSWORD_TOO_LONG: 'পাসওয়ার্ডটি অনেক বড়। ছোট পাসওয়ার্ড ব্যবহার করুন।',
      FAILED_TO_CREATE_USER: 'অ্যাকাউন্ট তৈরি করা যায়নি। কিছুক্ষণ পর আবার চেষ্টা করুন।',
    };

    const code = error?.code || error?.cause?.code;
    const status = error?.status || error?.statusCode || error?.response?.status;
    if (code && messagesByCode[code]) return messagesByCode[code];
    if (status >= 500) return 'সার্ভারের ডাটাবেজে সংযোগ সমস্যা হচ্ছে। কিছুক্ষণ পর আবার চেষ্টা করুন।';
    if (status === 429) return 'অনেকবার চেষ্টা করা হয়েছে। কিছুক্ষণ পর আবার চেষ্টা করুন।';

    const message = error?.message || error?.error?.message;
    if (typeof message === 'string' && message.trim() && message !== 'Sign up failed!') {
      return message;
    }

    return 'সাইন আপ করা যায়নি। তথ্যগুলো যাচাই করে আবার চেষ্টা করুন।';
  };

  const checkPasswordStrength = (password) => {
    let score = 0;
    if (password.length >= 6) score++;
    if (password.length >= 10) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;
    const map = {
      0: { score: 0, label: '', color: '' },
      1: { score: 20, label: 'Weak', color: 'bg-red-500' },
      2: { score: 40, label: 'Fair', color: 'bg-orange-500' },
      3: { score: 60, label: 'Good', color: 'bg-yellow-500' },
      4: { score: 80, label: 'Strong', color: 'bg-lime-500' },
      5: { score: 100, label: 'Very Strong', color: 'bg-emerald-500' },
    };
    setPasswordStrength(map[score] || map[0]);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    if (name === 'password') checkPasswordStrength(value);
  };

  const handleSignUp = async (e) => {
    e.preventDefault();
    setLoading(true);

    const signupToast = toast.loading("Creating your account...");

    try {
      const { data, error: authError } = await authClient.signUp.email({
        email: formData.email,
        password: formData.password,
        name: formData.name,
        accountType: role,
      });

      if (authError) {
        toast.error(getSignUpErrorMessage(authError), { id: signupToast });
        setLoading(false);
      } else {
        toast.success("Account created successfully! Redirecting to login...", {
          id: signupToast,
          duration: 3000,
        });

        setFormData({ name: "", email: "", password: "" });
        setLoading(false);

        setTimeout(() => {
          router.push(redirectTo || "/");
        }, 2000);
      }
    } catch (err) {
      toast.error(getSignUpErrorMessage(err), { id: signupToast });
      setLoading(false);
      console.error(err);
    }
  };

  return (
    <div className="w-full max-w-md bg-[#0c0c0c]/80 backdrop-blur-md border border-white/[0.04] p-8 rounded-2xl shadow-2xl relative z-10">
      <div className="flex flex-col items-center gap-2 mb-8 text-center">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-purple-600 to-fuchsia-500 flex items-center justify-center shadow-lg shadow-purple-500/20">
          <span className="text-white font-black text-base">P</span>
        </div>
        <h1 className="text-2xl font-bold text-white tracking-tight mt-2">Create an account</h1>
        <p className="text-sm text-gray-500">Join the AI-native career platform</p>
      </div>

      <form onSubmit={handleSignUp} className="flex flex-col gap-5">
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Full Name</label>
          <input
            type="text"
            name="name"
            required
            value={formData.name}
            onChange={handleChange}
            placeholder="John Doe"
            className="w-full bg-[#121212] border border-white/5 rounded-xl px-4 py-3 text-white placeholder-gray-600 text-sm focus:outline-none focus:border-purple-500/50 transition-colors"
          />
        </div>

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

        <div className="flex flex-col gap-1.5 relative">
          <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Password</label>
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
          {formData.password && (
            <div className="mt-2">
              <div className="w-full h-1.5 bg-[#1e1e1e] rounded-full overflow-hidden">
                <div className={`h-full transition-all duration-300 ${passwordStrength.color}`} style={{ width: `${passwordStrength.score}%` }} />
              </div>
              <p className="text-xs text-gray-500 mt-1">{passwordStrength.label}</p>
            </div>
          )}
        </div>

        <div className="flex flex-col gap-4">
          <Label>Account type</Label>
          <RadioGroup defaultValue="seeker" name="role" orientation="horizontal" onChange={(value) => setRole(value)}>
            <Radio value="seeker">
              <Radio.Control><Radio.Indicator /></Radio.Control>
              <Radio.Content><Label>Job Seeker</Label></Radio.Content>
            </Radio>
            <Radio value="recruiter">
              <Radio.Control><Radio.Indicator /></Radio.Control>
              <Radio.Content><Label>Recruiter</Label></Radio.Content>
            </Radio>
          </RadioGroup>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-white text-black font-semibold text-sm h-12 rounded-xl mt-2 hover:bg-gray-200 transition-all shadow-lg"
        >
          {loading ? "Creating Account..." : "Get Started"}
        </button>
      </form>

      <p className="text-center text-sm text-gray-500 mt-6">
        Already have an account?{" "}
        <Link href={`/login?redirect=${redirectTo}`} className="text-purple-400 hover:text-purple-300 font-medium text-sm transition-colors">
          Sign In
        </Link>
      </p>
    </div>
  );
}
