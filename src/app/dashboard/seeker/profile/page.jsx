import { getUserSession } from '@/lib/core/session';
import ProfileForm from './ProfileForm';

const ProfilePage = async () => {
  const user = await getUserSession();
  return (
    <div className="p-6 max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold text-zinc-100 mb-6">My Profile</h1>
      <ProfileForm user={user} />
    </div>
  );
};

export default ProfilePage;
