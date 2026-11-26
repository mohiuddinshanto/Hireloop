import { protectedFetch } from "../core/server";

export const getRecruiterCompanies = async () => {
    return protectedFetch('/api/my/companies');
}

export const getCompanies = () => {
    return protectedFetch('/api/companies');
}

export const getLoggedInRecruiterCompany = async (recruiterId) => {
    return getRecruiterCompanies();
}
