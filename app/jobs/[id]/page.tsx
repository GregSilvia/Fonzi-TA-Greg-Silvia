import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { MapPin, DollarSign, Briefcase, Clock, ArrowRight, Building2 } from 'lucide-react';
import { FloatingAIAssistant } from '@/components/floating-ai-assistant';
import { SiteNavigation } from '@/components/layout/site-navigation';
import { PageWrapper } from '@/components/layout/page-wrapper';
import { supabase } from '@/lib/supabase';

export async function generateStaticParams() {
  const fallback = [
    { id: "d44a41cd-d0ea-4308-96e6-d045581d0697" },
  ];

  try {
    const { data: jobs } = await supabase.from("jobs").select("id");
    if (!jobs || jobs.length === 0) return fallback;
    return jobs.map((job) => ({ id: job.id.toString() }));
  } catch (err) {
    return fallback;
  }
}

interface Company {
  id: string;
  name: string;
  description: string;
}

interface Job {
  id: string;
  title: string;
  description: string;
  location: string;
  salary_min: number;
  salary_max: number;
  remote_policy: string;
  skills: string[];
  company: Company;
}

export default async function JobPage({
  params,
}: {
  params: { id: string };
}) {
  const { data: job } = await supabase
    .from('jobs')
    .select(`
      *,
      company:companies(*)
    `)
    .eq('id', params.id)
    .maybeSingle();

  if (!job) {
    return (
      <PageWrapper>
        <SiteNavigation />
        <div className="flex items-center justify-center min-h-screen">
          <div className="text-zinc-400">Job not found</div>
        </div>
      </PageWrapper>
    );
  }

  return (
    <PageWrapper>
      <SiteNavigation />

        <div className="container mx-auto px-16 py-16 mr-[480px] ml-12">
          <div className="space-y-16">
              <header className="space-y-8">
                <div className="flex items-start justify-between gap-6">
                  <div className="flex-1 space-y-6">
                    <div className="flex items-center gap-3">
                      <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 backdrop-blur-sm">
                        <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></div>
                        <span className="text-xs font-medium text-emerald-400 tracking-wide uppercase">Open Position</span>
                      </div>
                      <div className="h-1 w-1 rounded-full bg-zinc-700"></div>
                      <span className="text-xs text-zinc-500">Full-time</span>
                    </div>

                    <div>
                      <div className="flex items-center gap-2.5 mb-3">
                        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-emerald-500/20 to-cyan-500/20 border border-emerald-500/30 flex items-center justify-center">
                          <Building2 className="h-4 w-4 text-emerald-400" strokeWidth={2} />
                        </div>
                        <p className="text-base text-zinc-400">{job.company.name}</p>
                      </div>
                      <h1 className="text-5xl font-bold text-white mb-6 tracking-tight leading-tight">
                        {job.title}
                      </h1>
                    </div>

                    <div className="flex flex-wrap gap-3">
                      {[
                        { icon: MapPin, label: job.location },
                        { icon: DollarSign, label: `$${(job.salary_min / 1000).toFixed(0)}k–${(job.salary_max / 1000).toFixed(0)}k` },
                        { icon: Briefcase, label: job.remote_policy },
                        { icon: Clock, label: 'Posted 2d ago' }
                      ].map((item, idx) => (
                        <div key={idx} className="group flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-br from-white/[0.07] to-white/[0.03] border border-white/10 hover:bg-gradient-to-br hover:from-emerald-500/10 hover:to-cyan-500/10 hover:border-emerald-500/30 transition-all duration-200 shadow-sm">
                          <item.icon className="h-4 w-4 text-zinc-500 group-hover:text-emerald-400 transition-colors duration-200" strokeWidth={1.5} />
                          <span className="text-sm text-zinc-300">{item.label}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Button className="group relative bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-400 hover:to-cyan-400 text-white px-6 h-11 rounded-lg text-sm font-medium shadow-lg shadow-emerald-500/20 hover:shadow-emerald-500/30 transition-all duration-200">
                    Apply Now
                    <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-0.5 transition-transform duration-200" strokeWidth={2} />
                  </Button>
                  <Button variant="ghost" className="h-11 px-6 rounded-lg border border-white/10 hover:bg-white/[0.05] hover:border-emerald-500/30 text-zinc-300 hover:text-white text-sm font-medium transition-all duration-200">
                    Save for Later
                  </Button>
                </div>
              </header>

              <section className="space-y-5">
                <div className="flex items-center gap-4">
                  <div className="h-px flex-1 bg-gradient-to-r from-transparent via-emerald-500/20 to-transparent"></div>
                  <h2 className="text-xl font-semibold text-white">About the Role</h2>
                  <div className="h-px flex-1 bg-gradient-to-r from-transparent via-emerald-500/20 to-transparent"></div>
                </div>
                <div className="text-zinc-300 leading-relaxed text-[15px] whitespace-pre-wrap">
                  {job.description}
                </div>
              </section>

              <section className="space-y-5">
                <div className="flex items-center gap-4">
                  <div className="h-px flex-1 bg-gradient-to-r from-transparent via-emerald-500/20 to-transparent"></div>
                  <h2 className="text-xl font-semibold text-white">Required Skills</h2>
                  <div className="h-px flex-1 bg-gradient-to-r from-transparent via-emerald-500/20 to-transparent"></div>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {job.skills.map((skill: string, index: number) => (
                    <Badge
                      key={index}
                      className="group px-4 py-2 text-sm font-medium bg-gradient-to-br from-white/[0.08] to-white/[0.03] border border-white/10 hover:from-emerald-500/20 hover:to-cyan-500/10 hover:border-emerald-500/40 text-zinc-300 hover:text-emerald-200 transition-all duration-200 rounded-lg cursor-default shadow-sm"
                    >
                      {skill}
                    </Badge>
                  ))}
                </div>
              </section>

              <section className="space-y-5">
                <div className="flex items-center gap-4">
                  <div className="h-px flex-1 bg-gradient-to-r from-transparent via-emerald-500/20 to-transparent"></div>
                  <h2 className="text-xl font-semibold text-white">About {job.company.name}</h2>
                  <div className="h-px flex-1 bg-gradient-to-r from-transparent via-emerald-500/20 to-transparent"></div>
                </div>
                <div className="p-6 rounded-xl bg-gradient-to-br from-white/[0.06] to-white/[0.02] border border-white/10 shadow-xl backdrop-blur-sm">
                  <p className="text-zinc-300 leading-relaxed text-[15px]">
                    {job.company.description}
                  </p>
                </div>
              </section>

              <section className="space-y-5">
                <div className="flex items-center gap-4">
                  <div className="h-px flex-1 bg-gradient-to-r from-transparent via-emerald-500/20 to-transparent"></div>
                  <h2 className="text-xl font-semibold text-white">What We Offer</h2>
                  <div className="h-px flex-1 bg-gradient-to-r from-transparent via-emerald-500/20 to-transparent"></div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {[
                    'Competitive salary + equity',
                    'Comprehensive health benefits',
                    'Remote-first work culture',
                    'Learning & development budget',
                    'Flexible PTO policy',
                    'Latest tools & equipment'
                  ].map((benefit, idx) => (
                    <div key={idx} className="group flex items-start gap-3 px-4 py-3 rounded-lg bg-gradient-to-br from-white/[0.07] to-white/[0.03] border border-white/10 hover:from-emerald-500/10 hover:to-cyan-500/5 hover:border-emerald-500/30 transition-all duration-200 shadow-sm">
                      <div className="w-5 h-5 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center flex-shrink-0 mt-0.5 group-hover:bg-emerald-500/20 transition-colors duration-200">
                        <div className="w-1.5 h-1.5 rounded-full bg-emerald-400"></div>
                      </div>
                      <span className="text-sm text-zinc-300">{benefit}</span>
                    </div>
                  ))}
                </div>
              </section>

              <section className="pt-8 border-t border-white/5">
                <div className="relative overflow-hidden flex items-center justify-between p-6 rounded-xl bg-gradient-to-br from-emerald-500/20 via-cyan-500/15 to-emerald-500/20 border border-emerald-500/30 shadow-xl shadow-emerald-500/10">
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-emerald-500/5 to-transparent animate-pulse"></div>
                  <div className="relative">
                    <h3 className="text-lg font-semibold text-white mb-1">Ready to apply?</h3>
                    <p className="text-sm text-zinc-400">Join our team and make an impact</p>
                  </div>
                  <Button className="relative bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-400 hover:to-cyan-400 text-white px-6 h-11 rounded-lg text-sm font-medium shadow-lg shadow-emerald-500/20 hover:shadow-emerald-500/30 transition-all duration-200">
                    Submit Application
                  </Button>
                </div>
              </section>
          </div>
        </div>

        <FloatingAIAssistant job={job} />
    </PageWrapper>
  );
}
