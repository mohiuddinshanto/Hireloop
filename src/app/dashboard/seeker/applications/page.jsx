import React from 'react';
import { Table, Link } from "@heroui/react";
import { ArrowUpRightFromSquare } from "@gravity-ui/icons";
import { getApplicationsByApplicant } from '@/lib/api/applications';
import { getUserSession } from '@/lib/core/session';

const SeekerApplicationsPage = async () => {
    const user = await getUserSession();
    let jobs = [];
    let loadError = false;

    try {
        const applications = await getApplicationsByApplicant(user?.id);
        if (Array.isArray(applications)) {
            jobs = applications;
        } else {
            loadError = true;
            console.error('Applications API returned an unexpected response.');
        }
    } catch (error) {
        if (error?.digest?.startsWith('NEXT_REDIRECT')) throw error;
        loadError = true;
        console.error('Failed to load seeker applications:', error);
    }

    // Formatter for MongoDB-style date objects or strings
    const formatDate = (dateObj) => {
        if (!dateObj) return 'N/A';
        const dateStr = dateObj.$date || dateObj;
        return new Date(dateStr).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        });
    };

    return (
        <div className="p-6 max-w-6xl mx-auto space-y-4">
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-100">
                    Seeker Applications 
                    <span className="ml-2 px-2.5 py-0.5 text-sm font-semibold bg-blue-100 text-blue-800 rounded-full dark:bg-blue-900 dark:text-blue-200">
                        {jobs.length}
                    </span>
                </h2>
            </div>

            {loadError ? (
                <div role="alert" className="rounded-xl border border-red-900/50 bg-red-950/30 p-5 text-sm text-red-300">
                    Your applications could not be loaded. Please try again in a moment.
                </div>
            ) : (
            <Table aria-label="Job Applications Table" shadow="sm">
                <Table.ScrollContainer>
                    <Table.Content className="min-w-[800px]">
                        <Table.Header>
                            <Table.Column isRowHeader className="text-left font-semibold">Company</Table.Column>
                            <Table.Column className="text-left font-semibold">Job Title</Table.Column>
                            <Table.Column className="text-left font-semibold">Status</Table.Column>
                            <Table.Column className="text-left font-semibold">Applied Date</Table.Column>
                            <Table.Column className="text-center font-semibold">Resume</Table.Column>
                        </Table.Header>
                        
                        <Table.Body>
                            {jobs.map((job, index) => {
                                const id = job._id?.$oid || job.id || `app-${index}`;
                                const status = job.status || 'applied';
                                const statusStyles = {
                                    'applied': 'bg-blue-950/40 text-blue-400 border-blue-900/50',
                                    'reviewed': 'bg-yellow-950/40 text-yellow-400 border-yellow-900/50',
                                    'shortlisted': 'bg-purple-950/40 text-purple-400 border-purple-900/50',
                                    'accepted': 'bg-green-950/40 text-green-400 border-green-900/50',
                                    'rejected': 'bg-red-950/40 text-red-400 border-red-900/50',
                                };
                                const statusClass = statusStyles[status] || 'bg-zinc-800/40 text-zinc-400';

                                return (
                                    <Table.Row key={id} className="hover:bg-gray-50 dark:hover:bg-zinc-800/50 transition-colors">
                                        <Table.Cell className="font-medium text-gray-900 dark:text-gray-100">
                                            {job.companyName || 'N/A'}
                                        </Table.Cell>
                                        <Table.Cell className="text-gray-600 dark:text-gray-300">
                                            {job.jobTitle || 'N/A'}
                                        </Table.Cell>
                                        <Table.Cell>
                                            <span className={`inline-block px-2.5 py-1 text-xs font-medium rounded-full capitalize border ${statusClass}`}>
                                                {status}
                                            </span>
                                        </Table.Cell>
                                        <Table.Cell className="text-gray-500 dark:text-gray-400">
                                            {formatDate(job.CreatedAt)}
                                        </Table.Cell>
                                        <Table.Cell className="text-center">
                                            {job.resumeLink ? (
                                                <Link 
                                                    href={job.resumeLink} 
                                                    target="_blank" 
                                                    rel="noopener noreferrer"
                                                    className="inline-flex items-center gap-1.5 text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 text-sm font-medium"
                                                >
                                                    View Resume
                                                    <ArrowUpRightFromSquare className="w-3.5 h-3.5" />
                                                </Link>
                                            ) : (
                                                <span className="text-gray-400">—</span>
                                            )}
                                        </Table.Cell>
                                    </Table.Row>
                                );
                            })}
                            {jobs.length === 0 && (
                                <Table.Row>
                                    <Table.Cell colSpan={5} className="text-center py-8 text-gray-500">
                                        No applications found.
                                    </Table.Cell>
                                </Table.Row>
                            )}
                        </Table.Body>
                    </Table.Content>
                </Table.ScrollContainer>
            </Table>
            )}
        </div>
    );
};

export default SeekerApplicationsPage;
