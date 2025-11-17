import { SiteNavigation } from '@/components/layout/site-navigation';
import { PageWrapper } from '@/components/layout/page-wrapper';
import { JobCard } from '@/components/jobs/job-card';
import { supabase } from '@/lib/supabase';

interface Job {
  id: string;
  title: string;
  location: string;
  salary_min: number;
  salary_max: number;
  remote_policy: string;
  skills: string[];
  company: {
    name: string;
  };
}

export default async function CareersPage() {
  const { data: jobs } = await supabase
    .from('jobs')
    .select(`
      *,
      company:companies(name)
    `)
    .order('created_at', { ascending: false });

  return (
    <PageWrapper>
      <SiteNavigation />

      <div className="container mx-auto px-4 py-12">
        <div className="max-w-6xl mx-auto">
          <div className="mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Open Positions
            </h1>
            <p className="text-lg text-zinc-400">
              {jobs?.length || 0} opportunities available
            </p>
          </div>

          {jobs && jobs.length > 0 ? (
            <div className="grid grid-cols-1 gap-6">
              {jobs.map((job: Job) => (
                <JobCard
                  key={job.id}
                  id={job.id}
                  title={job.title}
                  company={job.company.name}
                  location={job.location}
                  salaryMin={job.salary_min}
                  salaryMax={job.salary_max}
                  remotePolicy={job.remote_policy}
                  skills={job.skills}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-emerald-500/20 to-cyan-500/20 border border-emerald-500/30 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">📋</span>
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">No jobs available</h3>
              <p className="text-zinc-400">Check back soon for new opportunities</p>
            </div>
          )}
        </div>
      </div>
    </PageWrapper>
  );
}
