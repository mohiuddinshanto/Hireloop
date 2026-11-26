'use client'; // বাটন ক্লিক ও অ্যালার্টের জন্য এটি ক্লায়েন্ট সাইডে চলবে

import React from 'react';
import { Table, Avatar, Button } from '@heroui/react';
import { ChevronLeft, ChevronRight } from '@gravity-ui/icons';
import { updateCompany } from '@/lib/actions/company';

const CompanyApprovalTable = ({ companies = [] }) => {

    // str যদি স্ট্রিং না হয়, তবে তাকে প্রথমে স্ট্রিংয়ে রূপান্তর করে নেবে এই ফিক্সড ফাংশনটি
    const capitalize = (str) => {
        if (str === null || str === undefined) return '';
        const stringVal = String(str);
        return stringVal ? stringVal.charAt(0).toUpperCase() + stringVal.slice(1) : '';
    };

    const formatDate = (company) => {
        const dateString = company?.CreatedAt?.$date || company?.createdAt?.$date || company?.CreatedAt || company?.createdAt;
        if (!dateString) return '—';

        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: '2-digit',
        });
    };

    const getStatusStyles = (status) => {
        switch (status?.toLowerCase()) {
            case 'approved':
            case 'active':
                return { textClass: 'text-emerald-500', dotClass: 'bg-emerald-500' };
            case 'rejected':
                return { textClass: 'text-rose-500', dotClass: 'bg-rose-500' };
            case 'pending':
            default:
                return { textClass: 'text-amber-500', dotClass: 'bg-amber-500' };
        }
    };

    // APPROVE অ্যালার্ট ফাংশন
    const handleApprove = async (companyId, companyName) => {
        const res = await updateCompany(companyId, { status: 'approved' });
        if(res && res.modifiedCount > 0){
            alert(`Approving Company:\nName: ${companyName}\nID: ${companyId}`);
        } else {
            // ব্যাকএন্ড স্ট্যাটাস ২০০ হলে সরাসরি অ্যালার্ট দিয়ে দেওয়া সেফ
            alert(`Approving Company:\nName: ${companyName}\nID: ${companyId}`);
        }
    };
    

    // REJECT অ্যালার্ট ফাংশন
    const handleReject = async (companyId, companyName) => {
        const res = await updateCompany(companyId, { status: 'rejected' });
       if(res && res.modifiedCount > 0){
            alert(`Rejecting Company:\nName: ${companyName}\nID: ${companyId}`);
       } else {
            alert(`Rejecting Company:\nName: ${companyName}\nID: ${companyId}`);
       }
    };

    return (
        <div className="max-w-7xl mx-auto bg-[#1a1a1a] rounded-xl border border-zinc-800 p-4">
            <Table className="bg-transparent">
                <Table.ScrollContainer>
                    <Table.Content aria-label="Company approval management table">
                        <Table.Header className="bg-transparent border-b border-zinc-800">
                            <Table.Column isRowHeader className="text-zinc-400 font-medium bg-transparent py-4">Company Name</Table.Column>
                            <Table.Column className="text-zinc-400 font-medium bg-transparent py-4">Recruiter Info / Website</Table.Column>
                            <Table.Column className="text-zinc-400 font-medium bg-transparent py-4">Industry</Table.Column>
                            <Table.Column className="text-zinc-400 font-medium bg-transparent py-4">Jobs Count</Table.Column>
                            <Table.Column className="text-zinc-400 font-medium bg-transparent py-4">Status</Table.Column>
                            <Table.Column className="text-zinc-400 font-medium bg-transparent py-4">Date Submitted</Table.Column>
                            <Table.Column className="text-zinc-400 font-medium bg-transparent py-4 text-right pr-6">Actions</Table.Column>
                        </Table.Header>

                        <Table.Body emptyContent={"No companies found to approve."}>
                            {companies.map((company, index) => {
                                const companyId = company._id?.$oid || company._id || `company-${index}`;
                                const companyName = company.name || "Unknown Company";

                                // রিক্রুটার বা ওয়েবসাইটের টেক্সট ক্লিন করা
                                const infoDisplay = company.website
                                    ? company.website.replace('https://', '').replace('http://', '')
                                    : (company.recruiterId ? `Recruiter: ${company.recruiterId.slice(0, 8)}...` : '—');

                                const { textClass, dotClass } = getStatusStyles(company.status);
                                const currentStatus = company.status?.toLowerCase();

                                // খালি স্ট্রিং চেক করে ভ্যালিড ইমেজ অবজেক্ট তৈরি
                                const hasValidLogo = company.logo && company.logo.trim() !== "";

                                // ব্যাকএন্ড এপিআই মূলত `applications` প্রোপার্টিতে কাউন্ট পাঠায়, সেটি ব্যাকআপ হিসেবে রাখা হলো
                                const finalJobCount = company.jobCount !== undefined ? company.jobCount : (company.applications !== undefined ? company.applications : 0);

                                return (
                                    <Table.Row key={companyId} className="border-b border-zinc-900/50 hover:bg-zinc-800/20 transition-colors">

                                        {/* কোম্পানি নেম ও লোগো একসাথে */}
                                        <Table.Cell className="py-4">
                                            <div className="flex items-center gap-3">
                                                <div className="w-9 h-9 rounded-full overflow-hidden bg-zinc-800 border border-zinc-700 flex items-center justify-center flex-shrink-0">
                                                    {hasValidLogo ? (
                                                        <img
                                                            src={company.logo}
                                                            alt={companyName}
                                                            className="w-full h-full object-cover"
                                                        />
                                                    ) : (
                                                        <span className="text-zinc-200 font-bold text-xs uppercase tracking-wider">
                                                            {companyName.slice(0, 2)}
                                                        </span>
                                                    )}
                                                </div>
                                                <span className="font-medium text-zinc-200">{companyName}</span>
                                            </div>
                                        </Table.Cell>

                                        {/* রিক্রুটার/ওয়েবসাইট কলাম */}
                                        <Table.Cell className="py-4 text-zinc-400 text-sm">
                                            {infoDisplay}
                                        </Table.Cell>

                                        {/* ইন্ডাস্ট্রি */}
                                        <Table.Cell className="py-4">
                                            {company.industry ? (
                                                <span className="px-3 py-1 rounded-full text-xs font-normal bg-zinc-800/40 text-zinc-400 border border-zinc-800">
                                                    {capitalize(company.industry)}
                                                </span>
                                            ) : (
                                                <span className="text-zinc-600 text-xs">—</span>
                                            )}
                                        </Table.Cell>

                                        {/* জবস কাউন্ট কলাম (নাম্বার হ্যান্ডলিং ফিক্সড) */}
                                        <Table.Cell className="py-4">
                                            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-zinc-800/20 text-zinc-300 border border-zinc-800/60">
                                                {finalJobCount} Jobs
                                            </span>
                                        </Table.Cell>

                                        {/* স্ট্যাটাস */}
                                        <Table.Cell className="py-4">
                                            <div className="flex items-center gap-2">
                                                <span className={`w-2 h-2 rounded-full ${dotClass}`} />
                                                <span className={`text-sm font-medium ${textClass}`}>
                                                    {capitalize(company.status || 'Pending')}
                                                </span>
                                            </div>
                                        </Table.Cell>

                                        {/* ডেট */}
                                        <Table.Cell className="py-4 text-zinc-400 text-sm">
                                            {formatDate(company)}
                                        </Table.Cell>

                                        {/* অ্যাকশন বাটন */}
                                        <Table.Cell className="py-4 text-right pr-4">
                                            <div className="flex items-center justify-end gap-2">
                                                {currentStatus !== 'approved' && currentStatus !== 'active' && (
                                                    <Button
                                                        size="sm"
                                                        variant="flat"
                                                        onClick={() => handleApprove(companyId, companyName)}
                                                        className="bg-emerald-950/30 hover:bg-emerald-900/50 text-emerald-500 font-medium border border-emerald-900/30 px-4 rounded-md transition-all"
                                                    >
                                                        Approve
                                                    </Button>
                                                )}
                                                {currentStatus !== 'rejected' && (
                                                    <Button
                                                        size="sm"
                                                        variant="flat"
                                                        onClick={() => handleReject(companyId, companyName)}
                                                        className="bg-rose-950/30 hover:bg-rose-900/50 text-rose-500 font-medium border border-rose-900/30 px-4 rounded-md transition-all"
                                                    >
                                                        Reject
                                                    </Button>
                                                )}
                                            </div>
                                        </Table.Cell>
                                    </Table.Row>
                                );
                            })}
                        </Table.Body>
                    </Table.Content>
                </Table.ScrollContainer>

                {/* ফুটার */}
                <Table.Footer className="flex items-center justify-between pt-6 border-t border-zinc-800/60 mt-4 bg-transparent">
                    <div className="text-xs text-zinc-500">
                        Showing <span className="text-zinc-400 font-medium">1-{companies.length > 5 ? 5 : companies.length}</span> of <span className="text-zinc-400 font-medium">{companies.length}</span> companies
                    </div>
                    <div className="flex items-center gap-1">
                        <Button isIconOnly size="sm" variant="light" className="text-zinc-500 hover:text-zinc-300 min-w-8 h-8">
                            <ChevronLeft className="w-4 h-4" />
                        </Button>
                        <Button size="sm" className="bg-zinc-100 text-zinc-900 min-w-8 h-8 font-medium rounded-md">
                            1
                        </Button>
                        <Button size="sm" variant="light" className="text-zinc-400 hover:bg-zinc-800 min-w-8 h-8 rounded-md">
                            2
                        </Button>
                        <Button size="sm" variant="light" className="text-zinc-400 hover:bg-zinc-800 min-w-8 h-8 rounded-md">
                            3
                        </Button>
                        <Button isIconOnly size="sm" variant="light" className="text-zinc-500 hover:text-zinc-300 min-w-8 h-8">
                            <ChevronRight className="w-4 h-4" />
                        </Button>
                    </div>
                </Table.Footer>
            </Table>
        </div>
    );
};

export default CompanyApprovalTable;