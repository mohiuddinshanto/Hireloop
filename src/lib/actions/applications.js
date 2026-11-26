"use server";

import { revalidatePath } from "next/cache";
import { serverMutation } from "../core/server";

export const submitApplication = async (newApplicationData) => {
    return serverMutation('/api/applications', newApplicationData);
}

export const updateApplicationStatus = async (applicationId, data) => {
    const res = await serverMutation(`/api/applications/${applicationId}`, data, 'PATCH');
    revalidatePath('/dashboard/recruiter/jobs');
    return res;
}
