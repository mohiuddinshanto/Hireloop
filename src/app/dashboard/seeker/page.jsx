import { getUserSession } from '@/lib/core/session';
import { getApplicationsByApplicant } from '@/lib/api/applications';
import { BriefcaseFill, FileText, Star, Clock } from '@gravity-ui/icons';

const SeekerDashboard = async () => {
  const user = await getUserSession();
  const applications = await getApplicationsByApplicant(user?.id) || [];
  const appliedCount = applications.length;
  const reviewedCount = applications.filter(a => a.status === 'reviewed' || a.status === 'shortlisted').length;
  const acceptedCount = applications.filter(a => a.status === 'accepted').length;

  const stats = [
    { icon: <BriefcaseFill className="w-5 h-5" />, value: appliedCount, label: 'Total Applications' },
    { icon: <Clock className="w-5 h-5" />, value: reviewedCount, label: 'Under Review' },
    { icon: <Star className="w-5 h-5" />, value: acceptedCount, label: 'Accepted' },
    { icon: <FileText className="w-5 h-5" />, value: 0, label: 'Saved Jobs' },
  ];

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-zinc-100 mb-6">
        Welcome Back, {user?.name || 'Seeker'}
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((stat, i) => (
          <div key={i} className="bg-[#121214] border border-zinc-800/60 rounded-xl p-5 flex flex-col gap-3 hover:border-zinc-700 transition-colors">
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
        <h2 className="text-lg font-semibold text-zinc-100 mb-4">Recent Applications</h2>
        {applications.length > 0 ? (
          <div className="space-y-3">
            {applications.slice(0, 5).map((app, i) => (
              <div key={i} className="flex items-center justify-between bg-zinc-900/40 rounded-lg p-3 border border-zinc-800/40">
                <div>
                  <p className="text-zinc-200 font-medium">{app.jobTitle || 'Job'}</p>
                  <p className="text-xs text-zinc-500">{app.companyName}</p>
                </div>
                <span className={`text-xs px-2 py-1 rounded-full capitalize ${
                  app.status === 'applied' ? 'bg-blue-950/40 text-blue-400 border border-blue-900/50' :
                  app.status === 'reviewed' ? 'bg-yellow-950/40 text-yellow-400 border border-yellow-900/50' :
                  app.status === 'shortlisted' ? 'bg-purple-950/40 text-purple-400 border border-purple-900/50' :
                  app.status === 'accepted' ? 'bg-green-950/40 text-green-400 border border-green-900/50' :
                  app.status === 'rejected' ? 'bg-red-950/40 text-red-400 border border-red-900/50' :
                  'bg-zinc-800/40 text-zinc-400'
                }`}>{app.status || 'Applied'}</span>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-zinc-500 text-sm">No applications yet. Start browsing jobs!</p>
        )}
      </div>
    </div>
  );
};

export default SeekerDashboard;
