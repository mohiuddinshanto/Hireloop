import Link from "next/link";
import { categories } from "./data";
import { ButtonLink, Container, PinIcon, SearchIcon } from "./ui";

function OrbitRing() {
  return <svg aria-hidden="true" viewBox="0 0 600 600" fill="none" className="pointer-events-none absolute -right-72 top-1/2 w-[640px] max-w-none -translate-y-1/2 opacity-40 lg:-right-20 lg:opacity-90">
    <circle cx="300" cy="300" r="290" stroke="rgba(167,139,250,.18)" />
    <circle cx="300" cy="300" r="210" stroke="rgba(167,139,250,.14)" />
    <circle cx="300" cy="300" r="130" stroke="rgba(167,139,250,.22)" />
    <circle cx="300" cy="300" r="250" stroke="rgba(167,139,250,.25)" strokeDasharray="2 10" className="hl-spin hl-spin-rev" />
    <g className="hl-spin"><circle cx="590" cy="300" r="5" fill="#A78BFA" className="hl-node" /></g>
    <g className="hl-spin hl-spin-rev"><circle cx="300" cy="90" r="4" fill="#C4B5FD" className="hl-node" /></g>
    <circle cx="300" cy="300" r="6" fill="#7C3AED" className="hl-node" />
  </svg>;
}

export default function Hero() {
  return <section className="relative overflow-hidden pb-20 pt-16 sm:pb-28 sm:pt-24">
    <div aria-hidden="true" className="hl-dots pointer-events-none absolute inset-0" /><OrbitRing />
    <Container className="relative">
      <p className="mb-5 text-sm font-semibold uppercase tracking-[.18em] text-violet-300">Your next chapter starts here</p>
      <h1 className="hl-display max-w-3xl text-[2.6rem] font-semibold leading-[1.05] sm:text-6xl lg:text-7xl">Find the job that fits your next step</h1>
      <p className="hl-muted mt-6 max-w-xl text-lg leading-8">Search open roles, compare pay and work arrangements, and apply in a few clicks.</p>
      <form action="/jobs" method="get" role="search" className="hl-glass mt-10 flex max-w-3xl flex-col gap-2 rounded-3xl p-2 md:flex-row md:items-center md:rounded-full">
        <div className="flex flex-1 items-center gap-3 px-4"><SearchIcon className="h-5 w-5 shrink-0 text-[#9A94AD]" /><label htmlFor="home-search" className="sr-only">Job title or keyword</label><input id="home-search" name="search" type="search" placeholder="Job title or keyword" className="hl-bare h-12 w-full bg-transparent text-base placeholder:text-[#8C85A0]" /></div>
        <div aria-hidden="true" className="hidden h-6 w-px bg-white/10 md:block" />
        <div className="flex flex-1 items-center gap-3 border-t border-white/10 px-4 md:border-0"><PinIcon className="h-5 w-5 shrink-0 text-[#9A94AD]" /><label htmlFor="home-location" className="sr-only">Location</label><input id="home-location" name="location" type="search" placeholder="City or remote" className="hl-bare h-12 w-full bg-transparent text-base placeholder:text-[#8C85A0]" /></div>
        <button type="submit" className="hl-btn hl-btn-primary hl-btn-lg">Search Jobs</button>
      </form>
      <nav aria-label="Popular job categories" className="mt-7 flex max-w-3xl flex-wrap items-center gap-2"><span className="hl-muted mr-1 text-sm">Popular:</span>{categories.map((category) => <Link key={category.slug} href={`/jobs?category=${category.slug}`} className="rounded-full border border-white/10 px-4 py-1.5 text-sm text-[#D9D4E7] transition-colors hover:border-[#A78BFA] hover:text-white">{category.label}</Link>)}</nav>
      <div className="mt-8"><ButtonLink href="/jobs" variant="ghost" size="sm">Explore all open roles <span aria-hidden="true">→</span></ButtonLink></div>
    </Container>
  </section>;
}
