import FinalCta from "./FinalCta";
import FeaturedJobs from "./FeaturedJobs";
import Hero from "./Hero";
import Paths from "./Paths";
import Stats from "./Stats";

export default function HomePage({ jobs, totalJobs }) {
  return <div className="hl-body min-h-full bg-[#07050C] text-[#F4F2FA]"><Hero /><FeaturedJobs jobs={jobs} /><Paths /><Stats totalJobs={totalJobs} /><FinalCta /></div>;
}
