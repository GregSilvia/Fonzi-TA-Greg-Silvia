'use client';

import { Button } from '@/components/ui/button';
import { User, Briefcase } from 'lucide-react';
import Link from 'next/link';

export function SiteNavigation() {
  return (
    <nav className="border-b border-white/10 backdrop-blur-2xl bg-gradient-to-r from-zinc-900/90 via-slate-900/90 to-zinc-900/90 shadow-lg shadow-black/10">
      <div className="max-w-7xl mx-auto px-8 py-5">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-emerald-500 to-cyan-500 flex items-center justify-center">
              <Briefcase className="h-5 w-5 text-white" strokeWidth={2} />
            </div>
            <span className="text-xl font-semibold text-white">Fonzi Assignment</span>
          </Link>

          <div className="flex items-center gap-6">
            <Link href="/careers">
              <Button
                variant="ghost"
                className="text-zinc-400 hover:text-white hover:bg-white/5 transition-all duration-200"
              >
                Browse Jobs
              </Button>
            </Link>
            <Link href="/profile">
              <Button
                variant="ghost"
                size="icon"
                className="text-zinc-400 hover:text-white hover:bg-white/5 transition-all duration-200"
              >
                <User className="h-4 w-4" strokeWidth={1.5} />
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
