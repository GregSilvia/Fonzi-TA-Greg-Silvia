import { Button } from '@/components/ui/button';
import { SiteNavigation } from '@/components/layout/site-navigation';
import { PageWrapper } from '@/components/layout/page-wrapper';
import { ArrowRight, Briefcase, Users, Sparkles } from 'lucide-react';
import Link from 'next/link';

export default function Home() {
  return (
    <PageWrapper>
      <SiteNavigation />

      <div className="container mx-auto px-4 py-20">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/20">
            <Sparkles className="h-4 w-4 text-emerald-400" />
            <span className="text-sm text-emerald-400 font-medium">AI-Powered Job Search</span>
          </div>

          <h1 className="text-6xl md:text-7xl font-bold text-white tracking-tight">
            Find Your Dream Job
            <span className="block mt-2 bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
              Faster Than Ever
            </span>
          </h1>

          <p className="text-xl text-zinc-400 max-w-2xl mx-auto leading-relaxed">
            Chat with our AI assistant to discover the perfect role. Get instant answers about job requirements, company culture, and interview prep.
          </p>

          <div className="flex items-center justify-center gap-4 pt-4">
            <Link href="/careers">
              <Button className="bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-400 hover:to-cyan-400 text-white px-8 h-12 rounded-lg text-base font-medium shadow-lg shadow-emerald-500/25 hover:shadow-emerald-500/40 transition-all duration-200">
                Browse Jobs
                <ArrowRight className="ml-2 h-5 w-5" strokeWidth={2} />
              </Button>
            </Link>
            <Link href="/profile">
              <Button
                variant="outline"
                className="h-12 px-8 rounded-lg border-white/10 bg-white/[0.03] hover:bg-white/[0.06] text-zinc-300 hover:text-white text-base font-medium transition-all duration-200"
              >
                Create Profile
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-16">
            {[
              {
                icon: Sparkles,
                title: 'AI Assistant',
                description: 'Get instant answers about any job posting through our intelligent chat'
              },
              {
                icon: Briefcase,
                title: 'Smart Profiles',
                description: 'Save your info once, apply to multiple jobs with one click'
              },
              {
                icon: Users,
                title: 'Top Companies',
                description: 'Access opportunities from leading tech companies worldwide'
              }
            ].map((feature, index) => (
              <div
                key={index}
                className="p-6 rounded-xl bg-gradient-to-br from-white/[0.06] to-white/[0.02] border border-white/10 hover:border-emerald-500/30 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-emerald-500/20 to-cyan-500/20 border border-emerald-500/30 flex items-center justify-center mb-4">
                  <feature.icon className="h-6 w-6 text-emerald-400" strokeWidth={2} />
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">{feature.title}</h3>
                <p className="text-sm text-zinc-400 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </PageWrapper>
  );
}
