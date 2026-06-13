import React from 'react';
import { Poster } from '../types';
import { useApp } from '../context/AppContext';
import { X, Calendar, User, Eye, Edit3, Trash2, ArrowLeft } from 'lucide-react';

interface PosterDetailProps {
  poster: Poster;
  onClose: () => void;
  onEdit: (poster: Poster) => void;
  onDelete: (id: string) => void;
}

export const PosterDetail: React.FC<PosterDetailProps> = ({
  poster,
  onClose,
  onEdit,
  onDelete,
}) => {
  const { user } = useApp();
  const isOwner = poster.ownerId === 'anonymous' || (user && user.uid === poster.ownerId);

  const formattedCreated = poster.createdAt?.seconds
    ? new Date(poster.createdAt.seconds * 1000).toLocaleString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      })
    : 'June 12, 2026';

  const formattedUpdated = poster.updatedAt?.seconds
    ? new Date(poster.updatedAt.seconds * 1000).toLocaleString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      })
    : 'June 12, 2026';

  return (
    <div 
      className="fixed inset-0 z-50 overflow-y-auto bg-white"
      id={`poster-detail-overlay-${poster.id}`}
    >
      {/* Sticky top back rail */}
      <nav className="sticky top-0 bg-white border-b border-black z-10 px-6 py-4 flex items-center justify-between">
        <button
          onClick={onClose}
          className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-black hover:opacity-70 transition-opacity"
        >
          <ArrowLeft size={16} />
          <span>RETURN TO ARCHIVE</span>
        </button>
        <button
          onClick={onClose}
          className="p-1 border border-black hover:bg-black hover:text-white transition-all-custom"
          title="Close details"
        >
          <X size={20} />
        </button>
      </nav>

      <div className="mx-auto max-w-7xl px-6 md:px-12 py-12 md:py-20" id="detail-main-layout">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-20 items-start">
          
          {/* Left Column: Huge High Contrast Poster Area */}
          <div className="border border-black bg-neutral-100 p-4 md:p-8 flex items-center justify-center aspect-[2/3] max-w-lg mx-auto w-full group">
            <div className="relative w-full h-full shadow-md overflow-hidden bg-white">
              <img 
                src={poster.imageUrl} 
                alt={poster.title} 
                className="w-full h-full object-contain grayscale"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>

          {/* Right Column: Typographic Swiss details layout */}
          <div className="space-y-10 font-display">
            
            {/* Header Block */}
            <div className="space-y-4 border-b border-black pb-8">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-xs uppercase px-2.5 py-1 bg-black text-white tracking-widest border border-black">
                  CATEGORY: {poster.category}
                </span>
                <span className="font-mono text-xs text-neutral-400">
                  ID: {poster.id.toUpperCase()}
                </span>
              </div>
              <h2 className="text-4xl sm:text-5xl md:text-5xl font-bold tracking-tighter text-black uppercase leading-tight">
                {poster.title}
              </h2>
            </div>

            {/* Content / Metadata grid */}
            <div className="space-y-6">
              <div className="space-y-2">
                <span className="font-mono text-[10px] tracking-widest uppercase text-neutral-400 font-bold block">DESCRIPTION / ANNOTATION</span>
                <p className="font-sans text-base text-neutral-800 leading-relaxed max-w-xl">
                  {poster.description}
                </p>
              </div>

              {/* Technical Specifications table */}
              <div className="border-t border-black pt-6">
                <span className="font-mono text-[10px] tracking-widest uppercase text-neutral-400 font-bold block mb-4">CATALOGUE DIRECTORY SPECIFICATION</span>
                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4 font-mono text-xs text-neutral-800">
                  <div className="border-b border-neutral-100 pb-2">
                    <dt className="text-neutral-400 uppercase font-medium">UPLOADER</dt>
                    <dd className="font-semibold text-black mt-1 truncate max-w-[250px]" title={poster.ownerEmail}>
                      {poster.ownerEmail}
                    </dd>
                  </div>
                  <div className="border-b border-neutral-100 pb-2">
                    <dt className="text-neutral-400 uppercase font-medium">INDEX DATE</dt>
                    <dd className="font-semibold text-black mt-1">{formattedCreated}</dd>
                  </div>
                  <div className="border-b border-neutral-100 pb-2">
                    <dt className="text-neutral-400 uppercase font-medium">FORMAT SYSTEM</dt>
                    <dd className="font-semibold text-black mt-1">BASE64 HIGH DENSITY (JPEG)</dd>
                  </div>
                  <div className="border-b border-neutral-100 pb-2">
                    <dt className="text-neutral-400 uppercase font-medium">LAST REVISED</dt>
                    <dd className="font-semibold text-black mt-1">{formattedUpdated}</dd>
                  </div>
                </dl>
              </div>
            </div>

            {/* Actions block */}
            <div className="pt-6 border-t border-black flex flex-wrap items-center gap-4">
              {isOwner ? (
                <>
                  <button
                    id="detail-edit-trigger"
                    onClick={() => onEdit(poster)}
                    className="flex items-center gap-2 px-6 py-3 border border-black hover:bg-black hover:text-white transition-all-custom font-mono text-xs uppercase font-bold tracking-widest bg-white text-black"
                  >
                    <Edit3 size={14} />
                    <span>MODIFY ENTRY</span>
                  </button>
                  <button
                    id="detail-delete-trigger"
                    onClick={() => {
                      if (confirm('Are you absolutely certain you want to remove this poster from the durable archive? This action is permanent and cannot be undone.')) {
                        onDelete(poster.id);
                        onClose();
                      }
                    }}
                    className="flex items-center gap-2 px-6 py-3 bg-red-600 hover:bg-red-700 transition-all-custom font-mono text-xs uppercase font-bold tracking-widest text-white"
                  >
                    <Trash2 size={14} />
                    <span>PURGE FROM ARCHIVE</span>
                  </button>
                </>
              ) : (
                <div className="py-3 px-4 bg-neutral-50 border border-neutral-200 uppercase font-mono text-[10px] text-neutral-500 tracking-wider">
                  READ-ONLY CATALOG RECORD. GUEST VIEW STATE ENABLED.
                </div>
              )}
            </div>

          </div>

        </div>
      </div>
    </div>
  );
};
