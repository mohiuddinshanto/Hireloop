'use server';

import { revalidatePath } from "next/cache";
import { serverMutation } from "../core/server";


export const createCompany = async (newCompanyData) => {
    return serverMutation('/api/companies', newCompanyData);
}

export const updateCompany = async (id , data) => {
    const res = await serverMutation(`/api/companies/${id}`, data, 'PATCH');
    revalidatePath('/dashboard/admin/companies');
    return res;
}


// export const createCompany = async (newCompanyData) => {
//     const response = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/companies`, {
//         method: 'POST',
//         headers: {
//             'Content-Type': 'application/json',
//         },
//         body: JSON.stringify(newCompanyData),
//     })
//     return response.json();
// }