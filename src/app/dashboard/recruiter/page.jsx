"use client" 
import DashboardStats from "@/components/dashboard/DashboardStats";
import { useSession, authClient } from "@/lib/auth-client"; 
import { Briefcase, Person, Thunderbolt, CircleCheck } from "@gravity-ui/icons";


const RecruiterDashboardHomePage = () => {

    const { data: session, loading } = useSession();
    if (loading) {
        return <div>Loading...</div>;
    }


    const recruiterStats = [
    { label: "Total Job Posts", value: "48", icon: Briefcase },
    { label: "Total Applicants", value: "1,284", icon: Person },
    { label: "Active Jobs", value: "18", icon: Thunderbolt },
    { label: "Jobs Closed", value: "32", icon: CircleCheck },
  ];


    const user = session?.user;

    return (
        <div className="p-6 space-y-4" >
            <h1 className="text-2xl font-bold ">Welcome Back, {user?.name || "Recruiter"}</h1>
            <DashboardStats data={recruiterStats} />
        </div>
    );
};

export default RecruiterDashboardHomePage;