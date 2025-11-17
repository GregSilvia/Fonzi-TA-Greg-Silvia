import { ProfileForm } from '@/components/profile-form';
import { SiteNavigation } from '@/components/layout/site-navigation';
import { PageWrapper } from '@/components/layout/page-wrapper';

export default function ProfilePage() {
  return (
    <PageWrapper>
      <SiteNavigation />

      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-white mb-2">Your Profile</h1>
            <p className="text-zinc-400">
              Complete your profile to apply to jobs faster and stand out to employers
            </p>
          </div>

          <ProfileForm />
        </div>
      </div>
    </PageWrapper>
  );
}
