import { Button } from '@/components/ui/button';
import { FileText, Upload, Loader2 } from 'lucide-react';

interface ProfileResumeSectionProps {
  resumeUrl: string;
  uploading: boolean;
  onUpload: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export function ProfileResumeSection({
  resumeUrl,
  uploading,
  onUpload
}: ProfileResumeSectionProps) {
  return (
    <div className="p-6 rounded-lg bg-white/[0.03] border border-white/[0.06]">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-emerald-500/20 to-cyan-500/20 border border-emerald-500/30 flex items-center justify-center">
            <FileText className="h-5 w-5 text-emerald-400" />
          </div>
          <div>
            <p className="text-sm font-medium text-white">
              {resumeUrl ? 'Resume uploaded' : 'Upload your resume'}
            </p>
            <p className="text-xs text-zinc-500">
              {resumeUrl ? 'Click to replace' : 'PDF, DOC, or DOCX up to 5MB'}
            </p>
          </div>
        </div>
        <label htmlFor="resume-upload">
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={uploading}
            className="bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-400 hover:to-cyan-400 text-white border-0"
            onClick={() => document.getElementById('resume-upload')?.click()}
          >
            {uploading ? (
              <Loader2 className="h-4 w-4 animate-spin mr-2" />
            ) : (
              <Upload className="h-4 w-4 mr-2" />
            )}
            {uploading ? 'Uploading...' : resumeUrl ? 'Replace' : 'Upload'}
          </Button>
        </label>
        <input
          id="resume-upload"
          type="file"
          accept=".pdf,.doc,.docx"
          onChange={onUpload}
          className="hidden"
        />
      </div>
    </div>
  );
}
