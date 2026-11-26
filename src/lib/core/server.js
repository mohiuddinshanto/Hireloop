'use server';

import { redirect } from "next/navigation";
import { auth } from "../auth";
import { getUserToken } from "./session";


export const authHeader = async () => {
    const token = await getUserToken();
    const header = token ? {
        authorization: `Bearer ${token}`
    } : {}
    return header;
}


export const serverFetch = async (path) => {
    const response = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}${path}`);
    return response.json();
}


export const protectedFetch = async (path) => {
    const response = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}${path}`, {
        headers: await authHeader()
    });

    return handleStatusCode(response);
}

export const serverMutation = async (path, data, method = 'POST') => {
    const response = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}${path}`, {
        method: method,
        headers: {
            'Content-Type': 'application/json',
            ...await authHeader()
        },
        body: JSON.stringify(data),
    })

    return handleStatusCode(response);
}

const handleStatusCode = async (res) => {
    if (res.status === 401) {
        redirect('/unauthorized');
    } else if (res.status === 403) {
        redirect('/forbidden');
    }
    return res.json();
}