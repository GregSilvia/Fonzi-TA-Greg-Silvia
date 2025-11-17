import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Linkedin, Github, Globe } from 'lucide-react';

interface ProfileLinksSectionProps {
  formData: {
    linkedin_url: string;
    github_url: string;
    portfolio_url: string;
  };
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export function ProfileLinksSection({ formData, onChange }: ProfileLinksSectionProps) {
  return (
    <div className="space-y-4">
      <div>
        <Label htmlFor="linkedin_url" className="text-zinc-300 mb-2 block flex items-center gap-2">
          <Linkedin className="h-3.5 w-3.5" />
          LinkedIn Profile
        </Label>
        <Input
          id="linkedin_url"
          name="linkedin_url"
          type="url"
          value={formData.linkedin_url}
          onChange={onChange}
          placeholder="https://linkedin.com/in/johndoe"
          className="bg-white/[0.03] border-white/[0.06] text-white placeholder:text-zinc-500"
        />
      </div>

      <div>
        <Label htmlFor="github_url" className="text-zinc-300 mb-2 block flex items-center gap-2">
          <Github className="h-3.5 w-3.5" />
          GitHub Profile
        </Label>
        <Input
          id="github_url"
          name="github_url"
          type="url"
          value={formData.github_url}
          onChange={onChange}
          placeholder="https://github.com/johndoe"
          className="bg-white/[0.03] border-white/[0.06] text-white placeholder:text-zinc-500"
        />
      </div>

      <div>
        <Label htmlFor="portfolio_url" className="text-zinc-300 mb-2 block flex items-center gap-2">
          <Globe className="h-3.5 w-3.5" />
          Portfolio Website
        </Label>
        <Input
          id="portfolio_url"
          name="portfolio_url"
          type="url"
          value={formData.portfolio_url}
          onChange={onChange}
          placeholder="https://johndoe.com"
          className="bg-white/[0.03] border-white/[0.06] text-white placeholder:text-zinc-500"
        />
      </div>
    </div>
  );
}
