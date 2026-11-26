"use client";

import React from "react";
import { Rocket } from "@gravity-ui/icons";
import Link from "next/link";

export default function ApplyButton({ jobId }) {


  return (
    <Link
      href={`/jobs/${jobId}/apply`}

      className="w-full md:w-auto bg-[#a855f7] hover:bg-[#9333ea] text-white font-semibold text-sm px-6 h-11 rounded-xl flex items-center justify-center gap-2 transition-all shadow-lg shadow-purple-500/10 active:scale-95"
    >
      <Rocket className="w-4 h-4" />
      Apply Now
    </Link>
  );
}