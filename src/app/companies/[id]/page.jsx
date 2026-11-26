import { notFound } from "next/navigation";
import Link from "next/link";
import { serverFetch } from "@/lib/core/server";

export default async function CompanyProfilePage({ params }) {
  const { id } = await params;
  let company;
  let jobs = [];

  try {
    company = await serverFetch(`/api/public/companies/${encodeURIComponent(id)}`);
    if (company?.message || !company?._id) notFound();
    const result = await serverFetch(`/api/jobs?companyId=${encodeURIComponent(company._id)}&status=active`);
    jobs = Array.isArray(result) ? result : result?.jobs || [];
  } catch (error) {
    if (error?.digest?.startsWith("NEXT_NOT_FOUND")) throw error;
    notFound();
  }

  return <div className="min-h-screen bg-black px-4 py-8 text-[#ededed] md:px-8"><div className="mx-auto max-w-4xl">
    <section className="mb-8 rounded-2xl border border-[#1e1e1e] bg-[#121212] p-6 md:p-8">
      <div className="flex items-center gap-5 border-b border-[#1e1e1e] pb-6">{company.logo ? <img src={company.logo} alt={`${company.name} logo`} className="h-20 w-20 rounded-2xl border border-zinc-800 object-cover" /> : <div aria-hidden="true" className="flex h-20 w-20 items-center justify-center rounded-2xl bg-zinc-800 text-2xl font-bold text-violet-300">{company.name?.[0] || "C"}</div>}<div><h1 className="text-2xl font-bold text-white">{company.name}</h1><p className="mt-1 text-sm text-zinc-400">{[company.industry, company.location].filter(Boolean).join(" · ")}</p></div></div>
      <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3 text-sm text-zinc-300">{company.employeeCount && <span>{company.employeeCount} employees</span>}{company.website && <a href={company.website.startsWith("http") ? company.website : `https://${company.website}`} target="_blank" rel="noreferrer" className="text-violet-300 hover:text-white">Company website ↗</a>}</div>
      {company.description && <p className="mt-6 border-t border-[#1e1e1e] pt-6 text-sm leading-relaxed text-zinc-400">{company.description}</p>}
    </section>
    <h2 className="mb-4 text-xl font-bold text-white">Open positions ({jobs.length})</h2>
    <div className="space-y-3">{jobs.map((job) => <Link key={job._id} href={`/jobs/${job._id}`} className="block rounded-xl border border-[#1e1e1e] bg-[#121212] p-4 transition-colors hover:border-violet-400/50"><div className="flex flex-wrap items-center justify-between gap-3"><div><h3 className="font-semibold text-white">{job.title}</h3><p className="mt-1 text-sm text-zinc-400">{job.location || (job.isRemote ? "Remote" : "Location not listed")}{job.isRemote && <span className="text-emerald-400"> · Remote</span>}</p></div><span className="rounded-full bg-zinc-800/60 px-3 py-1 text-xs capitalize text-zinc-300">{job.type}</span></div></Link>)}{jobs.length === 0 && <p className="text-sm text-zinc-500">No open positions at this time.</p>}</div>
  </div></div>;
}
