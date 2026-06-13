import React, { useState } from 'react';
import { Poster } from '../types';
import { useApp } from '../context/AppContext';
import { Edit3, Trash2, Eye } from 'lucide-react';

interface PosterCardProps {
  poster: Poster;
  onView: (poster: Poster) => void;
  onEdit: (poster: Poster) => void;
  onDelete: (id: string) => void;
}

export const PosterCard: React.FC<PosterCardProps> = ({ 
  poster, 
  onView, 
  onEdit, 
  onDelete 
}) => {
  const { user } = useApp();
  const [isHovered, setIsHovered] = useState(false);
  const isOwner = poster.ownerId === 'anonymous' || (user && user.uid === poster.ownerId);

  // Format creation date beautifully
  const formattedDate = poster.createdAt?.seconds 
    ? new Date(poster.createdAt.seconds * 1000).toLocaleDateString('en-US', { year: 'numeric', month: 'short' })
    : 'June 2026';

  return (
    <article 
      id={`poster-card-${poster.id}`}
      className="group flex flex-col justify-between border border-black bg-white transition-all-custom select-none"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Poster Image Area */}
      <div 
        id={`poster-img-container-${poster.id}`}
        onClick={() => onView(poster)}
        className="relative aspect-[3/4] w-full bg-neutral-100 p-4 flex items-center justify-center overflow-hidden cursor-pointer border-b border-black"
      >
        <div className="w-full h-full border-4 border-white bg-white shadow-xs p-1 flex items-center justify-center overflow-hidden">
          <img 
            src={poster.imageUrl} 
            alt={poster.title} 
            className="w-full h-full object-cover grayscale transition-transform duration-500 ease-out group-hover:scale-103"
            referrerPolicy="no-referrer"
            loading="lazy"
          />
        </div>

        {/* Hover overlay with modern editorial trigger */}
        <div 
          className={`absolute inset-0 bg-black/60 backdrop-blur-[1px] flex items-center justify-center transition-opacity duration-300 ${
            isHovered ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <div className="flex flex-col items-center gap-3">
            <span className="flex items-center gap-2 px-3 py-1.5 border border-white bg-white text-black text-[10px] font-bold tracking-widest uppercase transition-all-custom hover:bg-black hover:text-white">
              <Eye size={12} />
              <span>VIEW RECORD</span>
            </span>
          </div>
        </div>

        {/* Category Badge top-left */}
        <div className="absolute top-6 left-6 bg-black text-white font-mono text-[9px] uppercase px-2 py-0.5 tracking-widest border border-white">
          {poster.category}
        </div>
      </div>

      {/* Metadata Panel */}
      <div className="p-4 flex-1 flex flex-col justify-between gap-3" id={`poster-meta-${poster.id}`}>
        <div className="space-y-1">
          <div className="flex justify-between items-start gap-2">
            <h3 
              onClick={() => onView(poster)}
              className="text-xs font-bold uppercase tracking-tight hover:underline cursor-pointer text-black"
            >
              {poster.title}
            </h3>
            <span className="font-mono text-[9px] text-neutral-400">#{poster.id.slice(0, 4).toUpperCase()}</span>
          </div>
          <p className="font-sans text-[10px] uppercase text-gray-500 tracking-tighter line-clamp-2">
            {poster.description || 'No description provided.'}
          </p>
        </div>

        <div className="flex items-center justify-between border-t border-dashed border-neutral-200 pt-2.5 mt-1 text-[10px] uppercase tracking-tighter">
          <span className="font-mono text-[9px] text-neutral-400 tracking-tight uppercase">{formattedDate}</span>
          
          {/* Creator tag or operational management block */}
          {isOwner ? (
            <div className="flex space-x-1" id={`owner-actions-${poster.id}`}>
              <button
                id={`edit-btn-${poster.id}`}
                onClick={(e) => { e.stopPropagation(); onEdit(poster); }}
                className="px-2 py-0.5 bg-black text-white text-[9px] uppercase font-bold tracking-wider hover:bg-zinc-800 transition-colors cursor-pointer"
                title="Edit Poster Data"
              >
                EDIT
              </button>
              <button
                id={`delete-btn-${poster.id}`}
                onClick={(e) => { e.stopPropagation(); onDelete(poster.id); }}
                className="px-2 py-0.5 border border-black text-[9px] uppercase font-bold tracking-wider hover:bg-neutral-100 transition-colors text-black cursor-pointer"
                title="Delete Poster"
              >
                DEL
              </button>
            </div>
          ) : (
            <span className="font-mono text-[9px] text-neutral-400 truncate max-w-[125px]" title={poster.ownerEmail}>
              BY: {poster.ownerEmail.split('@')[0].toUpperCase()}
            </span>
          )}
        </div>
      </div>
    </article>
  );
};
