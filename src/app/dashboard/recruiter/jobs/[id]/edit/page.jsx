import { getJobById } from '@/lib/api/jobs';
import { getRecruiterCompanies } from '@/lib/api/company';
import { getUserSession } from '@/lib/core/session';
import JobEditForm from './JobEditForm';

const EditJobPage = async ({ params }) => {
  const { id } = await params;
  const user = await getUserSession();
  const job = await getJobById(id);
  const companies = await getRecruiterCompanies(user?.id);

  if (!job) {
    return (
      <div className="min-h-screen bg-black text-zinc-400 flex items-center justify-center">
        <p>Job not found.</p>
      </div>
    );
  }

  return (
    <div className="p-6">
      <JobEditForm job={job} companies={companies} />
    </div>
  );
};

export default EditJobPage;
