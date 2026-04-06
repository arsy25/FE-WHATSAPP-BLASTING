import { useRef, useState, DragEvent, memo } from 'react';
import { ImagePlus, Image, X } from 'lucide-react';
import { useLanguage } from '@/hooks/use-language';

interface ImageUploadProps {
  onFileSelect: (file: File) => void;
  onRemove: () => void;
  disabled: boolean;
  uploadedFile: string | null;
}

const ImageUpload = memo(({ onFileSelect, onRemove, disabled, uploadedFile }: ImageUploadProps) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragOver, setDragOver] = useState(false);
  const { t } = useLanguage();

  const handleFile = (file: File) => {
    const allowed = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];
    if (file && allowed.includes(file.type)) {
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
      className={`glass-card rounded-2xl p-4 transition-all duration-300 ${
        dragOver ? 'ring-2 ring-primary scale-[1.02]' : ''
      } ${disabled ? 'opacity-50 pointer-events-none' : 'cursor-pointer hover:shadow-lg hover:scale-[1.01]'}`}
      onDragOver={(e) => { e.preventDefault(); if (!disabled) setDragOver(true); }}
      onDragLeave={() => setDragOver(false)}
      onDrop={handleDrop}
      onClick={() => !disabled && !uploadedFile && inputRef.current?.click()}
    >
      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/gif,image/webp"
        className="hidden"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) handleFile(file);
          e.target.value = '';
        }}
      />
      {uploadedFile ? (
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center">
            <Image className="w-4 h-4 text-primary" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold truncate text-foreground">{uploadedFile}</p>
            <p className="text-xs text-muted-foreground">{t('imageOptional')}</p>
          </div>
          <button
            onClick={(e) => { e.stopPropagation(); onRemove(); }}
            className="w-8 h-8 rounded-xl flex items-center justify-center hover:bg-destructive/10 transition-colors"
            disabled={disabled}
          >
            <X className="w-4 h-4 text-destructive" />
          </button>
        </div>
      ) : (
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center">
            <ImagePlus className="w-4 h-4 text-primary" />
          </div>
          <div>
            <p className="font-semibold text-sm text-foreground">{t('uploadImage')}</p>
            <p className="text-xs text-muted-foreground">{t('imageHint')}</p>
          </div>
        </div>
      )}
    </div>
  );
});

ImageUpload.displayName = 'ImageUpload';

export default ImageUpload;
