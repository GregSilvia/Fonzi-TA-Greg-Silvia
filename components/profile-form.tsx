'use client';

import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Loader2, Save } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { ProfileAvatarSection } from '@/components/profile/profile-avatar-section';
import { ProfileBasicInfo } from '@/components/profile/profile-basic-info';
import { ProfileResumeSection } from '@/components/profile/profile-resume-section';
import { ProfileLinksSection } from '@/components/profile/profile-links-section';

export function ProfileForm() {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [uploadingResume, setUploadingResume] = useState(false);
  const [uploadingAvatar, setUploadingAvatar] = useState(false);

  const [formData, setFormData] = useState({
    full_name: '',
    email: '',
    phone: '',
    location: '',
    current_title: '',
    years_of_experience: '',
    bio: '',
    linkedin_url: '',
    github_url: '',
    portfolio_url: '',
    skills: '',
    profile_picture_url: '',
    resume_url: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleResumeUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
      toast({
        title: "File too large",
        description: "Resume must be under 5MB",
        variant: "destructive"
      });
      return;
    }

    setUploadingResume(true);

    setTimeout(() => {
      setFormData(prev => ({ ...prev, resume_url: 'demo_resume.pdf' }));
      setUploadingResume(false);
      toast({
        title: "Resume uploaded",
        description: "Your resume has been uploaded successfully"
      });
    }, 1500);
  };

  const handleAvatarUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 2 * 1024 * 1024) {
      toast({
        title: "File too large",
        description: "Profile picture must be under 2MB",
        variant: "destructive"
      });
      return;
    }

    setUploadingAvatar(true);

    const reader = new FileReader();
    reader.onloadend = () => {
      setFormData(prev => ({ ...prev, profile_picture_url: reader.result as string }));
      setUploadingAvatar(false);
      toast({
        title: "Profile picture updated",
        description: "Your profile picture has been updated"
      });
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      toast({
        title: "Profile saved",
        description: "Your profile has been updated successfully"
      });
    }, 1000);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <Card className="relative border-0 overflow-hidden backdrop-blur-2xl shadow-2xl shadow-black/50">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900/95 via-zinc-900/95 to-slate-900/95"></div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-emerald-500/10 to-transparent rounded-full blur-3xl"></div>

        <CardContent className="relative p-8 space-y-8">
          <div>
            <h2 className="text-xl font-semibold text-white mb-6">Basic Information</h2>

            <div className="flex items-start gap-8 mb-6">
              <ProfileAvatarSection
                avatarUrl={formData.profile_picture_url}
                fullName={formData.full_name}
                uploading={uploadingAvatar}
                onUpload={handleAvatarUpload}
              />

              <div className="flex-1">
                <ProfileBasicInfo
                  formData={formData}
                  onChange={handleInputChange}
                />
              </div>
            </div>
          </div>

          <div className="border-t border-white/[0.06] pt-8">
            <h2 className="text-xl font-semibold text-white mb-6">Resume & Documents</h2>
            <ProfileResumeSection
              resumeUrl={formData.resume_url}
              uploading={uploadingResume}
              onUpload={handleResumeUpload}
            />
          </div>

          <div className="border-t border-white/[0.06] pt-8">
            <h2 className="text-xl font-semibold text-white mb-6">Links & Social</h2>
            <ProfileLinksSection
              formData={formData}
              onChange={handleInputChange}
            />
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-end gap-3">
        <Button
          type="button"
          variant="outline"
          className="bg-white/[0.03] border-white/[0.06] text-zinc-300 hover:bg-white/[0.06]"
        >
          Cancel
        </Button>
        <Button
          type="submit"
          disabled={loading}
          className="bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-400 hover:to-cyan-400 text-white shadow-lg shadow-emerald-500/25"
        >
          {loading ? (
            <>
              <Loader2 className="h-4 w-4 mr-2 animate-spin" />
              Saving...
            </>
          ) : (
            <>
              <Save className="h-4 w-4 mr-2" />
              Save Profile
            </>
          )}
        </Button>
      </div>
    </form>
  );
}
