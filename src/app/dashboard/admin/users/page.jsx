import UserTable from '@/components/admin/UsersTable';
import { getUsersList } from '@/lib/api/uses';


const AdminUsersPage = async () => {
    const data = await getUsersList();
    // সেফটি চেকের জন্য ফলব্যাক খালি অ্যারে [] দেওয়া হয়েছে
    const users = data?.users || []; 

    return (
        <div className="p-6 bg-[#121212] min-h-screen">
            <UserTable users={users} />
        </div>
    );
};

export default AdminUsersPage;