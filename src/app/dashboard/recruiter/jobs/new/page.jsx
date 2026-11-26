import React from 'react';
import PostJobForm from './PostJobForm';
import { getUserSession } from '@/lib/core/session';
import { getRecruiterCompanies } from '@/lib/api/company';


const PostJobPage = async () => {
   
 const user = await getUserSession();
        console.log(user, "user session in newJob page");

    const companies = await getRecruiterCompanies();
        // console.log(companies, "companies in newJob page");

    

    return (
        <div>
            <PostJobForm  recruiterId={user?.id}  companies={companies}/>
        </div>
    );
};

export default PostJobPage;
