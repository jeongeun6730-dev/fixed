import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Header } from './Header';
import { PosterGrid } from './PosterGrid';
import { PosterDetail } from './PosterDetail';
import { EditFormModal } from './EditFormModal';
import { UploadForm } from './UploadForm';
import { Poster } from '../types';
import { Info, HelpCircle, Terminal, CheckCircle, Database, X, ArrowRight, ExternalLink, Download, Settings } from 'lucide-react';
import { downloadProjectAsZip } from '../utils/zipExporter';

export const MainDashboard: React.FC = () => {
  const { posters, removePoster, user } = useApp();
  const [currentTab, setCurrentTab] = useState<'archive' | 'upload'>('archive');
  const [selectedPoster, setSelectedPoster] = useState<Poster | null>(null);
  const [editingPoster, setEditingPoster] = useState<Poster | null>(null);
  const [showGuide, setShowGuide] = useState(false);
  const [showDownloadGuide, setShowDownloadGuide] = useState(false);
  const [downloadProgress, setDownloadProgress] = useState<number | null>(null);

  const handleDirectDownload = async () => {
    try {
      setDownloadProgress(0);
      await downloadProjectAsZip((progress) => {
        setDownloadProgress(progress);
      });
      setTimeout(() => setDownloadProgress(null), 3000);
    } catch (err) {
      alert('다운로드 도중 오류가 발생했습니다: ' + (err instanceof Error ? err.message : String(err)));
      setDownloadProgress(null);
    }
  };

  // Sync state triggers
  const handleView = (poster: Poster) => {
    // If we have latest records, load latest data in modal
    const latest = posters.find(p => p.id === poster.id) || poster;
    setSelectedPoster(latest);
  };

  const handleEdit = (poster: Poster) => {
    setEditingPoster(poster);
  };

  const handleDelete = async (id: string) => {
    if (confirm('Are you sure you want to delete this poster permanently? This clears both metadata and the optimized image from Firestore.')) {
      try {
        await removePoster(id);
        if (selectedPoster?.id === id) {
          setSelectedPoster(null);
        }
      } catch (err) {
        alert('Could not delete poster: ' + (err instanceof Error ? err.message : String(err)));
      }
    }
  };

  const handleEditClose = () => {
    setEditingPoster(null);
    // Refresh active detail overlay state if user edited the current poster being viewed
    if (selectedPoster && editingPoster && selectedPoster.id === editingPoster.id) {
      // Small timeout to allow state to catch up
      setTimeout(() => {
        const updated = posters.find(p => p.id === selectedPoster.id);
        if (updated) setSelectedPoster(updated);
      }, 100);
    }
  };

  return (
    <div className="min-h-screen flex flex-col justify-between bg-white text-black swiss-grid" id="main-root">
      
      {/* Primary Navigation Header */}
      <Header currentTab={currentTab} setCurrentTab={setCurrentTab} />

      {/* Local Download & Deployment Guidance Notice */}
      <div className="border-b border-black bg-neutral-50 py-3.5 px-6 md:px-10 flex flex-col xl:flex-row items-stretch xl:items-center justify-between text-[11px] font-mono tracking-tight gap-4" id="local-download-banner">
        <div className="flex items-start md:items-center gap-2.5 text-black flex-grow">
          <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0 mt-1 md:mt-0 animate-ping"></span>
          <div className="flex flex-col sm:flex-row sm:items-center gap-2">
            <span className="font-bold uppercase text-[9px] tracking-wider border border-emerald-600 px-1.5 py-0.5 bg-emerald-50 text-emerald-800 select-none shrink-0 w-max">LOCAL DOWNLOAD</span>
            <p className="leading-relaxed text-neutral-800">
              <strong>프로젝트 코드 다운로드:</strong> 개별 탭/공유 링크에서는 AI Studio ⚙️ 설정 메뉴가 보이지 않을 수 있습니다. <strong>아래의 "ZIP 직접 다운로드"를 누르면 현재 화면에서 즉시 100% 온전한 최신 소스코드를 즉시 내려받으실 수 있습니다!</strong>
            </p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            onClick={handleDirectDownload}
            disabled={downloadProgress !== null}
            className="flex-grow sm:flex-grow-0 font-mono text-[9px] font-bold tracking-widest uppercase px-3.5 py-2 border border-black bg-emerald-600 text-white hover:bg-emerald-700 disabled:bg-neutral-400 transition-all-custom cursor-pointer flex items-center justify-center gap-2 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
            id="direct-zip-download-btn"
          >
            <Download size={12} className={downloadProgress !== null ? "animate-bounce" : ""} />
            {downloadProgress === null 
              ? "[ 💾 ZIP 파일 바로 다운로드 받기 ]" 
              : `[ ⚡ 생성중... ${downloadProgress}% ]`}
          </button>
          <button
            onClick={() => setShowDownloadGuide(true)}
            className="font-mono text-[9px] font-bold tracking-widest uppercase px-3.5 py-2 border border-black bg-black text-white hover:bg-white hover:text-black transition-all-custom cursor-pointer flex items-center justify-center gap-2"
            id="learn-how-to-download-btn"
          >
            [ 🔍 플랫폼 가이드 ]
          </button>
        </div>
      </div>

      {/* Main Content Areas */}
      <main className="flex-grow">
        {currentTab === 'archive' ? (
          <PosterGrid
            onViewPoster={handleView}
            onEditPoster={handleEdit}
            onDeletePoster={handleDelete}
          />
        ) : (
          <UploadForm onSuccess={() => setCurrentTab('archive')} />
        )}
      </main>

      {/* Collapsible Typographic Setup & Deployment Guide */}
      <section className="mx-auto max-w-7xl px-6 md:px-10 pb-12 pt-8 w-full border-t border-black bg-white mt-12" id="installation-guide-rail">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <HelpCircle size={14} />
            <span className="font-mono text-[10px] font-bold tracking-widest text-black uppercase">SYSTEM SPECIFICATION / DEPLOYMENT GUIDE</span>
          </div>
          <button
            id="toggle-guide-btn"
            onClick={() => setShowGuide(!showGuide)}
            className="font-mono text-[9px] font-bold tracking-widest uppercase px-2.5 py-1 border border-black hover:bg-black hover:text-white transition-all-custom cursor-pointer"
          >
            {showGuide ? '[ HIDE TECHNICAL SPEC ]' : '[ SHOW TECHNICAL SPEC ]'}
          </button>
        </div>

        {showGuide && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 border border-black p-6 md:p-8 bg-neutral-50/25 animate-fade-in" id="guide-documentation-frame">
            <div className="space-y-4">
              <h4 className="font-sans font-bold text-xs text-black uppercase flex items-center gap-2 tracking-wider">
                <Terminal size={14} />
                <span>1. LOCAL DEVELOPMENT STEPS</span>
              </h4>
              <p className="font-sans text-xs text-neutral-600 leading-relaxed uppercase tracking-tighter">
                To run and clone the Swiss Poster Archive platform locally, use standard node.js commands:
              </p>
              <pre className="p-4 bg-zinc-900 text-white font-mono text-[10px] leading-relaxed overflow-x-auto border border-black select-all">
{`# 1. Install precise application dependencies
npm install

# 2. Start Hot-Reload Dev Server (on default port 3000)
npm run dev

# 3. Create production compiler bundles
npm run build`}
              </pre>
            </div>

            <div className="space-y-4">
              <h4 className="font-sans font-bold text-xs text-black uppercase flex items-center gap-2 tracking-wider">
                <CheckCircle size={14} className="text-black" />
                <span>2. DEPLOYMENT DIRECTIONS (VERCEL)</span>
              </h4>
              <p className="font-sans text-xs text-neutral-600 leading-relaxed uppercase tracking-tighter">
                This project relies on standard single-page-application assets and can be deployed directly:
              </p>
              <ul className="list-decimal list-inside space-y-2 font-sans text-xs text-neutral-600 leading-relaxed bg-white border border-neutral-200 p-4">
                <li>Install the Vercel CLI locally with <code className="font-mono font-semibold bg-neutral-150 text-black px-1">npm i -g vercel</code>.</li>
                <li>Connect your terminal and trigger <code className="font-mono font-semibold bg-neutral-150 text-black px-1">vercel login</code>.</li>
                <li>Run command <code className="font-mono font-semibold bg-neutral-150 text-black px-1">vercel</code> in the root directory.</li>
                <li>Provide environment variables from <code className="font-mono text-black px-0.5 font-semibold bg-neutral-155">.env.example</code>.</li>
              </ul>
            </div>
          </div>
        )}
      </section>

      {/* Clean Minimalism Footer Bar */}
      <footer className="border-t border-black px-6 md:px-10 py-5 flex flex-wrap justify-between items-center text-[10px] uppercase tracking-widest bg-white text-black font-mono gap-4 w-full">
        <div>Total Entries: {posters.length}</div>
        <div className="flex space-x-6 text-neutral-400">
          <span className="text-black">GRID-SYSTEM: 6-COL MODULAR</span>
          <span>|</span>
          <span className="text-black">PLATFORM VER: 1.02</span>
        </div>
        <div>Archive Status: Online</div>
      </footer>

      {/* Global Detail Overlay Modals */}
      {selectedPoster && (
        <PosterDetail
          poster={selectedPoster}
          onClose={() => setSelectedPoster(null)}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      )}

      {/* Global Edit Modals */}
      {editingPoster && (
        <EditFormModal
          poster={editingPoster}
          onClose={handleEditClose}
        />
      )}

      {/* Global AI Studio Download Location Guide Modal */}
      {showDownloadGuide && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4 overflow-y-auto" id="download-guide-modal-overlay">
          <div className="bg-white border-2 border-black w-full max-w-2xl shadow-2xl relative animate-fade-in my-8 animate-fade-in" id="download-guide-modal-container">
            {/* Modal Header */}
            <div className="border-b border-black p-5 flex justify-between items-center bg-zinc-900 text-white">
              <div className="flex items-center gap-2">
                <Settings size={16} className="text-white animate-pulse" />
                <span className="font-mono text-xs font-bold tracking-widest uppercase">AI STUDIO EXPORT GUIDE / 다운로드 위치 안내</span>
              </div>
              <button
                onClick={() => setShowDownloadGuide(false)}
                className="text-white/80 hover:text-white hover:bg-white/10 p-1.5 border border-white/20 transition-all cursor-pointer"
                aria-label="Close Guide"
                id="close-download-guide-btn"
              >
                <X size={14} />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 md:p-8 space-y-6">
              <div className="space-y-2">
                <span className="font-mono text-[9px] font-bold tracking-widest uppercase text-neutral-500 bg-neutral-100 px-2 py-0.5 border border-neutral-300">PROCESS FLOW</span>
                <h3 className="font-sans font-black text-lg md:text-xl text-black tracking-tight leading-tight">
                  코드를 개인 로컬 PC로 소장하는 가장 확실한 방법 💾
                </h3>
                <p className="font-sans text-xs text-neutral-600 leading-relaxed">
                  이 응용 프로그램은 브라우저 미리보기 창 내부가 아니라, **Google AI Studio 플랫폼의 외부 메뉴 프레임**에서 직접 다운로드할 수 있습니다. 
                </p>
              </div>

              {/* Visual Simulated Mockup of AI Studio UI */}
              <div className="border-2 border-black bg-zinc-50 p-4 font-mono text-[10px] space-y-3 relative overflow-hidden" id="ai-studio-ui-mockup">
                <div className="flex justify-between items-center border-b border-neutral-300 pb-2.5">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-red-400"></span>
                    <span className="w-2.5 h-2.5 rounded-full bg-yellow-400"></span>
                    <span className="w-2.5 h-2.5 rounded-full bg-green-400"></span>
                    <span className="ml-1 font-bold text-neutral-700">ai.studio/build (AI Studio)</span>
                  </div>
                  {/* Outer Frame Header mimicking Google AI Studio */}
                  <div className="flex items-center gap-2">
                    <span className="bg-neutral-200 px-1.5 py-0.5 text-[8px] text-neutral-600">Preview</span>
                    <span className="bg-neutral-200 px-1.5 py-0.5 text-[8px] text-neutral-600">Share</span>
                    <span className="bg-red-100 text-red-900 border border-red-300 px-2 py-0.5 text-[9px] font-bold flex items-center gap-1 animate-pulse" id="highlighted-settings">
                      ⚙️ Settings (설정) ───★ [1단계 클릭!]
                    </span>
                  </div>
                </div>

                {/* Sub-window explaining settings dropdown */}
                <div className="bg-white border-2 border-black p-3.5 space-y-2 max-w-sm ml-auto shadow-md relative z-10">
                  <span className="font-bold text-[9px] text-red-900 bg-red-50 px-1.5 py-0.5 border border-red-200">SETTINGS MENU OPENED</span>
                  <div className="space-y-1.5 text-neutral-800 text-[10px]">
                    <div className="flex items-center justify-between p-1.5 bg-yellow-50 border border-yellow-300 font-bold">
                      <span className="flex items-center gap-1">⬇️ Download ZIP (지프 다운로드)</span>
                      <span className="text-[8px] bg-neutral-900 text-white px-1 py-0.5">2단계 클릭!</span>
                    </div>
                    <div className="p-1.5 text-neutral-500 border border-dashed border-neutral-200">
                      <span>📤 Export to GitHub (깃허브로 전송)</span>
                    </div>
                    <div className="p-1.5 text-neutral-500 border border-dashed border-neutral-200">
                      <span>🔑 API Keys & Secrets</span>
                    </div>
                  </div>
                </div>

                <div className="border border-dashed border-neutral-300 bg-white p-4 text-center text-neutral-400 text-[9px]">
                  [ 🖥️현재 귀하가 보고 계시는 웹앱 화면 (미리보기 화면) ]
                </div>
              </div>

              {/* Numbered Step-by-Step Instructions */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 font-sans" id="guide-steps-grid">
                <div className="border border-black p-4 bg-neutral-50 space-y-1.5">
                  <div className="w-6 h-6 rounded-full bg-black text-white font-mono flex items-center justify-center text-xs font-bold">1</div>
                  <h4 className="font-black text-xs text-black uppercase">우측 상단 ⚙️ 확인</h4>
                  <p className="text-[11px] text-neutral-600 leading-relaxed">
                    브라우저 내 웹페이지 화면이 아니라, <strong>AI Studio 개발 툴 상단 바</strong>의 <strong>톱니바퀴 ⚙️ (Settings)</strong> 버튼을 찾아 클릭합니다.
                  </p>
                </div>

                <div className="border border-black p-4 bg-neutral-50 space-y-1.5">
                  <div className="w-6 h-6 rounded-full bg-black text-white font-mono flex items-center justify-center text-xs font-bold">2</div>
                  <h4 className="font-black text-xs text-black uppercase">다운로드 클릭</h4>
                  <p className="text-[11px] text-neutral-600 leading-relaxed">
                    열린 설정 오버레이의 Export 메뉴에서 <strong>"Download ZIP" (소코드 ZIP 받기)</strong> 버튼을 눌러 소스코드를 보관합니다.
                  </p>
                </div>

                <div className="border border-black p-4 bg-neutral-50 space-y-1.5">
                  <div className="w-6 h-6 rounded-full bg-black text-white font-mono flex items-center justify-center text-xs font-bold">3</div>
                  <h4 className="font-black text-xs text-black uppercase">압축 해제 & 개발</h4>
                  <p className="text-[11px] text-neutral-600 leading-relaxed">
                    압축을 해제한 뒤 <code className="bg-neutral-200 px-1 font-mono text-[9px]">npm install</code> 및 <code className="bg-neutral-200 px-1 font-mono text-[9px]">npm run dev</code> 명령어로 기동할 수 있습니다.
                  </p>
                </div>
              </div>

              {/* Notice text */}
              <div className="font-sans text-[11px] text-neutral-500 leading-relaxed bg-neutral-50 p-4 border border-neutral-200 flex items-start gap-2.5">
                <Info size={14} className="text-zinc-700 mt-0.5 shrink-0" />
                <p>
                  <strong>안내:</strong> AI Studio 샌드박스의 일시적인 분산 배치 트래픽으로 인해 "insufficient quota" 에러가 발생하여 배포가 지연될 수 있습니다. <strong>상단 메뉴의 "Settings &gt; Download ZIP"</strong> 기능은 에러 없이 즉시 100% 무손실로 온전한 코드를 내려받아 이용하는 가장 쾌적한 최선의 경로입니다.
                </p>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="border-t border-black p-5 flex flex-col sm:flex-row justify-between items-stretch sm:items-center bg-neutral-50 gap-3">
              <button
                onClick={handleDirectDownload}
                disabled={downloadProgress !== null}
                className="font-mono text-[10px] font-bold tracking-widest uppercase px-5 py-2.5 border-2 border-black bg-emerald-600 text-white hover:bg-emerald-700 disabled:bg-neutral-400 transition-all-custom cursor-pointer flex items-center justify-center gap-2"
                id="modal-direct-zip-download-btn"
              >
                <Download size={12} className={downloadProgress !== null ? "animate-bounce" : ""} />
                {downloadProgress === null 
                  ? "[ 💾 현재 화면에서 ZIP 즉시 받기 ]" 
                  : `[ ⚡ 생성중... ${downloadProgress}% ]`}
              </button>
              <button
                onClick={() => setShowDownloadGuide(false)}
                className="font-mono text-[10px] font-bold tracking-widest uppercase px-5 py-2.5 border-2 border-black bg-black text-white hover:bg-white hover:text-black transition-all-custom cursor-pointer flex items-center justify-center"
                id="close-guide-footer-btn"
              >
                [ 가이드 닫기 ]
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
