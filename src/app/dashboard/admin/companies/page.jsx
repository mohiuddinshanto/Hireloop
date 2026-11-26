import React from 'react';
import { getCompanies } from '@/lib/api/company';
import CompanyApprovalTable from '@/components/dashboard/CompanyApprovalTable';


const AdminCompaniesPage = async () => {
    // সার্ভার সাইড থেকে ডেটা ফেচিং
    const companies = await getCompanies() || [];
    console.log(companies, "companies in admin dashboard");

    return (
        <div className="w-full min-h-screen bg-[#121212] text-zinc-100 p-8">
            {/* ডেটা প্রপ্স হিসেবে ক্লায়েন্ট টেবিলে পাঠিয়ে দেওয়া হচ্ছে */}
            <CompanyApprovalTable companies={companies} />
        </div>
    );
};

export default AdminCompaniesPage;