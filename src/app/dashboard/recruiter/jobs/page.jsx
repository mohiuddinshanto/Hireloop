import JobTableClient from '@/components/jobs/JobTableClient';
import { getLoggedInRecruiterCompany } from '@/lib/api/company';

import { getCompanyJobs } from '@/lib/api/jobs';
import { getUserSession } from '@/lib/core/session';


const RecruiterJobs = async () => {


    const company = await getLoggedInRecruiterCompany();
   


    
    const jobs = await getCompanyJobs(company._id);
   





    return (
      <div className="p-6 bg-black min-h-screen">
            <h1 className="text-xl font-bold text-white mb-4">Manage Job Postings</h1>
            <p>View, update, and manage your current job postings.</p>
            
            
            <JobTableClient jobs={jobs} />
        </div>
    );
};

export default RecruiterJobs;