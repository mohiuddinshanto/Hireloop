import { Container } from "./ui";

export default function Stats({ totalJobs = 0 }) {
  return <section className="pb-16 sm:pb-20"><Container><div className="hl-glass flex flex-col gap-5 rounded-3xl px-6 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-10 sm:py-9"><div><p className="text-sm font-semibold uppercase tracking-[.14em] text-violet-300">A good next step starts with a good search</p><p className="hl-muted mt-2 max-w-xl">Explore opportunities from hiring teams and find the role that feels right for you.</p></div><div className="shrink-0 border-t border-white/10 pt-5 sm:border-l sm:border-t-0 sm:pl-10 sm:pt-0"><p className="hl-display text-4xl font-semibold">{new Intl.NumberFormat("en").format(totalJobs)}<span className="ml-2 text-2xl text-violet-300">+</span></p><p className="hl-muted mt-1 text-sm">active job listings</p></div></div></Container></section>;
}
