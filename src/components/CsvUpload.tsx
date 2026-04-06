import { useRef, useState, DragEvent, memo } from 'react';
import { Upload, FileText } from 'lucide-react';
import { useLanguage } from '@/hooks/use-language';

interface CsvUploadProps {
  onFileSelect: (file: File) => void;
  disabled: boolean;
  uploadedFile: string | null;
}

const CsvUpload = memo(({ onFileSelect, disabled, uploadedFile }: CsvUploadProps) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragOver, setDragOver] = useState(false);
  const { t } = useLanguage();

  const handleFile = (file: File) => {
    if (file && (file.type === 'text/csv' || file.name.endsWith('.csv'))) {
      onFileSelect(file);
    }
  };

  const handleDrop = (e: DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    if (disabled) return;
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  };

  return (
    <div
      className={`glass-card-strong rounded-2xl p-6 transition-all duration-300 ${
        dragOver ? 'ring-2 ring-primary scale-[1.02]' : ''
      } ${disabled ? 'opacity-50 pointer-events-none' : 'cursor-pointer hover:shadow-lg hover:scale-[1.01]'}`}
      onDragOver={(e) => { e.preventDefault(); if (!disabled) setDragOver(true); }}
      onDragLeave={() => setDragOver(false)}
      onDrop={handleDrop}
      onClick={() => !disabled && inputRef.current?.click()}
    >
      <input
        ref={inputRef}
        type="file"
        accept=".csv"
        className="hidden"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) handleFile(file);
          e.target.value = '';
        }}
      />
      {uploadedFile ? (
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
            <FileText className="w-5 h-5 text-primary" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold truncate text-foreground">{uploadedFile}</p>
            <p className="text-xs text-muted-foreground">{t('changeFile')}</p>
          </div>
        </div>
      ) : (
        <div className="flex flex-col items-center gap-3 py-4">
          <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center">
            <Upload className="w-7 h-7 text-primary" />
          </div>
          <div className="text-center">
            <p className="font-semibold text-sm text-foreground">{t('upload')}</p>
            <p className="text-xs text-muted-foreground mt-1">{t('uploadHint')}</p>
          </div>
        </div>
      )}
    </div>
  );
});

CsvUpload.displayName = 'CsvUpload';

export default CsvUpload;
