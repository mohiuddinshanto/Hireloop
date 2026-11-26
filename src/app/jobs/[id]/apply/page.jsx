import { getJobById } from '@/lib/api/jobs';
import { getUserSession } from '@/lib/core/session';
import { redirect } from 'next/navigation';
import React from 'react';
import JobApply from './JobApply';
import { Button } from '@heroui/react';
import { FiAlertTriangle, FiArrowLeft } from 'react-icons/fi';
import Link from 'next/link';
import { getApplicationsByApplicant } from '@/lib/api/applications';
import { getPlanById } from '@/lib/api/plans';

const ApplyPage = async ({ params }) => {
    const user = await getUserSession();
    const { id } = await params;

    const plan = await getPlanById(user?.plan || "seeker_free"); 
   

    
    
    if (!user) {
        redirect(`/login?redirect=/jobs/${id}`);
    }

    if (user.role !== "seeker") {
        return (
            <div className="min-h-[60vh] flex items-center justify-center px-4">
                <div className="max-w-md w-full text-center p-8 bg-content1 rounded-2xl shadow-medium border border-divider flex flex-col items-center">
                    
                    <div className="w-16 h-16 bg-danger-50 text-danger rounded-full flex items-center justify-center mb-6">
                        <FiAlertTriangle size={32} />
                    </div>
                    
                    <h2 className="text-xl font-bold text-foreground mb-2">
                        Access Denied
                    </h2>
                    <p className="text-default-500 text-small mb-6 leading-relaxed">
                        You are currently logged in as a <span className="font-semibold text-danger capitalize">{user.role}</span>. Only candidates with a Seeker account can apply for jobs.
                    </p>

                    {/* শুধু ব্যাক টু জবস বাটনটি রাখা হলো */}
                    <div className="w-full flex justify-center">
                        <Link 
                            href="/jobs" 
                            className="w-full sm:w-auto flex items-center justify-center z-10"
                        >
                            <Button 
                                variant="flat" 
                                color="default"
                                startContent={<FiArrowLeft />}
                                className="w-full sm:px-8"
                                as="span"
                            >
                                Back to Jobs
                            </Button>
                        </Link>
                    </div>
                </div>
            </div>
        );
    }


    const applicants = await getApplicationsByApplicant(user.id);
    console.log(applicants, "applicants");

    const job = await getJobById(id);

    return (
     
        <div className="container mx-auto py-10 max-w-xl px-4">
            {/* অ্যাপ্লিকেশনের লিমিট দেখানোর প্রিমিয়াম কার্ড */}
            <div className="mb-8 p-6 bg-content1 rounded-2xl shadow-sm border border-divider">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-4">
                    <div>
                        <h3 className="text-base font-semibold text-foreground">
                            Monthly Application Usage
                        </h3>
                        <p className="text-tiny text-default-400">
                            Your Current Plan: <span className="font-medium text-primary uppercase">{plan.name}</span>
                        </p>
                    </div>
                    <div className="text-right sm:text-right">
                        <span className="text-xl font-bold text-foreground">
                            {applicants.length}
                        </span>
                        <span className="text-default-400 text-small"> / {plan.MaxApplications}</span>
                        <p className="text-tiny text-default-400">Applications used</p>
                    </div>
                </div>

                {/* কাস্টম প্রগ্রেস বার */}
                <div className="w-full bg-default-100 h-2 rounded-full overflow-hidden mb-2">
                    <div 
                        className={`h-full transition-all duration-500 rounded-full ${
                            applicants.length >= plan.MaxApplications 
                                ? 'bg-danger' 
                                : applicants.length >= plan.MaxApplications - 1 
                                ? 'bg-warning' 
                                : 'bg-primary'
                        }`}
                        style={{ width: `${Math.min((applicants.length / plan.MaxApplications) * 100, 100)}%` }}
                    />
                </div>

                {/* লিমিট অনুযায়ী ডাইনামিক মেসেজ */}
                <p className="text-tiny text-default-500">
                    {applicants.length >= plan.MaxApplications 
                        ? "⚠️ You've reached your monthly limit. Upgrade your plan to apply for more jobs."
                        : `You can submit ${plan.MaxApplications - applicants.length} more application(s) this month.`
                    }
                </p>
            </div>

            {/* কন্ডিশনাল রেন্ডারিং: লিমিট থাকলে ফর্ম দেখাবে, না থাকলে সুন্দর এরর ও আপগ্রেড বাটন দেখাবে */}
            {applicants.length < plan.MaxApplications ? (
                <JobApply applicant={user} job={job} />
            ) : (
                <div className="p-6 bg-danger-50 border border-danger-100 rounded-2xl text-center flex flex-col items-center gap-4">
                    <p className="text-danger text-small font-medium">
                        Application Limit Exceeded! Please upgrade your account to unlock unlimited applications.
                    </p>
                    
                    {/* /plan রাউটের লিংক বাটন */}
                    <Link href="/plans" className="w-full sm:w-auto z-10">
                        <Button 
                            color="danger" 
                            variant="solid" 
                            className="font-medium shadow-sm w-full sm:px-6"
                            as="span"
                        >
                            Upgrade Plan Now
                        </Button>
                    </Link>
                </div>
            )}
        </div>
    );
};

export default ApplyPage;