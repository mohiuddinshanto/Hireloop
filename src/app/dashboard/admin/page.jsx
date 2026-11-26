import { getUserSession } from '@/lib/core/session';
import { auth } from '@/lib/auth';
import { headers } from 'next/headers';
import { BriefcaseFill, Person, Bulb, Check } from '@gravity-ui/icons';

const AdminDashboard = async () => {
  const user = await getUserSession();
  const usersData = await auth.api.listUsers({
    query: { sortBy: "createdAt", sortDirection: "desc", limit: 100 },
    headers: await headers(),
  });
  const allUsers = usersData?.users || [];
  const seekers = allUsers.filter(u => u.role === 'seeker').length;
  const recruiters = allUsers.filter(u => u.role === 'recruiter').length;
  const admins = allUsers.filter(u => u.role === 'admin').length;

  const stats = [
    { icon: <Person className="w-5 h-5" />, value: seekers, label: 'Job Seekers' },
    { icon: <BriefcaseFill className="w-5 h-5" />, value: recruiters, label: 'Recruiters' },
    { icon: <Bulb className="w-5 h-5" />, value: admins, label: 'Admins' },
    { icon: <Check className="w-5 h-5" />, value: allUsers.length, label: 'Total Users' },
  ];

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-zinc-100 mb-6">Admin Dashboard</h1>
      <p className="text-zinc-500 mb-6">Welcome back, {user?.name}</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((stat, i) => (
          <div key={i} className="bg-[#121214] border border-zinc-800/60 rounded-xl p-5 flex flex-col gap-3">
            <div className="w-10 h-10 rounded-xl bg-zinc-800/70 flex items-center justify-center text-zinc-400">
              {stat.icon}
            </div>
            <div>
              <p className="text-2xl font-bold text-zinc-100">{stat.value}</p>
              <p className="text-sm text-zinc-500">{stat.label}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-[#121214] border border-zinc-800/60 rounded-xl p-6">
        <h2 className="text-lg font-semibold text-zinc-100 mb-2">Platform Overview</h2>
        <p className="text-sm text-zinc-500">Manage users, approve companies, and monitor platform activity from the sidebar.</p>
      </div>
    </div>
  );
};

export default AdminDashboard;
