"use client";

import Image from "next/image";
import { BriefcaseFill, ChartBar, Magnifier, Star } from "@gravity-ui/icons";

const stats = [
  {
    icon: <BriefcaseFill className="w-5 h-5 text-white/60" />,
    value: "50K",
    label: "Active Jobs",
  },
  {
    icon: <ChartBar className="w-5 h-5 text-white/60" />,
    value: "12K",
    label: "Companies",
  },
  {
    icon: <Magnifier className="w-5 h-5 text-white/60" />,
    value: "2M",
    label: "Job Seekers",
  },
  {
    icon: <Star className="w-5 h-5 text-white/60" />,
    value: "97%",
    label: "Satisfication Rate",
  },
];

export default function StatsSection() {
  return (
    <section className="relative w-full overflow-hidden bg-black min-h-[520px] flex flex-col items-center justify-end pb-10">
      {/* Globe background image */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none">
        <div className="relative w-full h-full">
          <Image
            src="/images/globe.png"
            alt="Globe background"
            fill
            className="object-cover object-center opacity-90"
            priority
          />
        </div>
      </div>

      {/* Subtle dark vignette at bottom so cards sit cleanly */}
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-black/60 to-transparent pointer-events-none" />

      {/* Centered headline text */}
      <div className="relative z-10 text-center mb-8 px-4">
        <p className="text-white/80 text-lg md:text-xl font-light tracking-wide">
          Assisting over{" "}
          <span className="text-white font-semibold">15,000 job seekers</span>
          <br />
          find their dream positions.
        </p>
      </div>

      {/* Stats cards row */}
      <div className="relative z-10 w-full max-w-5xl px-4 grid grid-cols-2 md:grid-cols-4 gap-3">
        {stats.map((stat, i) => (
          <div
            key={i}
            className="
              bg-[#111113]/90 border border-white/[0.07]
              rounded-2xl p-5 flex flex-col gap-4
              backdrop-blur-md
              hover:border-white/20 hover:bg-[#18181b]/90
              transition-all duration-300
              group
            "
          >
            {/* Icon */}
            <div className="group-hover:text-white/80 transition-colors duration-300">
              {stat.icon}
            </div>

            {/* Value */}
            <div>
              <p className="text-white text-3xl md:text-4xl font-semibold tracking-tight leading-none mb-1">
                {stat.value}
              </p>
              <p className="text-white/40 text-sm font-normal">{stat.label}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}