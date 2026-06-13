import React, { useState, useRef } from 'react';
import { useApp } from '../context/AppContext';
import { compressImage } from '../utils/imageCompressor';
import { PosterCategory } from '../types';
import { UploadCloud, Image, FileText, CheckCircle2, AlertCircle, LogIn, Trash2 } from 'lucide-react';

interface UploadFormProps {
  onSuccess: () => void;
}

export const UploadForm: React.FC<UploadFormProps> = ({ onSuccess }) => {
  const { user, signIn, createPoster } = useApp();
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<PosterCategory>('Typography');
  const [description, setDescription] = useState('');
  const [imageBlob, setImageBlob] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Drag and drop event handling
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const processFile = async (file: File) => {
    setErrorMsg(null);
    try {
      const optimizedUrl = await compressImage(file);
      setImageBlob(optimizedUrl);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Failed to compress image file.');
    }
  };

  const handleDrop = async (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const file = e.dataTransfer.files[0];
      await processFile(file);
    }
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const file = e.target.files[0];
      await processFile(file);
    }
  };

  const clearImage = () => {
    setImageBlob(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      setErrorMsg('Title is required.');
      return;
    }
    if (!imageBlob) {
      setErrorMsg('Poster artwork upload is required.');
      return;
    }

    try {
      setSubmitting(true);
      setErrorMsg(null);
      await createPoster({
        title: title.trim(),
        category,
        description: description.trim(),
        imageUrl: imageBlob,
      });
      // Clear values on success
      setTitle('');
      setCategory('Typography');
      setDescription('');
      setImageBlob(null);
      onSuccess(); // tab switch triggers
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unknown database save error.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-4xl px-6 md:px-12 py-12" id="upload-form-view">
      
      <div className="mb-8 border-b border-neutral-200 pb-4">
        <h2 className="font-display font-bold text-2xl tracking-tight text-black uppercase">ARCHIVE NEW GRAPHIC POSITIONS</h2>
        <p className="font-mono text-[10px] uppercase text-neutral-400 mt-1">
          DIRECTORY RECORD INGESTION PROCESSOR
        </p>
      </div>

      {!user && (
        <div className="mb-8 p-4 border border-amber-500 bg-amber-50 text-amber-950 font-mono text-[11px] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4" id="guest-upload-banner">
          <div className="flex items-start gap-2.5">
            <AlertCircle className="shrink-0 text-amber-600 mt-0.5" size={16} />
            <div>
              <p className="font-bold uppercase tracking-wider text-amber-900">GUEST SEEDING STATE DETECTED</p>
              <p className="text-amber-800 leading-relaxed mt-1">
                You are currently uploading as a guest. Anonymous uploads are fully permitted, but any general visitor will be able to revise or delete this record. Sign in to claim definitive ownership.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={signIn}
            className="shrink-0 font-bold uppercase tracking-widest px-4 py-2 border border-black bg-black text-white hover:bg-white hover:text-black transition-all-custom text-[9px]"
          >
            [ SIGN IN WITH GOOGLE ]
          </button>
        </div>
      )}

      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-2 gap-10" id="upload-actual-form">
        
        {/* Left column: Drag & Drop Ingestion */}
        <div className="space-y-4">
          <label className="font-mono text-[10px] tracking-widest uppercase text-neutral-400 font-bold block">
            POSTER ARTWORK DOCUMENT (COMPULSORY)
          </label>

          <input 
            type="file" 
            ref={fileInputRef}
            onChange={handleFileChange}
            accept="image/*"
            className="hidden"
            id="poster-file-input"
          />

          {!imageBlob ? (
            <div
              id="drop-zone"
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
              className={`aspect-[2/3] border-2 border-dashed flex flex-col items-center justify-center p-8 text-center cursor-pointer transition-all-custom select-none ${
                isDragging 
                  ? 'border-black bg-neutral-100 scale-[0.99]' 
                  : 'border-neutral-300 hover:border-black hover:bg-neutral-50/50'
              }`}
            >
              <UploadCloud className="text-neutral-400 mb-4 stroke-1" size={40} />
              <p className="font-display font-semibold text-sm text-black uppercase mb-1">
                DRAG &amp; DROP POSTER IMAGE HERE
              </p>
              <p className="font-sans text-xs text-neutral-400 mb-6 max-w-[200px]">
                Or click to explorer local files. Accepts PNG, JPEG, WEBP.
              </p>
              <span className="font-mono text-[9px] text-neutral-400 uppercase tracking-widest px-3 py-1.5 border border-dashed border-neutral-200 bg-white">
                AUTO-OPTIMIZE ENVELOPE
              </span>
            </div>
          ) : (
            <div className="relative aspect-[2/3] border border-black bg-neutral-50 p-4 group" id="upload-image-preview">
              <img 
                src={imageBlob} 
                alt="Optimized upload preview" 
                className="w-full h-full object-contain grayscale"
              />
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-all-custom">
                <button
                  type="button"
                  onClick={clearImage}
                  className="flex items-center gap-1.5 px-3 py-1.5 bg-red-600 text-white font-mono text-[10px] font-bold tracking-widest border border-red-500 hover:bg-red-700 transition"
                >
                  <Trash2 size={12} />
                  <span>REPLACE FILE</span>
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Right column: Form Fields */}
        <div className="space-y-6 flex flex-col justify-between">
          <div className="space-y-6">
            
            {/* Title field */}
            <div>
              <label htmlFor="title-inp" className="block text-[10px] uppercase font-bold mb-2 tracking-widest text-black">
                Title
              </label>
              <input
                id="title-inp"
                type="text"
                placeholder="Untitled Poster"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                maxLength={100}
                required
                className="w-full bg-transparent border-b border-neutral-300 py-2 text-sm focus:outline-none focus:border-black transition-colors duration-250 placeholder-neutral-300"
              />
            </div>

            {/* Category Field */}
            <div className="space-y-2">
              <label className="block text-[10px] uppercase font-bold mb-2 tracking-widest text-black">
                Category
              </label>
              <div className="grid grid-cols-3 gap-2" id="category-picker">
                {(['Form', 'Typography', 'Image'] as PosterCategory[]).map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategory(cat)}
                    className={`py-2 px-3 font-mono text-[10px] uppercase tracking-wider border transition-all-custom cursor-pointer ${
                      category === cat
                        ? 'bg-black border-black text-white font-bold'
                        : 'border-neutral-200 text-neutral-400 hover:border-black hover:text-black'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Description Area */}
            <div>
              <label htmlFor="desc-inp" className="block text-[10px] uppercase font-bold mb-2 tracking-widest text-black">
                Description
              </label>
              <textarea
                id="desc-inp"
                rows={4}
                placeholder="Brief description of the visual intent..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                maxLength={1000}
                className="w-full bg-transparent border-b border-neutral-300 py-2 text-sm focus:outline-none focus:border-black resize-none placeholder-neutral-300"
              />
            </div>

            {/* Error notifications */}
            {errorMsg && (
              <div className="border border-red-500 bg-red-50 p-4 text-red-700 flex items-start gap-2 text-xs" id="upload-error-frame">
                <AlertCircle size={16} className="shrink-0 mt-0.5" />
                <span>{errorMsg}</span>
              </div>
            )}

          </div>

          {/* Submits buttons */}
          <div className="space-y-4">
            <button
              id="upload-submit-btn"
              type="submit"
              disabled={submitting}
              className="w-full bg-black text-white py-4 text-xs font-bold uppercase tracking-[0.2em] hover:bg-zinc-850 cursor-pointer disabled:bg-neutral-200 disabled:text-neutral-400 flex items-center justify-center gap-2"
            >
              {submitting ? (
                <>
                  <div className="w-3.5 h-3.5 border-2 border-dashed border-current rounded-full animate-spin" />
                  <span>COMMITTING...</span>
                </>
              ) : (
                <span>COMMIT TO ARCHIVE</span>
              )}
            </button>
            <p className="text-[9px] text-gray-400 leading-relaxed uppercase tracking-tighter">
              All uploads are permanent. Metadata is stored in a secure cloud database. Original assets are processed for optimal resolution archival.
            </p>
          </div>

        </div>

      </form>

    </div>
  );
};
