import JobFiltersAndList from "@/components/jobs/JobFiltersAndList";
import { getJobs } from "@/lib/api/jobs";

export default async function JobsPage({ searchParams }) {
  const filter = await searchParams;

  const querySearch = new URLSearchParams(filter);
  const stringQuery = querySearch.toString();

  const {jobs, total} = await getJobs(stringQuery) || [];

  return (
    <div className="p-8 bg-black min-h-screen">
      <div className="container mx-auto">
        {/* সব ডেটা একসাথে ক্লায়েন্ট রেপার কম্পোনেন্টে পাঠিয়ে দেওয়া হলো */}
        <JobFiltersAndList filter={filter} allJobs={jobs} total={total} />
      </div>
    </div>
  );
}