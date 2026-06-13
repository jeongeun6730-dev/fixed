import React from 'react';
import { useApp } from '../context/AppContext';
import { LogIn, LogOut, UploadCloud, Database } from 'lucide-react';

interface HeaderProps {
  currentTab: 'archive' | 'upload';
  setCurrentTab: (tab: 'archive' | 'upload') => void;
}

export const Header: React.FC<HeaderProps> = ({ currentTab, setCurrentTab }) => {
  const { user, signIn, logout, authLoading, posters } = useApp();

  return (
    <header className="border-b border-black px-6 md:px-10 py-6 md:py-8 flex flex-col md:flex-row justify-between items-start md:items-baseline bg-white gap-4" id="header-container">
      <div className="flex flex-col md:flex-row md:items-baseline gap-4 md:space-x-12">
        <h1 
          onClick={() => setCurrentTab('archive')}
          className="text-4xl font-bold tracking-tighter text-black cursor-pointer select-none hover:opacity-80 transition-opacity"
        >
          ARCHIV
        </h1>
        <nav className="flex space-x-8 text-xs font-semibold uppercase tracking-widest">
          <button
            id="nav-archive-btn"
            onClick={() => setCurrentTab('archive')}
            className={`pb-1 cursor-pointer transition-colors duration-200 ${
              currentTab === 'archive' 
                ? 'border-b-2 border-black text-black font-bold' 
                : 'text-neutral-400 hover:text-black'
            }`}
          >
            Archive
          </button>
          <button
            id="nav-upload-btn"
            onClick={() => setCurrentTab('upload')}
            className={`pb-1 cursor-pointer transition-colors duration-200 ${
              currentTab === 'upload' 
                ? 'border-b-2 border-black text-black font-bold' 
                : 'text-neutral-400 hover:text-black'
            }`}
          >
            Upload
          </button>
        </nav>
      </div>
      
      <div className="text-xs font-mono uppercase text-neutral-500 flex items-center gap-4 w-full md:w-auto justify-between md:justify-end border-t md:border-t-0 border-neutral-100 pt-3 md:pt-0" id="header-actions">
        <span>System / V.1.02 / 2026</span>
        
        <div className="flex items-center gap-4" id="header-auth-section">
          {authLoading ? (
            <span className="animate-pulse">Loading...</span>
          ) : user ? (
            <div className="flex items-center gap-3">
              <span className="text-black font-bold hidden sm:inline">{user.displayName?.toUpperCase() || 'CONTRIBUTOR'}</span>
              <button
                id="auth-logout-btn"
                onClick={logout}
                className="px-2 py-1 border border-black text-[9px] uppercase font-bold tracking-wide hover:bg-black hover:text-white transition-colors duration-200 cursor-pointer"
              >
                Sign Out
              </button>
            </div>
          ) : (
            <button
              id="auth-signin-btn"
              onClick={signIn}
              className="px-2.5 py-1 bg-black text-white text-[9px] uppercase tracking-wider font-bold hover:bg-zinc-800 transition-colors duration-200 cursor-pointer"
            >
              Sign In
            </button>
          )}
        </div>
      </div>
    </header>
  );
};
