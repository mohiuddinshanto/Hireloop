'use server';

import { revalidatePath } from "next/cache";
import { serverMutation } from "../core/server";

export const createJob = async (newJobData) => {
  return serverMutation('/api/jobs', newJobData);
}

export const updateJob = async (jobId, jobData) => {
  const res = await serverMutation(`/api/jobs/${jobId}`, jobData, 'PATCH');
  revalidatePath('/dashboard/recruiter/jobs');
  return res;
}

export const deleteJob = async (jobId) => {
  const res = await serverMutation(`/api/jobs/${jobId}`, {}, 'DELETE');
  revalidatePath('/dashboard/recruiter/jobs');
  return res;
}
