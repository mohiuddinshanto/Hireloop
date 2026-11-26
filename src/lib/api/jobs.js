import { serverFetch } from "../core/server";

export const getCompanyJobs = async (companyId , status = 'active') => {
    const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/jobs?companyId=${companyId}&status=${status}`);
    return res.json();
};



export const getJobs = async (stringQuery) => {
    return serverFetch(`/api/jobs?${stringQuery}`);
};


export const getJobById = async (jobId) => {
    return serverFetch(`/api/jobs/${jobId}`);
}