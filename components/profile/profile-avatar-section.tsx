'use client';

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Upload, Loader2 } from 'lucide-react';

interface ProfileAvatarSectionProps {
  avatarUrl: string;
  fullName: string;
  uploading: boolean;
  onUpload: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export function ProfileAvatarSection({
  avatarUrl,
  fullName,
  uploading,
  onUpload
}: ProfileAvatarSectionProps) {
  return (
    <div className="flex flex-col items-center gap-3">
      <div className="relative">
        <Avatar className="h-24 w-24 border-2 border-emerald-500/30">
          <AvatarImage src={avatarUrl} />
          <AvatarFallback className="bg-gradient-to-br from-emerald-500/20 to-cyan-500/20 text-white text-2xl">
            {fullName ? fullName.charAt(0).toUpperCase() : 'U'}
          </AvatarFallback>
        </Avatar>
        {uploading && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/50 rounded-full">
            <Loader2 className="h-6 w-6 animate-spin text-white" />
          </div>
        )}
      </div>
      <label htmlFor="avatar-upload">
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="bg-white/[0.03] border-white/[0.06] text-zinc-300 hover:bg-white/[0.06] cursor-pointer"
          onClick={() => document.getElementById('avatar-upload')?.click()}
        >
          <Upload className="h-3 w-3 mr-2" />
          Upload Photo
        </Button>
      </label>
      <input
        id="avatar-upload"
        type="file"
        accept="image/*"
        onChange={onUpload}
        className="hidden"
      />
    </div>
  );
}
