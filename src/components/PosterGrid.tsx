import React, { useState } from 'react';
import { Poster, PosterCategory } from '../types';
import { PosterCard } from './PosterCard';
import { useApp } from '../context/AppContext';
import { SlidersHorizontal, ImageOff, Compass, ArrowUpRight } from 'lucide-react';

interface PosterGridProps {
  onViewPoster: (poster: Poster) => void;
  onEditPoster: (poster: Poster) => void;
  onDeletePoster: (id: string) => void;
}

export const PosterGrid: React.FC<PosterGridProps> = ({
  onViewPoster,
  onEditPoster,
  onDeletePoster,
}) => {
  const { posters, postersLoading, user, seedStarterTemplates } = useApp();
  const [activeCategory, setActiveCategory] = useState<PosterCategory | 'All'>('All');
  const [seeding, setSeeding] = useState(false);

  // Filter logic
  const filteredPosters = activeCategory === 'All'
    ? posters
    : posters.filter(p => p.category === activeCategory);

  const categories: (PosterCategory | 'All')[] = ['All', 'Form', 'Typography', 'Image'];

  const handleSeed = async () => {
    try {
      setSeeding(true);
      await seedStarterTemplates();
    } catch (err) {
      alert('Seeding failed: ' + (err instanceof Error ? err.message : String(err)));
    } finally {
      setSeeding(false);
    }
  };

  if (postersLoading) {
    return (
      <div className="mx-auto max-w-7xl px-6 md:px-12 py-12" id="grid-loading-container">
        {/* Loading header skeleton */}
        <div className="flex justify-between items-center mb-10 h-10 bg-neutral-100 animate-pulse rounded-none" />
        
        {/* Grid skeleton */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {[1, 2, 3, 4, 5, 6].map(i => (
            <div key={i} className="border border-black flex flex-col gap-4 animate-pulse">
              <div className="aspect-[2/3] bg-neutral-100" />
              <div className="p-5 space-y-3">
                <div className="h-6 bg-neutral-100 w-3/4" />
                <div className="h-4 bg-neutral-100 w-full" />
                <div className="h-4 bg-neutral-100 w-1/2" />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <section className="mx-auto max-w-7xl px-6 md:px-10 py-10 md:py-12" id="poster-grid-container">
      
      {/* Editorial filtering controls with Clean Minimalism layout */}
      <div 
        className="flex justify-between items-center border-b border-black pb-6 mb-8"
        id="grid-controls"
      >
        <h2 className="text-xs uppercase tracking-[0.2em] font-bold text-black font-sans">Recent Additions</h2>

        <div className="flex space-x-5 text-[10px] uppercase tracking-widest text-neutral-400 font-mono" id="filter-nav">
          {categories.map((cat) => (
            <button
              key={cat}
              id={`filter-cat-${cat}`}
              onClick={() => setActiveCategory(cat)}
              className={`transition-colors duration-200 cursor-pointer ${
                activeCategory === cat
                  ? 'text-black font-bold border-b border-black pb-1'
                  : 'hover:text-black'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {filteredPosters.length === 0 ? (
        <div 
          className="border border-black bg-neutral-50/20 p-12 md:p-16 text-center max-w-3xl mx-auto my-8"
          id="empty-grid-fallback"
        >
          <ImageOff className="mx-auto text-neutral-400 mb-4 stroke-1" size={36} />
          <h3 className="font-sans font-bold text-xs uppercase tracking-widest mb-2 text-black">NO ENTRIES LOGGED</h3>
          <p className="font-sans text-xs text-neutral-500 max-w-md mx-auto mb-6 leading-relaxed uppercase tracking-tight">
            There are currently no design posters logged under the [{activeCategory}] system index.
          </p>

          {user ? (
            <button
              id="seed-starter-btn"
              onClick={handleSeed}
              disabled={seeding}
              className="inline-flex items-center gap-2 border border-black px-4 py-2 bg-black text-white font-mono text-[10px] uppercase font-bold tracking-widest hover:bg-neutral-50 hover:text-black transition-colors duration-200 cursor-pointer"
            >
              <Compass size={12} className={seeding ? 'animate-spin' : ''} />
              <span>{seeding ? 'SEEDING INDEX...' : 'SEED SAMPLE POSTERS'}</span>
              <ArrowUpRight size={12} />
            </button>
          ) : (
            <div className="p-3 bg-white border border-black inline-block">
              <p className="font-mono text-[9px] text-black uppercase font-medium tracking-wider">
                SIGN IN TO SEED CLASSICS OR UPLOAD YOUR POSTERS
              </p>
            </div>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10" id="actual-posters-grid">
          {filteredPosters.map((poster) => (
            <PosterCard
              key={poster.id}
              poster={poster}
              onView={onViewPoster}
              onEdit={onEditPoster}
              onDelete={onDeletePoster}
            />
          ))}

          {/* Fill empty slots up to 6 to show modular layout grid as per Design specification */}
          {filteredPosters.length > 0 && Array.from({ length: Math.max(0, 6 - filteredPosters.length) }).map((_, index) => {
            const slotNum = filteredPosters.length + index + 1;
            return (
              <div 
                key={`slot-${slotNum}`}
                className="hidden sm:flex aspect-[3/4] border border-dashed border-neutral-300 flex-col items-center justify-center bg-neutral-50/20 text-neutral-300 font-mono text-[10px] tracking-widest uppercase select-none p-4"
              >
                <span>SLOT 0{slotNum}</span>
                <span className="text-[8px] text-neutral-400/40 mt-1">AVAILABLE BLOCK</span>
              </div>
            );
          })}
        </div>
      )}

    </section>
  );
};
