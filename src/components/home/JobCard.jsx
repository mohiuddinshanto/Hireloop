import { ButtonLink, PinIcon } from "./ui";

export default function JobCard({ job }) {
  return <article className="group relative flex flex-col gap-4 p-5 transition-colors before:absolute before:inset-y-0 before:left-0 before:w-0.5 before:bg-[#A78BFA] before:opacity-0 before:transition-opacity hover:bg-white/[.03] hover:before:opacity-100 sm:flex-row sm:items-center sm:gap-6 sm:p-6">
    <span aria-hidden="true" className="hl-display hidden h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-base font-semibold text-[#C4B5FD] sm:flex">{job.company?.[0] || "H"}</span>
    <div className="min-w-0 flex-1"><h3 className="hl-display text-lg font-semibold">{job.title}</h3><p className="hl-muted mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm"><span>{job.company}</span><span className="flex items-center gap-1"><PinIcon className="h-4 w-4" />{job.location}</span></p></div>
    <ul className="flex flex-wrap gap-2 text-xs text-[#D9D4E7]"><li className="rounded-full border border-white/10 px-3 py-1">{job.arrangement}</li><li className="rounded-full border border-white/10 px-3 py-1">{job.type}</li></ul>
    <p className="text-sm font-semibold sm:w-36 sm:text-right">{job.salary}</p>
    <ButtonLink href={`/jobs/${job.id}`} variant="outline" size="sm" className="self-start sm:self-auto" aria-label={`View ${job.title} at ${job.company}`}>View role</ButtonLink>
  </article>;
}
