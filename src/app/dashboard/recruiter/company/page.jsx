
import { getUserSession } from "@/lib/core/session";
import CompanyForm from "./CompanyForm";
import { getRecruiterCompanies } from "@/lib/api/company";


const PostJobPage = async () => {
    const user = await getUserSession();
   console.log(user, "user session in company page");
    const companies = await getRecruiterCompanies();
   console.log(companies, "companies in company page");
   
   
 
  
    return (
        <div className="p-6 space-y-4">
            <CompanyForm recruiterId={user?.id}  companies={companies}/>
        </div>
    );
};

export default PostJobPage;
