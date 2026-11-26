"use client";

import {Pagination} from "@heroui/react";
import React, { useEffect, useState } from "react";
import { Magnifier } from "@gravity-ui/icons";
import JobCard from "./JobCard";
import { useRouter } from "next/navigation";

export default function JobFiltersAndList({ allJobs = [], filter = {}, total }) {
  const [search, setSearch] = useState(filter.search || "");
  const [location] = useState(filter.location || "");
  const [category, setCategory] = useState(filter.category || "all");
  const [type, setType] = useState(filter.type || "all");
  const [remoteOnly, setRemoteOnly] = useState(filter.isRemote || false);

  const [page, setPage] = useState(filter.page || 1);
  const totalItems = total || 0;
  const itemsPerPage = 9;
  const totalPages = Math.ceil(totalItems / itemsPerPage);

     const getPageNumbers = () => {
    const pages = [];
    pages.push(1);
    if (page > 3) {
      pages.push("ellipsis");
    }
    const start = Math.max(2, page - 1);
    const end = Math.min(totalPages - 1, page + 1);
    for (let i = start; i <= end; i++) {
      pages.push(i);
    }
    if (page < totalPages - 2) {
      pages.push("ellipsis");
    }
    pages.push(totalPages);
    return pages;
  };
    
  
  const startItem = (page - 1) * itemsPerPage + 1;
  const endItem = Math.min(page * itemsPerPage, totalItems);

  const filteredJobs = allJobs;
  const router = useRouter();

  useEffect (()=>{
    const sp = new URLSearchParams();

    if(search){
      sp.set("search", search);
    }

    if(location){
      sp.set("location", location);
    }

    if(type !== "all"){
      sp.set("type", type);
    } 
    if(category !== "all"){
      sp.set("category", category);
    }
    if(remoteOnly){
      sp.set("isRemote", true);
    }

    if(page){
      sp.set("page", page);
    }
    
    const path = `/jobs?${sp.toString()}`
    router.push(path);


  

  }, [type, category, remoteOnly, search, location, page, router])

  return (
    <div className="flex flex-col gap-8">

      {/* ফিল্টার বার */}
      <div className="w-full bg-[#121212] border border-[#1e1e1e] p-5 rounded-2xl flex flex-col md:flex-row items-end gap-4 text-[#ededed]">

        {/* ১. সার্চ */}
        <div className="w-full md:flex-1">
          <label className="text-xs font-semibold uppercase tracking-wider text-[#a1a1aa] mb-2 block">
            Search Jobs
          </label>
          <div className="bg-[#1a1a1a] border border-[#262626] rounded-xl h-11 flex items-center px-3 gap-2 focus-within:border-[#3e3e3e] transition-all duration-200">
            <Magnifier className="w-4 h-4 text-[#a1a1aa] shrink-0" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search position, company or skills..."
              className="bg-transparent w-full h-full text-sm text-white placeholder-[#52525b] focus:outline-none"
            />
          </div>
        </div>

        {/* ২. ক্যাটাগরি */}
        <div className="w-full md:w-64">
          <label className="text-xs font-semibold uppercase tracking-wider text-[#a1a1aa] mb-2 block">
            Category
          </label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full bg-[#1a1a1a] border border-[#262626] rounded-xl px-3 h-11 text-sm text-[#e4e4e7] hover:border-[#3e3e3e] transition-all focus:outline-none focus:border-[#3e3e3e] cursor-pointer"
          >
            <option value="all">All Categories</option>
            <option value="development">Web Development</option>
            <option value="design">UI/UX Design</option>
            <option value="data">Data Science & Analytics</option>
            <option value="devops">DevOps & Cloud</option>
            <option value="mobile">Mobile App Dev</option>
            <option value="ai">Artificial Intelligence</option>
            <option value="security">Cyber Security</option>
            <option value="automotive">Automotive Tech</option>
          </select>
        </div>

        {/* ৩. জব টাইপ */}
        <div className="w-full md:w-52">
          <label className="text-xs font-semibold uppercase tracking-wider text-[#a1a1aa] mb-2 block">
            Job Type
          </label>
          <select
            value={type}
            onChange={(e) => setType(e.target.value)}
            className="w-full bg-[#1a1a1a] border border-[#262626] rounded-xl px-3 h-11 text-sm text-[#e4e4e7] hover:border-[#3e3e3e] transition-all focus:outline-none focus:border-[#3e3e3e] cursor-pointer"
          >
            <option value="all">All Types</option>
            <option value="full-time">Full-Time</option>
            <option value="part-time">Part-Time</option>
            <option value="contract">Contract</option>
          </select>
        </div>

        {/* ৪. Remote Toggle */}
        <div className="w-full md:w-auto flex flex-col gap-2">
          <label className="text-xs font-semibold uppercase tracking-wider text-[#a1a1aa] block">
            Remote Only
          </label>
          <button
            onClick={() => setRemoteOnly((prev) => !prev)}
            className={`h-11 px-4 rounded-xl border text-sm font-medium transition-all duration-200 ${
              remoteOnly
                ? "bg-purple-600 border-purple-500 text-white"
                : "bg-[#1a1a1a] border-[#262626] text-[#a1a1aa] hover:border-[#3e3e3e] hover:text-white"
            }`}
          >
            {remoteOnly ? "✓ Remote" : "Remote"}
          </button>
        </div>

      </div>

      {/* রেজাল্ট কাউন্ট */}
      <p className="text-sm text-[#52525b] -mt-4">
        {filteredJobs.length} job{filteredJobs.length !== 1 ? "s" : ""} found
      </p>

      {/* জব লিস্ট */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredJobs.length > 0 ? (
          filteredJobs.map((job, index) => (
            <JobCard key={job._id?.$oid || job._id || index} jobs={job} />
          ))
        ) : (
          <div className="col-span-full text-center text-[#52525b] py-16 text-sm border border-dashed border-[#1e1e1e] rounded-2xl">
            No positions found matching your search or filter configuration.
          </div>
        )}
      </div>
      <div>
        <Pagination className="w-full">
      <Pagination.Summary>
        Showing {startItem}-{endItem} of {totalItems} results
      </Pagination.Summary>
      <Pagination.Content>
        <Pagination.Item>
          <Pagination.Previous isDisabled={page === 1} onPress={() => setPage((p) => p - 1)}>
            <Pagination.PreviousIcon />
            <span>Previous</span>
          </Pagination.Previous>
        </Pagination.Item>
        {getPageNumbers().map((p, i) =>
          p === "ellipsis" ? (
            <Pagination.Item key={`ellipsis-${i}`}>
              <Pagination.Ellipsis />
            </Pagination.Item>
          ) : (
            <Pagination.Item key={p}>
              <Pagination.Link isActive={p === page} onPress={() => setPage(p)}>
                {p}
              </Pagination.Link>
            </Pagination.Item>
          ),
        )}
        <Pagination.Item>
          <Pagination.Next isDisabled={page === totalPages} onPress={() => setPage((p) => p + 1)}>
            <span>Next</span>
            <Pagination.NextIcon />
          </Pagination.Next>
        </Pagination.Item>
      </Pagination.Content>
    </Pagination>
      </div>

    </div>
  );
}
