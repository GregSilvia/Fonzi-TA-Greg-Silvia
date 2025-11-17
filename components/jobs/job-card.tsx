import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { MapPin, DollarSign, Briefcase, ArrowRight, Building2 } from 'lucide-react';
import Link from 'next/link';

interface JobCardProps {
  id: string;
  title: string;
  company: string;
  location: string;
  salaryMin: number;
  salaryMax: number;
  remotePolicy: string;
  skills: string[];
}

export function JobCard({
  id,
  title,
  company,
  location,
  salaryMin,
  salaryMax,
  remotePolicy,
  skills
}: JobCardProps) {
  return (
    <Link href={`/jobs/${id}`}>
      <div className="group relative overflow-hidden rounded-xl bg-gradient-to-br from-white/[0.06] to-white/[0.02] border border-white/10 hover:border-emerald-500/30 transition-all duration-300 p-6 cursor-pointer shadow-lg hover:shadow-emerald-500/10">
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/0 to-cyan-500/0 group-hover:from-emerald-500/5 group-hover:to-cyan-500/5 transition-all duration-300"></div>

        <div className="relative space-y-4">
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1 space-y-2">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-emerald-500/20 to-cyan-500/20 border border-emerald-500/30 flex items-center justify-center">
                  <Building2 className="h-4 w-4 text-emerald-400" strokeWidth={2} />
                </div>
                <span className="text-sm text-zinc-400">{company}</span>
              </div>

              <h3 className="text-xl font-semibold text-white group-hover:text-emerald-300 transition-colors duration-200">
                {title}
              </h3>
            </div>

            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20">
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></div>
              <span className="text-xs font-medium text-emerald-400">Open</span>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.03] border border-white/[0.06]">
              <MapPin className="h-3.5 w-3.5 text-zinc-500" strokeWidth={1.5} />
              <span className="text-xs text-zinc-400">{location}</span>
            </div>
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.03] border border-white/[0.06]">
              <DollarSign className="h-3.5 w-3.5 text-zinc-500" strokeWidth={1.5} />
              <span className="text-xs text-zinc-400">
                ${(salaryMin / 1000).toFixed(0)}k–${(salaryMax / 1000).toFixed(0)}k
              </span>
            </div>
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.03] border border-white/[0.06]">
              <Briefcase className="h-3.5 w-3.5 text-zinc-500" strokeWidth={1.5} />
              <span className="text-xs text-zinc-400">{remotePolicy}</span>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {skills.slice(0, 4).map((skill, index) => (
              <Badge
                key={index}
                className="px-2.5 py-0.5 text-xs bg-white/[0.04] border-white/[0.06] text-zinc-400 hover:text-emerald-300 hover:border-emerald-500/30 transition-all duration-200"
              >
                {skill}
              </Badge>
            ))}
            {skills.length > 4 && (
              <Badge className="px-2.5 py-0.5 text-xs bg-white/[0.04] border-white/[0.06] text-zinc-500">
                +{skills.length - 4} more
              </Badge>
            )}
          </div>

          <div className="flex items-center justify-between pt-2">
            <span className="text-xs text-zinc-500">Posted 2d ago</span>
            <Button
              variant="ghost"
              size="sm"
              className="text-emerald-400 hover:text-emerald-300 hover:bg-emerald-500/10 group-hover:translate-x-1 transition-all duration-200"
            >
              View Details
              <ArrowRight className="ml-1.5 h-3.5 w-3.5" strokeWidth={2} />
            </Button>
          </div>
        </div>
      </div>
    </Link>
  );
}
