import HomePage from "@/components/home/HomePage";
import { getJobs } from "@/lib/api/jobs";

export const metadata = {
  title: "Find your next opportunity | HireLoop",
  description: "Discover open roles, compare work arrangements, and find your next opportunity on HireLoop.",
};

export const dynamic = "force-dynamic";

function formatSalary(job) {
  const minimum = Number(job.salaryMin);
  const maximum = Number(job.salaryMax);
  if (!minimum && !maximum) return "Salary not listed";
  const currency = job.currency || "USD";
  const format = (value) => new Intl.NumberFormat("en", { maximumFractionDigits: 0 }).format(value);
  if (minimum && maximum) return `${currency} ${format(minimum)}–${format(maximum)}`;
  return `${currency} ${format(minimum || maximum)}${minimum ? "+" : ""}`;
}

export default async function Page() {
  let jobs = [];
  let totalJobs = 0;

  try {
    const result = await getJobs("status=active&page=1&perPage=6");
    jobs = Array.isArray(result) ? result : result?.jobs || [];
    totalJobs = Array.isArray(result) ? result.length : Number(result?.total) || 0;
    jobs = jobs.map((job) => ({
      id: job._id,
      title: job.title || "Untitled role",
      company: job.companyName || "Hiring company",
      location: job.location || (job.isRemote ? "Remote" : "Location not listed"),
      arrangement: job.isRemote ? "Remote" : "On-site",
      type: job.type || "Full-time",
      salary: formatSalary(job),
    }));
  } catch (error) {
    console.error("Could not load featured HireLoop jobs:", error);
  }

  return <HomePage jobs={jobs} totalJobs={totalJobs} />;
}
