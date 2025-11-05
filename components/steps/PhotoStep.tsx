
import React, { useState, useCallback } from 'react';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';

interface PhotoStepProps {
  onSubmit: (imageFile: File) => void;
  onBack: () => void;
  error: string | null;
}

export const PhotoStep: React.FC<PhotoStepProps> = ({ onSubmit, onBack, error }) => {
  const [image, setImage] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [dragActive, setDragActive] = useState(false);

  const handleFileChange = (file: File | null) => {
    if (file && file.type.startsWith('image/')) {
      setImage(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    } else {
      setImage(null);
      setPreview(null);
    }
  };

  const onDrop = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileChange(e.dataTransfer.files[0]);
    }
  }, []);

  const onDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(true);
  };
    
  const onDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
  };

  const onFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleFileChange(e.target.files[0]);
    }
  };

  const handleSubmit = () => {
    if (image) {
      onSubmit(image);
    }
  };

  return (
    <Card className="max-w-xl mx-auto">
      <h2 className="text-2xl font-bold text-stone-800 mb-2">Upload Your Photo</h2>
      <p className="text-stone-600 mb-6">For the best results, please use a clear, forward-facing photo in natural lighting, without makeup.</p>
      
      {error && <p className="text-red-500 bg-red-100 p-3 rounded-md mb-4">{error}</p>}
      
      <div 
        className={`border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors ${dragActive ? 'border-rose-500 bg-rose-50' : 'border-stone-300 bg-stone-50 hover:border-rose-400'}`}
        onDrop={onDrop}
        onDragOver={onDragOver}
        onDragLeave={onDragLeave}
        onClick={() => document.getElementById('file-upload')?.click()}
      >
        <input id="file-upload" type="file" accept="image/*" className="hidden" onChange={onFileInputChange} />
        {preview ? (
          <img src={preview} alt="Preview" className="mx-auto max-h-60 rounded-md shadow-sm" />
        ) : (
          <div>
             <svg className="mx-auto h-12 w-12 text-stone-400" stroke="currentColor" fill="none" viewBox="0 0 48 48" aria-hidden="true">
                <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <p className="mt-2 text-stone-600">
              <span className="font-semibold text-rose-500">Click to upload</span> or drag and drop
            </p>
            <p className="text-xs text-stone-500">PNG, JPG, WEBP up to 10MB</p>
          </div>
        )}
      </div>

      <div className="flex justify-between pt-8">
        <Button onClick={onBack} variant="secondary">Back</Button>
        <Button onClick={handleSubmit} disabled={!image}>Analyze My Colors</Button>
      </div>
    </Card>
  );
};
