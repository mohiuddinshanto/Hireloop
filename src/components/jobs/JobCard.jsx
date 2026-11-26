import React from "react";
import { Card } from "@heroui/react";
import { Briefcase, CircleDollar, MapPin, ArrowUpRight } from "@gravity-ui/icons";
import Link from "next/link";

export default function JobCard({ jobs }) {
 

// cetagory salaryMin salaryMax title 
  
  const {
    _id,
    title = "Position Title",
    responsibilities = "No description provided.",
    location = "Remote",
    isRemote = false,
    type = "Full-time",
    salaryMin = "0",
    salaryMax = "0",
    companyName = "Anonymous Company",
    companyLogo = "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=80&auto=format&fit=crop&q=60"
  } = jobs || {};

  // Formats text to look clean like the image (e.g., 5000 -> 5k)
  const formatSalary = (min, max) => {
    const kMin = parseInt(min) >= 1000 ? `${parseInt(min) / 1000}k` : min;
    const kMax = parseInt(max) >= 1000 ? `${parseInt(max) / 1000}k` : max;
    return `$${kMin}–$${kMax}`;
  };

  const jobId = _id?.$oid || "";

  return (
    <Card className="w-full max-w-[440px] bg-[#121212] border border-[#1e1e1e] p-6 text-[#ededed] rounded-3xl shadow-xl transition-all duration-300 hover:border-[#2a2a2a]">
      
      {/* Header Section */}
      <Card.Header className="flex flex-col gap-3 p-0 items-start">
        <div className="flex items-center gap-3 w-full">
          <img 
            src={companyLogo} 
            alt={companyName} 
            className="w-10 h-10 rounded-xl object-cover border border-[#2a2a2a]"
          />
          <span className="text-sm font-medium text-[#a1a1aa] tracking-wide">
            {companyName}
          </span>
        </div>
        
        <div className="mt-1">
          <Card.Title className="text-3xl font-semibold tracking-tight text-white">
            {title}
          </Card.Title>
          <Card.Description className="text-sm mt-2 text-[#a1a1aa] leading-relaxed font-normal">
            {responsibilities}
          </Card.Description>
        </div>
      </Card.Header>

      {/* Content Section (Badges) */}
      <Card.Content className="flex flex-wrap gap-2 mt-6 p-0">
        {/* Location */}
        <div className="flex items-center gap-2 bg-[#1a1a1a] px-3 py-2 rounded-full border border-[#262626]">
          <MapPin className="text-[#d4a373] w-4 h-4" />
          <span className="text-xs font-medium text-[#e4e4e7]">{location}</span>
        </div>

        {/* Workspace Type */}
        <div className="flex items-center gap-2 bg-[#1a1a1a] px-3 py-2 rounded-full border border-[#262626]">
          <Briefcase className="text-[#a855f7] w-4 h-4" />
          <span className="text-xs font-medium text-[#e4e4e7] capitalize">
            {isRemote ? "Remote" : type}
          </span>
        </div>

        {/* Salary */}
        {salaryMax > 0 && (
          <div className="flex items-center gap-2 bg-[#1a1a1a] px-3 py-2 rounded-full border border-[#262626]">
            <CircleDollar className="text-[#ec4899] w-4 h-4" />
            <span className="text-xs font-medium text-[#e4e4e7]">
              {formatSalary(salaryMin, salaryMax)}/mo
            </span>
          </div>
        )}
      </Card.Content>

      {/* Footer Section */}
      <Card.Footer className="mt-8 p-0 flex justify-start">
        <Link 
          href={`/jobs/${_id}`}
          className="group flex items-center gap-2 text-white font-medium text-base transition-colors duration-200 hover:text-[#a1a1aa]"
        >
          Apply Now 
          <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </Link>
      </Card.Footer>

    </Card>
  );
}