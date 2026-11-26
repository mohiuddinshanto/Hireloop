import Link from "next/link";

const links = [
  { label: "Browse jobs", href: "/jobs" },
  { label: "Companies", href: "/companies" },
  { label: "Pricing", href: "/plans" },
  { label: "Create an account", href: "/signup" },
];

export default function Footer() {
  return <footer className="border-t border-white/10 bg-[#07050C] px-6 py-8 text-gray-400"><div className="mx-auto flex max-w-7xl flex-col gap-5 sm:flex-row sm:items-center sm:justify-between"><div><Link href="/" className="font-bold text-white">Hire<span className="text-violet-300">Loop</span></Link><p className="mt-2 text-sm text-gray-500">Find your next opportunity.</p></div><nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2">{links.map((link) => <Link key={link.href} href={link.href} className="text-sm transition-colors hover:text-white">{link.label}</Link>)}</nav><p className="text-xs text-gray-600">© {new Date().getFullYear()} HireLoop</p></div></footer>;
}
