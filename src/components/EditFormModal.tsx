import React, { useState, useRef } from 'react';
import { Poster, PosterCategory } from '../types';
import { useApp } from '../context/AppContext';
import { compressImage } from '../utils/imageCompressor';
import { X, CheckCircle, AlertCircle, RefreshCw, Eye } from 'lucide-react';

interface EditFormModalProps {
  poster: Poster;
  onClose: () => void;
}

export const EditFormModal: React.FC<EditFormModalProps> = ({ poster, onClose }) => {
  const { editPoster } = useApp();
  const [title, setTitle] = useState(poster.title);
  const [category, setCategory] = useState<PosterCategory>(poster.category);
  const [description, setDescription] = useState(poster.description);
  const [imageUrl, setImageUrl] = useState(poster.imageUrl);
  const [replacing, setReplacing] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setErrorMsg(null);
      setReplacing(true);
      try {
        const file = e.target.files[0];
        const compressed = await compressImage(file);
        setImageUrl(compressed);
      } catch (err) {
        setErrorMsg(err instanceof Error ? err.message : 'Failed to compress replacement image.');
      } finally {
        setReplacing(false);
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      setErrorMsg('Title cannot be empty.');
      return;
    }

    try {
      setSubmitting(true);
      setErrorMsg(null);
      await editPoster(poster.id, {
        title: title.trim(),
        category,
        description: description.trim(),
        imageUrl,
      });
      onClose();
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Underlying database update failed.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 overflow-y-auto"
      id={`edit-modal-backdrop-${poster.id}`}
    >
      <div 
        className="w-full max-w-4xl bg-white border border-black grid grid-cols-1 md:grid-cols-2 relative"
        id={`edit-modal-body-${poster.id}`}
      >
        {/* Absolute Top Right Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-1 bg-white border border-black hover:bg-black hover:text-white transition-all-custom"
          title="Close Modals"
        >
          <X size={18} />
        </button>

        {/* Left Column: Image Replacement Frame */}
        <div className="border-r border-black p-6 md:p-10 flex flex-col justify-between gap-6 bg-neutral-50/50">
          <div>
            <span className="font-mono text-[10px] tracking-widest uppercase text-neutral-400 font-bold block mb-4">
              POSTER ARTWORK REPLACEMENT
            </span>

            <div className="relative aspect-[2/3] max-w-xs mx-auto border border-black bg-white p-3 shadow-sm">
              <img 
                src={imageUrl} 
                alt="Active poster uploader version" 
                className={`w-full h-full object-contain grayscale ${replacing ? 'opacity-30' : ''}`}
                referrerPolicy="no-referrer"
              />
              {replacing && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <RefreshCw className="animate-spin text-black" size={32} />
                </div>
              )}
            </div>
          </div>

          <div className="space-y-2 text-center md:text-left">
            <input 
              type="file" 
              ref={fileInputRef}
              onChange={handleFileChange}
              accept="image/*"
              className="hidden"
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              disabled={replacing || submitting}
              className="w-full py-2.5 border border-black bg-white text-black font-mono text-[10px] font-bold tracking-widest uppercase hover:bg-black hover:text-white transition-all-custom"
            >
              [REPLACE POSTER GRAPHIC FILE]
            </button>
            <span className="font-mono text-[9px] text-neutral-400 block pt-1">
              SYSTEM AUTO-SCALES REPLACEMENT TO HIGH DENSITY CODES
            </span>
          </div>
        </div>

        {/* Right Column: Ingest fields */}
        <form onSubmit={handleSubmit} className="p-6 md:p-10 flex flex-col justify-between gap-8 h-full">
          <div className="space-y-6">
            <div>
              <span className="font-mono text-[9px] tracking-widest uppercase text-neutral-400 font-bold block">AMEND DATA FIELDS</span>
              <h3 className="font-sans font-bold text-lg text-black uppercase mt-1">REVISE CATALOG RECORD</h3>
            </div>

            {/* Title field */}
            <div>
              <label htmlFor="edit-title-inp" className="block text-[10px] uppercase font-bold mb-2 tracking-widest text-black">
                Title
              </label>
              <input
                id="edit-title-inp"
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                maxLength={100}
                required
                className="w-full bg-transparent border-b border-neutral-300 py-2 text-sm focus:outline-none focus:border-black transition-colors duration-250 text-black"
              />
            </div>

            {/* Category selection */}
            <div className="space-y-2">
              <label className="block text-[10px] uppercase font-bold mb-2 tracking-widest text-black">
                Category
              </label>
              <div className="grid grid-cols-3 gap-2">
                {(['Form', 'Typography', 'Image'] as PosterCategory[]).map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategory(cat)}
                    className={`py-1.5 font-mono text-[10px] uppercase tracking-wider border transition-all-custom cursor-pointer ${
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
              <label htmlFor="edit-desc-inp" className="block text-[10px] uppercase font-bold mb-2 tracking-widest text-black">
                Description
              </label>
              <textarea
                id="edit-desc-inp"
                rows={4}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                maxLength={1000}
                className="w-full bg-transparent border-b border-neutral-300 py-2 text-sm focus:outline-none focus:border-black resize-none text-neutral-800"
              />
            </div>

            {/* Error messaging */}
            {errorMsg && (
              <div className="border border-red-500 bg-red-50 p-3 text-red-700 flex items-start gap-1.5 text-xs">
                <AlertCircle size={14} className="shrink-0 mt-0.5" />
                <span>{errorMsg}</span>
              </div>
            )}
          </div>

          {/* Action buttons */}
          <div className="grid grid-cols-2 gap-3 pt-4 border-t border-neutral-100">
            <button
              type="button"
              onClick={onClose}
              disabled={submitting}
              className="py-3 border border-neutral-300 bg-white text-neutral-500 font-mono text-[10px] font-bold tracking-widest uppercase hover:border-black hover:text-black transition-all-custom"
            >
              CANCEL
            </button>
            <button
              type="submit"
              disabled={submitting || replacing}
              className="py-3 border border-black bg-black text-white font-mono text-[10px] font-bold tracking-widest uppercase hover:bg-white hover:text-black transition-all-custom disabled:bg-neutral-200 disabled:border-neutral-200 disabled:text-neutral-400 flex items-center justify-center gap-1.5"
            >
              {submitting ? (
                <>
                  <div className="w-3 h-3 border-2 border-dashed border-current rounded-full animate-spin" />
                  <span>SAVING...</span>
                </>
              ) : (
                <>
                  <CheckCircle size={12} />
                  <span>SAVE CHANGES</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
