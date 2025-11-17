import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Phone, MapPin, Briefcase, Award } from 'lucide-react';

interface ProfileBasicInfoProps {
  formData: {
    full_name: string;
    email: string;
    phone: string;
    location: string;
    current_title: string;
    years_of_experience: string;
    bio: string;
    skills: string;
  };
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
}

export function ProfileBasicInfo({ formData, onChange }: ProfileBasicInfoProps) {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div className="col-span-2">
          <Label htmlFor="full_name" className="text-zinc-300 mb-2 block">
            Full Name *
          </Label>
          <Input
            id="full_name"
            name="full_name"
            value={formData.full_name}
            onChange={onChange}
            placeholder="John Doe"
            required
            className="bg-white/[0.03] border-white/[0.06] text-white placeholder:text-zinc-500"
          />
        </div>

        <div>
          <Label htmlFor="email" className="text-zinc-300 mb-2 block">
            Email *
          </Label>
          <Input
            id="email"
            name="email"
            type="email"
            value={formData.email}
            onChange={onChange}
            placeholder="john@example.com"
            required
            className="bg-white/[0.03] border-white/[0.06] text-white placeholder:text-zinc-500"
          />
        </div>

        <div>
          <Label htmlFor="phone" className="text-zinc-300 mb-2 block flex items-center gap-2">
            <Phone className="h-3.5 w-3.5" />
            Phone
          </Label>
          <Input
            id="phone"
            name="phone"
            type="tel"
            value={formData.phone}
            onChange={onChange}
            placeholder="+1 (555) 123-4567"
            className="bg-white/[0.03] border-white/[0.06] text-white placeholder:text-zinc-500"
          />
        </div>

        <div>
          <Label htmlFor="location" className="text-zinc-300 mb-2 block flex items-center gap-2">
            <MapPin className="h-3.5 w-3.5" />
            Location
          </Label>
          <Input
            id="location"
            name="location"
            value={formData.location}
            onChange={onChange}
            placeholder="San Francisco, CA"
            className="bg-white/[0.03] border-white/[0.06] text-white placeholder:text-zinc-500"
          />
        </div>

        <div>
          <Label htmlFor="current_title" className="text-zinc-300 mb-2 block flex items-center gap-2">
            <Briefcase className="h-3.5 w-3.5" />
            Current Title
          </Label>
          <Input
            id="current_title"
            name="current_title"
            value={formData.current_title}
            onChange={onChange}
            placeholder="Senior Software Engineer"
            className="bg-white/[0.03] border-white/[0.06] text-white placeholder:text-zinc-500"
          />
        </div>

        <div>
          <Label htmlFor="years_of_experience" className="text-zinc-300 mb-2 block flex items-center gap-2">
            <Award className="h-3.5 w-3.5" />
            Years of Experience
          </Label>
          <Input
            id="years_of_experience"
            name="years_of_experience"
            type="number"
            min="0"
            value={formData.years_of_experience}
            onChange={onChange}
            placeholder="5"
            className="bg-white/[0.03] border-white/[0.06] text-white placeholder:text-zinc-500"
          />
        </div>

        <div className="col-span-2">
          <Label htmlFor="bio" className="text-zinc-300 mb-2 block">
            Professional Bio
          </Label>
          <Textarea
            id="bio"
            name="bio"
            value={formData.bio}
            onChange={onChange}
            placeholder="Tell us about yourself, your experience, and what you're looking for..."
            rows={4}
            className="bg-white/[0.03] border-white/[0.06] text-white placeholder:text-zinc-500 resize-none"
          />
        </div>

        <div className="col-span-2">
          <Label htmlFor="skills" className="text-zinc-300 mb-2 block">
            Skills (comma-separated)
          </Label>
          <Input
            id="skills"
            name="skills"
            value={formData.skills}
            onChange={onChange}
            placeholder="React, TypeScript, Node.js, Python"
            className="bg-white/[0.03] border-white/[0.06] text-white placeholder:text-zinc-500"
          />
        </div>
      </div>
    </div>
  );
}
