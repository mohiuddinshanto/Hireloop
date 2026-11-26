import { getJobById } from '@/lib/api/jobs';
import React from 'react';
import ApplyButton from '@/components/jobs/ApplyButton'; // আমরা নিচে এই কম্পোনেন্টটি বানাবো
import { Calendar, Briefcase, CircleDollar, Pin, Rocket } from '@gravity-ui/icons';

const JobDetailsPage = async ({ params }) => {
  const { id } = await params;
  const job = await getJobById(id);

  if (!job) {
    return (
      <div className="min-h-screen bg-black text-zinc-400 flex items-center justify-center">
        <p>Job not found or has been removed.</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-[#ededed] p-4 md:p-8">
      <div className="max-w-4xl mx-auto bg-[#121212] border border-[#1e1e1e] rounded-2xl overflow-hidden p-6 md:p-8 flex flex-col gap-8">
        
        {/* হেডার সেকশন (কোম্পানি লোগো, টাইটেল, লোকেশন) */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 pb-6 border-b border-[#1e1e1e]">
          <div className="flex items-center gap-4">
            {job.companyLogo && (
              <img 
                src={job.companyLogo} 
                alt={`${job.companyName} logo`} 
                className="w-16 h-16 rounded-xl object-contain bg-[#1a1a1a] p-2 border border-[#262626]"
              />
            )}
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-white mb-1">{job.title}</h1>
              <p className="text-zinc-400 text-sm font-medium">{job.companyName}</p>
            </div>
          </div>
          
          {/* অ্যাপ্লাই বাটন রেপার (ক্লায়েন্ট কম্পোনেন্ট) */}
          <ApplyButton jobId={job._id?.$oid || job._id} />
        </div>

        {/* কি ইনফরমেশন গ্রিড (স্যালারি, ডেডলাইন, টাইপ) */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 bg-[#1a1a1a] p-4 rounded-xl border border-[#262626]">
          <div className="flex items-center gap-3">
            <Briefcase className="w-5 h-5 text-[#a855f7]" />
            <div>
              <p className="text-xs text-zinc-500 uppercase font-semibold">Job Type</p>
              <p className="text-sm font-medium capitalize text-zinc-200">{job.type?.replace("-", " ")}</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <CircleDollar className="w-5 h-5 text-[#22c55e]" />
            <div>
              <p className="text-xs text-zinc-500 uppercase font-semibold">Salary Range</p>
              <p className="text-sm font-medium text-zinc-200">
                {job.salaryMin} - {job.salaryMax} {job.currency}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Pin className="w-5 h-5 text-[#3b82f6]" />
            <div>
              <p className="text-xs text-zinc-500 uppercase font-semibold">Location</p>
              <p className="text-sm font-medium text-zinc-200">
                {job.location} {job.isRemote && <span className="text-xs text-emerald-500 bg-emerald-500/10 px-1.5 py-0.5 rounded ml-1">Remote</span>}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Calendar className="w-5 h-5 text-[#f43f5e]" />
            <div>
              <p className="text-xs text-zinc-500 uppercase font-semibold">Deadline</p>
              <p className="text-sm font-medium text-zinc-200">{job.deadline}</p>
            </div>
          </div>
        </div>

        {/* বিস্তারিত সেকশনসমূহ */}
        <div className="flex flex-col gap-6">
          
          {/* ১. রেসপন্সিবিলিটি */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-2 flex items-center gap-2">
              <span className="w-1.5 h-4 bg-[#a855f7] rounded-full"></span>
              Responsibilities
            </h3>
            <p className="text-zinc-400 text-sm leading-relaxed bg-[#161616] p-4 rounded-xl border border-[#222]">
              {job.responsibilities}
            </p>
          </div>

          {/* ২. রিকোয়ারমেন্টস (কমা দিয়ে আলাদা করা থাকলে লিস্ট আকারে দেখাবে) */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-2 flex items-center gap-2">
              <span className="w-1.5 h-4 bg-[#ec4899] rounded-full"></span>
              Requirements
            </h3>
            <div className="flex flex-wrap gap-2 bg-[#161616] p-4 rounded-xl border border-[#222]">
              {job.requirements?.split(',').map((req, index) => (
                <span 
                  key={index} 
                  className="bg-[#222] text-zinc-300 text-xs font-medium px-3 py-1.5 rounded-lg border border-[#333]"
                >
                  {req.trim()}
                </span>
              ))}
            </div>
          </div>

          {/* ৩. বেনিফিটস */}
          {job.benefits && (
            <div>
              <h3 className="text-lg font-semibold text-white mb-2 flex items-center gap-2">
                <span className="w-1.5 h-4 bg-emerald-500 rounded-full"></span>
                Benefits & Perks
              </h3>
              <p className="text-zinc-400 text-sm leading-relaxed bg-[#161616] p-4 rounded-xl border border-[#222]">
                {job.benefits}
              </p>
            </div>
          )}

        </div>

      </div>
    </div>
  );
};

export default JobDetailsPage;