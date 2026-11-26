"use server";
import { headers } from "next/headers";
import { revalidatePath } from "next/cache";
import { auth } from "../auth";

export const updateUserRole = async (userID, role) => {
    const data = await auth.api.setRole({
        body: {
            userId: userID,
            role: role,
        },
        headers: await headers(),
    });
    revalidatePath('/admin/users');
    return data;
}