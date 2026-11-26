import Link from "next/link";
import JobCard from "./JobCard";
import { Container, SectionHeading } from "./ui";

export default function FeaturedJobs({ jobs = [] }) {
  return <section className="py-16 sm:py-20"><Container>
    <div className="flex items-end justify-between gap-4"><SectionHeading title="Featured jobs" text="Recent roles with pay and work arrangement shown up front." /><Link href="/jobs" className="shrink-0 text-sm font-semibold text-[#C4B5FD] hover:text-white">View all jobs <span aria-hidden="true">→</span></Link></div>
    {jobs.length ? <div className="hl-glass mt-10 divide-y divide-white/10 overflow-hidden rounded-3xl">{jobs.map((job) => <JobCard key={job.id} job={job} />)}</div> : <div className="hl-glass mt-10 rounded-3xl p-8 text-center"><h3 className="hl-display text-xl font-semibold">No featured roles right now</h3><p className="hl-muted mt-2">Check back soon or browse all available jobs.</p><Link href="/jobs" className="mt-5 inline-flex text-sm font-semibold text-[#C4B5FD] hover:text-white">Browse jobs <span className="ml-2" aria-hidden="true">→</span></Link></div>}
  </Container></section>;
}
