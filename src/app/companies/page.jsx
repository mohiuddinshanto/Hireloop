import Link from "next/link";
import { serverFetch } from "@/lib/core/server";

export const metadata = { title: "Hiring companies" };
export const dynamic = "force-dynamic";

export default async function CompaniesPage() {
  let companies = [];
  try {
    const result = await serverFetch("/api/public/companies");
    companies = Array.isArray(result) ? result : [];
  } catch (error) {
    console.error("Could not load companies:", error);
  }

  return <section className="min-h-screen bg-black px-4 py-12 text-white sm:px-6"><div className="mx-auto max-w-6xl">
    <p className="text-sm font-semibold uppercase tracking-[.16em] text-violet-300">Meet the teams</p><h1 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">Hiring companies</h1><p className="mt-4 max-w-2xl text-zinc-400">Explore approved companies and see the roles they are hiring for.</p>
    {companies.length ? <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{companies.map((company) => <Link key={company._id} href={`/companies/${company._id}`} className="rounded-2xl border border-white/10 bg-white/[.03] p-6 transition-colors hover:border-violet-400/50 hover:bg-white/[.05]"><div className="flex items-center gap-4">{company.logo ? <img src={company.logo} alt="" className="h-12 w-12 rounded-xl object-cover" /> : <div aria-hidden="true" className="flex h-12 w-12 items-center justify-center rounded-xl bg-violet-500/15 font-semibold text-violet-200">{company.name?.[0] || "C"}</div>}<div className="min-w-0"><h2 className="truncate font-semibold">{company.name}</h2><p className="mt-1 text-sm text-zinc-400">{company.industry || "Company"}</p></div></div><p className="mt-5 text-sm text-zinc-400">{company.location || "Location not listed"}</p><p className="mt-3 text-sm font-medium text-violet-300">{company.jobCount || 0} open roles <span aria-hidden="true">→</span></p></Link>)}</div> : <div className="mt-10 rounded-2xl border border-white/10 bg-white/[.03] p-8 text-center"><h2 className="text-xl font-semibold">No companies listed yet</h2><p className="mt-2 text-zinc-400">Approved hiring company profiles will appear here.</p><Link className="mt-5 inline-flex font-semibold text-violet-300 hover:text-white" href="/jobs">Browse jobs <span className="ml-2" aria-hidden="true">→</span></Link></div>}
  </div></section>;
}
