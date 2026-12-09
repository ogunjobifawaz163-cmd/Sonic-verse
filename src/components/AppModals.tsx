import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  MAG_ARTICLES,
  MagArticle,
  RecordWallNote,
  SONIC_EVENTS,
  SONIC_MIXTAPES,
  DNA_QUIZ_QUESTIONS,
  DNA_PROFILES,
} from '../data/sonicData';
import { SONIC_TRACKS } from '../lib/audioEngine';

export type ActiveAppId =
  | null
  | 'sonic-mag'
  | 'sonic-dna'
  | 'record-wall'
  | 'events'
  | 'playlists'
  | 'follow-us'
  | 'community';

export type TabWindowId = Exclude<ActiveAppId, null>;

/**
 * Custom Redesigned Retro Window Controls (Minimize, Maximize, Close)
 * matching the crisp 1.5px border Sonic Verse UI aesthetic.
 */
export const WindowControls: React.FC<{
  onMinimize: () => void;
  onMaximize: () => void;
  onClose: () => void;
  isMaximized?: boolean;
}> = ({ onMinimize, onMaximize, onClose, isMaximized = false }) => {
  return (
    <div
      className="inline-flex items-center gap-[4px] select-none shrink-0"
      onPointerDownCapture={(e) => e.stopPropagation()}
    >
      {/* Minimize Button */}
      <button
        type="button"
        title={isMaximized ? 'Exit Fullscreen / Minimize' : 'Minimize'}
        onClick={(e) => {
          e.stopPropagation();
          onMinimize();
        }}
        className="w-[20px] h-[18px] sm:w-[22px] sm:h-[20px] border-[1.5px] border-[#0a0a0a] rounded-[3px] bg-white hover:bg-[#dfe8f2] active:translate-y-[0.5px] flex items-center justify-center transition-colors cursor-pointer"
        aria-label="Minimize"
      >
        <svg viewBox="0 0 12 12" className="w-[10px] h-[10px] stroke-[#0a0a0a]" strokeWidth="1.8" strokeLinecap="square">
          <line x1="2" y1="9" x2="10" y2="9" />
        </svg>
      </button>

      {/* Maximize / Fullscreen Button */}
      <button
        type="button"
        title={isMaximized ? 'Restore Window' : 'Maximize Fullscreen'}
        onClick={(e) => {
          e.stopPropagation();
          onMaximize();
        }}
        className={`w-[20px] h-[18px] sm:w-[22px] sm:h-[20px] border-[1.5px] border-[#0a0a0a] rounded-[3px] active:translate-y-[0.5px] flex items-center justify-center transition-colors cursor-pointer ${
          isMaximized ? 'bg-[#bad9ea]' : 'bg-white hover:bg-[#dfe8f2]'
        }`}
        aria-label="Maximize"
      >
        {isMaximized ? (
          <svg viewBox="0 0 12 12" className="w-[10px] h-[10px] stroke-[#0a0a0a] fill-none" strokeWidth="1.4">
            <rect x="3.5" y="1.5" width="7" height="7" />
            <rect x="1.5" y="3.5" width="7" height="7" fill="#bad9ea" />
          </svg>
        ) : (
          <svg viewBox="0 0 12 12" className="w-[10px] h-[10px] stroke-[#0a0a0a] fill-none" strokeWidth="1.6">
            <rect x="2" y="2" width="8" height="8" />
            <line x1="2" y1="4" x2="10" y2="4" strokeWidth="1.2" />
          </svg>
        )}
      </button>

      {/* Close Button */}
      <button
        type="button"
        title="Close"
        onClick={(e) => {
          e.stopPropagation();
          onClose();
        }}
        className="w-[20px] h-[18px] sm:w-[22px] sm:h-[20px] border-[1.5px] border-[#0a0a0a] rounded-[3px] bg-white hover:bg-[#f7d4d4] active:translate-y-[0.5px] flex items-center justify-center transition-colors cursor-pointer"
        aria-label="Close"
      >
        <svg viewBox="0 0 12 12" className="w-[10px] h-[10px] stroke-[#0a0a0a]" strokeWidth="1.7" strokeLinecap="round">
          <line x1="2.5" y1="2.5" x2="9.5" y2="9.5" />
          <line x1="9.5" y1="2.5" x2="2.5" y2="9.5" />
        </svg>
      </button>
    </div>
  );
};

interface RetroWindowShellProps {
  title: string;
  onClose: () => void;
  onFocus: () => void;
  children: React.ReactNode;
  badgeText?: string;
  badgeHref?: string;
  stackIndex: number;
  totalOpen: number;
  zIndex: number;
  customBodyLayout?: boolean;
}

export const RetroWindowShell: React.FC<RetroWindowShellProps> = ({
  title,
  onClose,
  onFocus,
  children,
  badgeText,
  badgeHref,
  stackIndex,
  totalOpen,
  zIndex,
  customBodyLayout = false,
}) => {
  const [isMaximized, setIsMaximized] = useState(false);

  // Cascade downward/sideways from top-0 (anchored directly below the Sonic Verse logo) so multiple open tabs never go under the logo
  const initialYOffset = Math.min(stackIndex * 16, 56);
  const initialXOffset =
    totalOpen > 1 ? (stackIndex - (totalOpen - 1) / 2) * 14 : 0;

  const handleMinimize = () => {
    if (isMaximized) {
      setIsMaximized(false);
    } else {
      onClose();
    }
  };

  return (
    <motion.div
      drag={!isMaximized}
      dragMomentum={false}
      dragElastic={0}
      dragConstraints={{
        top: 0,
        bottom: 200,
        left: -280,
        right: 280,
      }}
      initial={{ y: initialYOffset, x: initialXOffset, scale: 0.98, opacity: 0 }}
      animate={
        isMaximized
          ? { y: 0, x: 0, scale: 1, opacity: 1 }
          : { y: initialYOffset, x: initialXOffset, scale: 1, opacity: 1 }
      }
      transition={{ duration: 0.16 }}
      onPointerDown={onFocus}
      style={{ zIndex: isMaximized ? 50 : zIndex }}
      className={
        isMaximized
          ? 'fixed inset-0 w-screen h-[100dvh] max-w-none max-h-none pointer-events-auto sv-cream-surface border-[1.5px] border-[#0a0a0a] rounded-none shadow-2xl flex flex-col overflow-hidden select-none'
          : 'absolute left-1/2 top-0 -translate-x-1/2 w-[88vw] max-w-[365px] sm:max-w-[390px] md:w-[560px] lg:w-[640px] md:max-w-[640px] h-[415px] sm:h-[435px] md:h-[380px] lg:h-[420px] max-h-[60dvh] pointer-events-auto sv-cream-surface border-[1.5px] border-[#0a0a0a] rounded-[9px] shadow-[0_12px_32px_rgba(0,0,0,0.48)] flex flex-col overflow-hidden cursor-grab active:cursor-grabbing select-none'
      }
    >
      {/* Thin-bordered Retro Window Title Bar with unified WindowControls on all tabs */}
      <div
        className={`flex items-center justify-between px-3 py-1.5 bg-[#f5efea] shrink-0 ${
          isMaximized ? '' : 'cursor-grab active:cursor-grabbing'
        }`}
      >
        <div className="flex items-center gap-2 min-w-0">
          <span className="font-pixel text-[22px] sm:text-[25px] leading-none tracking-[0.03em] text-[#0a0a0a] uppercase truncate">
            {title}
          </span>

          {badgeText &&
            (badgeHref ? (
              <a
                href={badgeHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="px-2 py-0.5 text-[10.5px] font-bold bg-[#1db954] hover:bg-[#1ed760] text-[#0a0a0a] border-[1.5px] border-[#0a0a0a] rounded-[4px] flex items-center gap-1 shrink-0 cursor-pointer"
              >
                <span>♪</span>
                <span>{badgeText}</span>
              </a>
            ) : (
              <span className="px-2 py-0.5 text-[10.5px] font-medium bg-[#bad9ea] text-[#0a0a0a] border-[1.5px] border-[#0a0a0a] rounded-[4px] flex items-center gap-1 shrink-0">
                <span>🔔</span>
                <span>{badgeText}</span>
              </span>
            ))}
        </div>

        {/* Redesigned Window Controls (Minimize, Maximize, Close) */}
        <WindowControls
          isMaximized={isMaximized}
          onMinimize={handleMinimize}
          onMaximize={() => setIsMaximized(!isMaximized)}
          onClose={onClose}
        />
      </div>

      {/* Window Content Area (without side bars) */}
      {customBodyLayout ? (
        <div
          className="flex-1 flex flex-col min-h-0 px-2 pb-2 gap-2 cursor-auto"
          onPointerDownCapture={(e) => e.stopPropagation()}
        >
          {children}
        </div>
      ) : (
        <div
          className="flex-1 flex min-h-0 mx-2 mb-2 bg-white border-[1.5px] border-[#0a0a0a] rounded-[6px] overflow-hidden cursor-auto"
          onPointerDownCapture={(e) => e.stopPropagation()}
        >
          <div className="flex-1 overflow-y-auto p-3 sm:p-3.5">
            {children}
          </div>
        </div>
      )}
    </motion.div>
  );
};

/* ============================================================================
 * 1. SONIC - MAG APPLICATION (Newsroom style with thin borders)
 * ========================================================================== */
export const SonicMagApp: React.FC<{
  onPlayTrack: (idx: number) => void;
}> = ({ onPlayTrack }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [activeArticle, setActiveArticle] = useState<MagArticle | null>(null);

  const categories = ['ALL', 'FEATURE', 'INTERVIEW', 'CULTURE', 'MIXTAPE', 'OPINION'];
  const filtered =
    selectedCategory === 'ALL'
      ? MAG_ARTICLES
      : MAG_ARTICLES.filter((a) => a.category === selectedCategory);

  if (activeArticle) {
    return (
      <div className="space-y-3">
        <button
          type="button"
          onClick={() => setActiveArticle(null)}
          className="inline-flex items-center gap-1.5 px-2.5 py-1 border-[1.5px] border-[#0a0a0a] rounded-[4px] bg-[#f5efea] hover:bg-[#dfe8f2] font-pixel text-[18px] leading-none cursor-pointer"
        >
          ◄ BACK TO ALL ISSUES
        </button>

        <div className="border-[1.5px] border-[#0a0a0a] rounded-[6px] overflow-hidden bg-white">
          <div className="relative h-44 bg-[#071529] overflow-hidden border-b-[1.5px] border-[#0a0a0a]">
            <img
              src={activeArticle.image}
              alt={activeArticle.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute top-2.5 left-2.5 flex gap-1.5">
              <span className="px-2 py-0.5 bg-[#f5efea] border-[1.5px] border-[#0a0a0a] font-pixel text-[16px] leading-none">
                {activeArticle.issue}
              </span>
              <span className="px-2 py-0.5 bg-[#d92323] text-white border-[1.5px] border-[#0a0a0a] font-pixel text-[16px] leading-none">
                {activeArticle.category}
              </span>
            </div>
          </div>

          <div className="p-3.5 space-y-2.5">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-neutral-600">
              {activeArticle.author} • {activeArticle.date} • {activeArticle.readTime}
            </div>
            <h2 className="text-lg font-bold leading-tight text-[#0a0a0a]">
              {activeArticle.title}
            </h2>
            <p className="text-xs font-medium text-neutral-700 italic border-l-2 border-[#0a0a0a] pl-2.5">
              {activeArticle.subtitle}
            </p>
            <div className="space-y-2.5 pt-1 text-[13.5px] leading-relaxed text-[#141414]">
              {activeArticle.content.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>

            <div className="pt-3 mt-3 border-t border-dashed border-neutral-300 flex flex-wrap items-center justify-between gap-2">
              <div className="text-[11px] font-bold uppercase">
                AUDIO: {SONIC_TRACKS[activeArticle.featuredTrackIndex].title}
              </div>
              <button
                type="button"
                onClick={() => onPlayTrack(activeArticle.featuredTrackIndex)}
                className="px-3 py-1 bg-[#0a0a0a] text-[#f5efea] hover:bg-[#1e3a5f] font-pixel text-[17px] leading-none rounded-[4px] cursor-pointer"
              >
                ► PLAY TRACK
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {/* Category Filter Pills matching Newsroom reference */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setSelectedCategory(cat)}
            className={`px-2.5 py-1 border-[1.5px] border-[#0a0a0a] rounded-[4px] font-mono text-[12px] font-bold leading-none whitespace-nowrap transition cursor-pointer ${
              selectedCategory === cat
                ? 'bg-[#0a0a0a] text-white'
                : 'bg-[#f3f1ed] text-[#0a0a0a] hover:bg-[#e5e2dc]'
            }`}
          >
            {cat === 'ALL' ? 'All' : cat}
          </button>
        ))}
      </div>

      {/* Article List with thin 1.5px borders */}
      <div className="space-y-2.5">
        {filtered.map((article) => (
          <article
            key={article.id}
            onClick={() => setActiveArticle(article)}
            className="group flex gap-3 p-2.5 border-[1.5px] border-[#0a0a0a] rounded-[6px] bg-[#faf8f5] hover:bg-[#eef4fa] transition cursor-pointer"
          >
            <div className="w-20 h-20 shrink-0 border-[1.5px] border-[#0a0a0a] rounded-[4px] overflow-hidden bg-[#061529]">
              <img
                src={article.image}
                alt={article.title}
                className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
              />
            </div>
            <div className="flex-1 min-w-0 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider">
                  <span className="px-1.5 py-0.5 bg-[#0a0a0a] text-white rounded-[2px]">
                    {article.category}
                  </span>
                  <span className="text-neutral-600">{article.issue}</span>
                  <span className="text-neutral-500">• {article.date}</span>
                </div>
                <h3 className="font-bold text-[13px] leading-snug text-[#0a0a0a] mt-1 line-clamp-2 group-hover:underline">
                  {article.title}
                </h3>
              </div>
              <div className="flex items-center justify-between mt-1 text-[11px] font-semibold text-neutral-600">
                <span>{article.readTime}</span>
                <span className="font-pixel text-[16px] leading-none text-[#0d3666]">
                  READ →
                </span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};

/* ============================================================================
 * 2. SONIC - DNA APPLICATION (Interactive Personality Quiz)
 * ========================================================================== */
export const SonicDnaApp: React.FC<{
  onPlayTrack: (idx: number) => void;
}> = ({ onPlayTrack }) => {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [resultKey, setResultKey] = useState<string | null>(null);

  const handleSelectOption = (tag: string) => {
    const nextAnswers = [...answers, tag];
    setAnswers(nextAnswers);
    if (step + 1 < DNA_QUIZ_QUESTIONS.length) {
      setStep(step + 1);
    } else {
      const counts: Record<string, number> = {};
      for (const t of nextAnswers) {
        counts[t] = (counts[t] || 0) + 1;
      }
      const winner =
        Object.entries(counts).sort((a, b) => b[1] - a[1])[0]?.[0] || 'drive';
      setResultKey(winner);
    }
  };

  const resetQuiz = () => {
    setStep(0);
    setAnswers([]);
    setResultKey(null);
  };

  if (resultKey && DNA_PROFILES[resultKey]) {
    const profile = DNA_PROFILES[resultKey];
    const mixtape =
      SONIC_MIXTAPES.find((m) => m.id === profile.recommendedMixtapeId) ||
      SONIC_MIXTAPES[0];

    return (
      <div className="space-y-3">
        <div className="p-3 border-[1.5px] border-[#0a0a0a] rounded-[6px] bg-[#faf8f5] space-y-2.5">
          <div className="flex items-center justify-between border-b border-[#0a0a0a] pb-2">
            <div className="flex items-center gap-2">
              <img
                src="/assets/icon-dna-v2.svg"
                alt="Sonic DNA"
                className="w-8 h-8"
              />
              <div>
                <div className="text-[10px] font-bold uppercase tracking-widest text-neutral-500">
                  {profile.code}
                </div>
                <div className="font-pixel text-[21px] leading-none text-[#0a0a0a]">
                  YOUR SONIC DNA RESULT
                </div>
              </div>
            </div>
            <span className="px-2 py-0.5 bg-[#0a0a0a] text-[#f5efea] font-pixel text-[16px] rounded-[3px]">
              98.4% MATCH
            </span>
          </div>

          <h3 className="text-base font-extrabold text-[#0b294e] uppercase">
            {profile.title}
          </h3>
          <p className="text-xs text-neutral-800 leading-relaxed">
            {profile.summary}
          </p>

          <div className="space-y-1.5 pt-1">
            {profile.stats.map((st) => (
              <div key={st.label}>
                <div className="flex justify-between text-[11px] font-bold uppercase mb-0.5">
                  <span>{st.label}</span>
                  <span>{st.value}%</span>
                </div>
                <div className="h-2.5 border-[1.5px] border-[#0a0a0a] bg-[#ebe2da] rounded-xs overflow-hidden">
                  <div
                    className="h-full bg-[#0d3666]"
                    style={{ width: `${st.value}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="mt-3 p-2.5 border-[1.5px] border-[#0a0a0a] rounded-[6px] bg-white flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <img
                src={mixtape.coverIcon}
                alt={mixtape.title}
                className="w-10 h-10 object-contain"
              />
              <div>
                <div className="text-[10px] font-bold uppercase text-neutral-500">
                  UNLOCKED MIXTAPE
                </div>
                <div className="font-bold text-xs text-[#0a0a0a]">
                  {mixtape.title}
                </div>
              </div>
            </div>
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => onPlayTrack(profile.recommendedTrackIndex)}
                className="px-2 py-1.5 bg-[#0a0a0a] text-white hover:bg-[#d92323] font-pixel text-[16px] leading-none rounded-[4px] cursor-pointer"
              >
                ► PLAY
              </button>
              <a
                href="https://open.spotify.com/user/31hopejx3xeqqaoud6cqgiidvkda?si=pBUiGB5NRe-eam9JIen32g&utm_source=copy-link"
                target="_blank"
                rel="noopener noreferrer"
                className="px-2 py-1.5 bg-[#1db954] text-[#0a0a0a] border-[1.5px] border-[#0a0a0a] hover:bg-[#1ed760] font-pixel text-[16px] leading-none rounded-[4px] cursor-pointer"
              >
                SPOTIFY ↗
              </a>
            </div>
          </div>

          <div className="flex justify-end pt-1">
            <button
              type="button"
              onClick={resetQuiz}
              className="px-2.5 py-1 border-[1.5px] border-[#0a0a0a] rounded-[4px] bg-white hover:bg-neutral-100 font-pixel text-[16px] cursor-pointer"
            >
              ↻ RETAKE QUIZ
            </button>
          </div>
        </div>
      </div>
    );
  }

  const currentQ = DNA_QUIZ_QUESTIONS[step];

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2.5 p-2.5 border-[1.5px] border-[#0a0a0a] rounded-[6px] bg-[#f5efea]">
        <img
          src="/assets/icon-dna-v2.svg"
          alt="Sonic DNA"
          className="w-10 h-10 shrink-0"
        />
        <div>
          <div className="font-pixel text-[20px] leading-none text-[#0a0a0a]">
            WHAT DOES YOUR SOUL SOUND LIKE?
          </div>
          <p className="text-[11px] text-neutral-700 mt-0.5">
            Complete 3 steps to sequence your Sonic DNA playlist.
          </p>
        </div>
      </div>

      <div className="flex items-center justify-between text-[11px] font-bold uppercase">
        <span>
          QUESTION {step + 1} / {DNA_QUIZ_QUESTIONS.length}
        </span>
        <span>
          {Math.round(((step + 1) / DNA_QUIZ_QUESTIONS.length) * 100)}%
        </span>
      </div>

      <div className="p-3 border-[1.5px] border-[#0a0a0a] rounded-[6px] bg-[#faf8f5] space-y-2.5">
        <h3 className="font-pixel text-[21px] leading-tight text-[#0a0a0a]">
          {currentQ.question}
        </h3>

        <div className="grid grid-cols-1 gap-2 pt-1">
          {currentQ.options.map((opt) => (
            <button
              key={opt.label}
              type="button"
              onClick={() => handleSelectOption(opt.tag)}
              className="text-left p-2.5 border-[1.5px] border-[#0a0a0a] rounded-[5px] bg-white hover:bg-[#d7e5f5] transition cursor-pointer"
            >
              <div className="font-bold text-xs text-[#0a0a0a]">{opt.label}</div>
              <div className="text-[11px] text-neutral-600 mt-0.5">{opt.desc}</div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
 * 3. RECORD WALL APPLICATION (Bulletin Board with thin borders)
 * ========================================================================== */
export const RecordWallApp: React.FC<{
  notes: RecordWallNote[];
  onAddNote: (username: string, message: string, color: string) => void;
  onToggleLike: (id: string) => void;
}> = ({ notes, onAddNote, onToggleLike }) => {
  const [thought, setThought] = useState('');
  const [handle, setHandle] = useState('@sonic_listener');
  const [noteColor, setNoteColor] = useState('#FFF9D2');

  const colors = ['#FFF9D2', '#E6F3FF', '#FFE9EE', '#E8FBE8', '#F2EAFF'];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!thought.trim()) return;
    onAddNote(handle.trim() || '@anonymous', thought.trim(), noteColor);
    setThought('');
  };

  return (
    <div className="space-y-3">
      {/* Composer Box */}
      <form
        onSubmit={handleSubmit}
        className="p-2.5 border-[1.5px] border-[#0a0a0a] rounded-[6px] bg-[#f5efea] space-y-2"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <input
            type="text"
            value={handle}
            onChange={(e) => setHandle(e.target.value)}
            placeholder="@your_handle"
            className="px-2 py-0.5 text-xs font-bold border-[1.5px] border-[#0a0a0a] rounded-[4px] bg-white w-36"
          />
          <div className="flex items-center gap-1">
            {colors.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setNoteColor(c)}
                className={`w-4 h-4 rounded-full border-[1.5px] border-[#0a0a0a] cursor-pointer ${
                  noteColor === c ? 'ring-1 ring-[#0a0a0a] ring-offset-1' : ''
                }`}
                style={{ backgroundColor: c }}
                aria-label={`Select color ${c}`}
              />
            ))}
          </div>
        </div>

        <div className="flex gap-1.5">
          <input
            type="text"
            value={thought}
            onChange={(e) => setThought(e.target.value)}
            placeholder="I have a thought..."
            className="flex-1 px-2.5 py-1.5 text-xs border-[1.5px] border-[#0a0a0a] rounded-[4px] bg-white focus:outline-none"
          />
          <button
            type="submit"
            className="px-3 py-1.5 bg-[#0a0a0a] text-[#f5efea] hover:bg-[#d92323] font-pixel text-[18px] leading-none rounded-[4px] border-[1.5px] border-[#0a0a0a] cursor-pointer shrink-0"
          >
            POST
          </button>
        </div>
      </form>

      {/* Pinned Bulletin Notes */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
        {notes.map((note) => (
          <div
            key={note.id}
            style={{
              backgroundColor: note.color,
              transform: `rotate(${note.rotation * 0.6}deg)`,
            }}
            className="relative p-2.5 border-[1.5px] border-[#0a0a0a] rounded-[6px] transition hover:rotate-0"
          >
            <div className="w-2.5 h-2.5 rounded-full bg-[#d92323] border-[1.5px] border-[#0a0a0a] mx-auto -mt-1 mb-1.5" />

            <div className="flex items-center justify-between text-[10px] font-bold text-neutral-700 mb-1">
              <span>{note.username}</span>
              <span>{note.timestamp}</span>
            </div>

            <p className="text-xs font-medium text-[#0a0a0a] leading-snug">
              "{note.message}"
            </p>

            <div className="flex items-center justify-between mt-2 pt-1.5 border-t border-black/15 text-[11px]">
              <span className="font-pixel text-[14px] text-neutral-600">
                {note.trackTag ? `♪ ${note.trackTag}` : 'SONIC WALL'}
              </span>
              <button
                type="button"
                onClick={() => onToggleLike(note.id)}
                className={`px-1.5 py-0.5 border border-[#0a0a0a] rounded-[3px] text-[10px] font-bold cursor-pointer ${
                  note.liked
                    ? 'bg-[#d92323] text-white'
                    : 'bg-white/80 text-[#0a0a0a]'
                }`}
              >
                ♥ {note.likes}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

/* ============================================================================
 * 4. EVENTS & ARCHIVES APPLICATION
 * ========================================================================== */
export const EventsApp: React.FC<{
  onPlayTrack: (idx: number) => void;
}> = ({ onPlayTrack }) => {
  const [tab, setTab] = useState<'UPCOMING' | 'ARCHIVE'>('UPCOMING');
  const [rsvps, setRsvps] = useState<Record<string, boolean>>({});

  const upcomingCount = SONIC_EVENTS.filter((e) => e.status === 'UPCOMING').length;
  const archiveCount = SONIC_EVENTS.filter((e) => e.status === 'ARCHIVE').length;
  const filtered = SONIC_EVENTS.filter((e) => e.status === tab);

  const toggleRsvp = (id: string) => {
    setRsvps((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="space-y-3">
      <div className="flex gap-1.5">
        <button
          type="button"
          onClick={() => setTab('UPCOMING')}
          className={`flex-1 py-1 border-[1.5px] border-[#0a0a0a] font-pixel text-[18px] leading-none rounded-[4px] cursor-pointer ${
            tab === 'UPCOMING'
              ? 'bg-[#0a0a0a] text-[#f5efea]'
              : 'bg-[#f5efea] text-[#0a0a0a]'
          }`}
        >
          UPCOMING EVENTS ({upcomingCount})
        </button>
        <button
          type="button"
          onClick={() => setTab('ARCHIVE')}
          className={`flex-1 py-1 border-[1.5px] border-[#0a0a0a] font-pixel text-[18px] leading-none rounded-[4px] cursor-pointer ${
            tab === 'ARCHIVE'
              ? 'bg-[#0a0a0a] text-[#f5efea]'
              : 'bg-[#f5efea] text-[#0a0a0a]'
          }`}
        >
          PREVIOUS ARCHIVES ({archiveCount})
        </button>
      </div>

      <div className="space-y-2.5">
        {filtered.map((evt) => {
          const isRsvped = !!rsvps[evt.id];
          if (evt.ticketUrl && evt.flyerImage) {
            return (
              <a
                key={evt.id}
                href={evt.ticketUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group block border-[1.5px] border-[#0a0a0a] rounded-[6px] bg-[#faf8f5] hover:bg-[#eef4fa] overflow-hidden transition cursor-pointer"
              >
                {/* Event Photo Flyer */}
                <div className="relative w-full bg-[#1a090d] border-b-[1.5px] border-[#0a0a0a] overflow-hidden">
                  <img
                    src={evt.flyerImage}
                    alt={evt.title}
                    className="w-full h-auto object-cover block group-hover:scale-[1.01] transition-transform duration-300"
                  />
                  <div className="absolute top-2 left-2 flex gap-1.5">
                    <span className="px-2 py-0.5 border-[1.5px] border-[#0a0a0a] rounded-[3px] bg-[#f5efea] text-[#0a0a0a] font-pixel text-[14px]">
                      NORMAL EVENT • MUSIC
                    </span>
                  </div>
                  <span className="absolute top-2 right-2 px-2 py-0.5 border-[1.5px] border-[#0a0a0a] rounded-[3px] bg-[#d92323] text-white font-pixel text-[15px]">
                    {evt.ticketPrice}
                  </span>
                </div>

                {/* Event Info from Popout Tickets */}
                <div className="p-3 space-y-2">
                  <div>
                    <h3 className="font-bold text-sm sm:text-base text-[#0a0a0a] group-hover:underline">
                      {evt.title}
                    </h3>
                    <p className="text-xs italic text-neutral-700 mt-1 p-2 border border-black/20 rounded-[4px] bg-white">
                      "{evt.description}"
                    </p>
                  </div>

                  {/* Date, Time, Location Details */}
                  <div className="border-[1.5px] border-[#0a0a0a] rounded-[5px] bg-white divide-y divide-black/15 text-xs">
                    <div className="px-2.5 py-1.5 flex items-center justify-between">
                      <span className="font-bold text-neutral-500 uppercase text-[10px]">
                        DATE
                      </span>
                      <span className="font-bold text-[#0a0a0a]">{evt.date}</span>
                    </div>
                    <div className="px-2.5 py-1.5 flex items-center justify-between">
                      <span className="font-bold text-neutral-500 uppercase text-[10px]">
                        TIME
                      </span>
                      <span className="font-bold text-[#0a0a0a]">{evt.time}</span>
                    </div>
                    <div className="px-2.5 py-1.5 flex items-center justify-between">
                      <span className="font-bold text-neutral-500 uppercase text-[10px]">
                        LOCATION
                      </span>
                      <span className="font-bold text-[#0a0a0a]">
                        📍 {evt.location}
                      </span>
                    </div>
                  </div>

                  {/* Ticket Tiers */}
                  <div className="grid grid-cols-2 gap-2 pt-0.5">
                    <div className="p-2 border border-black/30 rounded-[4px] bg-neutral-100 opacity-75">
                      <div className="flex items-center justify-between text-[10px] font-bold">
                        <span>HOUSE REP</span>
                        <span className="px-1 bg-neutral-300 text-neutral-800 rounded-[2px]">
                          SOLD OUT
                        </span>
                      </div>
                      <div className="font-pixel text-[16px] text-neutral-600 mt-0.5">
                        ₦0
                      </div>
                    </div>
                    <div className="p-2 border-[1.5px] border-[#0a0a0a] rounded-[4px] bg-[#fff9d2]">
                      <div className="flex items-center justify-between text-[10px] font-bold">
                        <span>HOUSE CAPTAIN</span>
                        <span className="px-1 bg-emerald-600 text-white rounded-[2px]">
                          AVAILABLE
                        </span>
                      </div>
                      <div className="font-pixel text-[17px] text-[#0a0a0a] mt-0.5">
                        ₦3,000 • Full Access
                      </div>
                    </div>
                  </div>

                  <div className="pt-1 flex items-center justify-between gap-2">
                    <span className="text-[11px] font-bold text-neutral-600">
                      Popout Tickets
                    </span>
                    <span className="px-3 py-1.5 border-[1.5px] border-[#0a0a0a] bg-[#0a0a0a] text-[#f5efea] group-hover:bg-[#d92323] font-pixel text-[18px] leading-none rounded-[4px] shrink-0">
                      BUY TICKETS ({evt.ticketPrice}) ↗
                    </span>
                  </div>
                </div>
              </a>
            );
          }

          if (evt.reelUrl) {
            return (
              <div
                key={evt.id}
                className="border-[1.5px] border-[#0a0a0a] rounded-[6px] bg-[#faf8f5] overflow-hidden space-y-2 p-3"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="text-[11px] font-bold uppercase text-[#d92323]">
                      {evt.date} • {evt.time}
                    </div>
                    <h3 className="font-bold text-sm text-[#0a0a0a] mt-0.5">
                      {evt.title}
                    </h3>
                    <div className="text-[11px] font-semibold text-neutral-600">
                      📍 {evt.location}
                    </div>
                  </div>
                  <a
                    href={evt.reelUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-2 py-0.5 border-[1.5px] border-[#0a0a0a] rounded-[3px] bg-[#e1306c] text-white font-pixel text-[15px] shrink-0 hover:brightness-110"
                  >
                    REEL ↗
                  </a>
                </div>

                <p className="text-xs text-neutral-700 leading-relaxed">
                  {evt.description}
                </p>

                {evt.reelEmbedUrl && (
                  <div className="w-full h-[320px] border-[1.5px] border-[#0a0a0a] rounded-[5px] overflow-hidden bg-black">
                    <iframe
                      src={evt.reelEmbedUrl}
                      title={evt.title}
                      className="w-full h-full border-0"
                      allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                    />
                  </div>
                )}

                <div className="pt-1 flex items-center justify-between gap-2">
                  <div className="flex flex-wrap gap-1">
                    {evt.lineup.map((artist) => (
                      <span
                        key={artist}
                        className="px-1.5 py-0.5 text-[10px] font-bold bg-white border border-[#0a0a0a] rounded-[3px]"
                      >
                        {artist}
                      </span>
                    ))}
                  </div>

                  <a
                    href={evt.reelUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-1 border-[1.5px] border-[#0a0a0a] bg-[#0a0a0a] text-[#f5efea] hover:bg-[#e1306c] font-pixel text-[17px] leading-none rounded-[4px] shrink-0 cursor-pointer"
                  >
                    WATCH ON INSTAGRAM ↗
                  </a>
                </div>
              </div>
            );
          }

          return (
            <div
              key={evt.id}
              className="p-3 border-[1.5px] border-[#0a0a0a] rounded-[6px] bg-[#faf8f5] space-y-1.5"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="text-[11px] font-bold uppercase text-[#d92323]">
                    {evt.date} • {evt.time}
                  </div>
                  <h3 className="font-bold text-sm text-[#0a0a0a] mt-0.5">
                    {evt.title}
                  </h3>
                  <div className="text-[11px] font-semibold text-neutral-600">
                    📍 {evt.location}
                  </div>
                </div>
                <span className="px-1.5 py-0.5 border-[1.5px] border-[#0a0a0a] rounded-[3px] bg-white font-pixel text-[15px] shrink-0">
                  {evt.attendees + (isRsvped ? 1 : 0)} GOING
                </span>
              </div>

              <p className="text-xs text-neutral-700 leading-relaxed">
                {evt.description}
              </p>

              <div className="pt-1 flex items-center justify-between gap-2">
                <div className="flex flex-wrap gap-1">
                  {evt.lineup.map((artist) => (
                    <span
                      key={artist}
                      className="px-1.5 py-0.5 text-[10px] font-bold bg-white border border-[#0a0a0a] rounded-[3px]"
                    >
                      {artist}
                    </span>
                  ))}
                </div>

                {evt.status === 'UPCOMING' ? (
                  <button
                    type="button"
                    onClick={() => toggleRsvp(evt.id)}
                    className={`px-2.5 py-1 border-[1.5px] border-[#0a0a0a] font-pixel text-[17px] leading-none rounded-[4px] shrink-0 cursor-pointer ${
                      isRsvped
                        ? 'bg-emerald-700 text-white'
                        : 'bg-[#0a0a0a] text-[#f5efea]'
                    }`}
                  >
                    {isRsvped ? '✓ CLAIMED' : '+ RSVP'}
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => onPlayTrack(evt.archiveTrackIndex || 0)}
                    className="px-2.5 py-1 border-[1.5px] border-[#0a0a0a] bg-[#0a0a0a] text-[#f5efea] font-pixel text-[17px] leading-none rounded-[4px] shrink-0 cursor-pointer"
                  >
                    ► PLAY SET
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

/* ============================================================================
 * 5. PLAYLISTS APPLICATION (Redesigned Grid with Official Cover Art!)
 * ========================================================================== */
const SPOTIFY_PROFILE_URL =
  'https://open.spotify.com/user/31hopejx3xeqqaoud6cqgiidvkda?si=pBUiGB5NRe-eam9JIen32g&utm_source=copy-link';

const SPOTIFY_PLAYLISTS = [
  {
    id: 'sv-1',
    trackIdx: 0,
    code: 'SV // 01',
    title: 'Afro house SV',
    vibe: 'Deep Afro-House & Percussive Grooves',
    coverUrl:
      'https://mosaic.scdn.co/300/ab67616d00001e0249c9fbf38526d4731f11d089ab67616d00001e0267cdefad44b3ecf2b3088ac3ab67616d00001e0294b7dd45e91ab7066ec02f15ab67616d00001e02abc87e0a4ce22dafc71a4f40',
    spotifyUrl: 'https://open.spotify.com/playlist/0ciAiKRICn9Ehy2GxoUgK8',
  },
  {
    id: 'sv-2',
    trackIdx: 1,
    code: 'SV // 02',
    title: 'Independence Day SONIC VERSE 🇳🇬',
    vibe: 'Naija Classics, Alté & High-Energy Cuts',
    coverUrl:
      'https://image-cdn-fa.spotifycdn.com/image/ab67706c0000da8485b69ad8b5dc5104c3f1238e',
    spotifyUrl: 'https://open.spotify.com/playlist/3DPNPbi8YJGb5n8PsQ7Tgg',
  },
  {
    id: 'sv-3',
    trackIdx: 2,
    code: 'SV // 03',
    title: 'Blaqbonez SV',
    vibe: 'Lagos Rap, Heavy Bounce & Anthems',
    coverUrl:
      'https://mosaic.scdn.co/300/ab67616d00001e025c15e2a52dd684ffcdf53ac8ab67616d00001e02a38a80a940813a3d3fbcb993ab67616d00001e02a7ae948ccc04380fc5b57ef5ab67616d00001e02c304f82b70048ac2b0d1b936',
    spotifyUrl: 'https://open.spotify.com/playlist/6nJNoGXeDFKvTyIPttZdND',
  },
  {
    id: 'sv-4',
    trackIdx: 3,
    code: 'SV // 04',
    title: 'Sing along house',
    vibe: 'Vocal House & Euphoric Club Favorites',
    coverUrl:
      'https://i.scdn.co/image/ab67616d00001e02cbb8229aa8df18b85ebd4f0c',
    spotifyUrl: 'https://open.spotify.com/playlist/5kuQpR0rDsZmz5FY3Nsp3Z',
  },
  {
    id: 'sv-5',
    trackIdx: 4,
    code: 'SV // 05',
    title: 'Another Story (feat. M.anifest)',
    vibe: 'Storytelling, Lyricism & Warm Soul',
    coverUrl:
      'https://i.scdn.co/image/ab67616d00001e0212b3f64407f94147473b7a5f',
    spotifyUrl: 'https://open.spotify.com/playlist/2otK8kbRNEoUAgACu8wt3A',
  },
  {
    id: 'sv-6',
    trackIdx: 0,
    code: 'SV // 06',
    title: 'Independence 🇳🇬',
    vibe: 'Homegrown Sounds & Cultural Essentials',
    coverUrl:
      'https://mosaic.scdn.co/300/ab67616d00001e0244a55478ddc497eca42b4f9eab67616d00001e02a84c013f6ed955323aab52a4ab67616d00001e02b49810a00bde42625304938dab67616d00001e02e4adb4c01413f23a9fef36a3',
    spotifyUrl: 'https://open.spotify.com/playlist/11ZRiljPkX8ISKxCXIn8bT',
  },
  {
    id: 'sv-7',
    trackIdx: 3,
    code: 'SV // 07',
    title: 'Jazz',
    vibe: 'Late-Night Brass, Keys & Improvisations',
    coverUrl:
      'https://i.scdn.co/image/ab67616d00001e0200bd31eba064bb47d4cc1844',
    spotifyUrl: 'https://open.spotify.com/playlist/14rYuB617vmoajJwJor7ZP',
  },
  {
    id: 'sv-8',
    trackIdx: 2,
    code: 'SV // 08',
    title: 'velvety',
    vibe: 'Smooth R&B, Silk Chords & 2AM Moods',
    coverUrl:
      'https://mosaic.scdn.co/300/ab67616d00001e02318f971d63a3a534ee237c9fab67616d00001e02b2e1e769ff8baf757613b900ab67616d00001e02bb2dcdded318b31909aef025ab67616d00001e02cad4ca0f3b28dfa80442987f',
    spotifyUrl: 'https://open.spotify.com/playlist/31ffXSve2kbOc0hRtEwy8j',
  },
  {
    id: 'sv-9',
    trackIdx: 1,
    code: 'SV // 09',
    title: 'sky',
    vibe: 'Weightless Synths & Daydream Frequencies',
    coverUrl:
      'https://mosaic.scdn.co/300/ab67616d00001e02677767998426d6e60c458bdcab67616d00001e029dacb00ce2bb3b26de982ee2ab67616d00001e02a83d0d9beb03e04451cd66b1ab67616d00001e02d7f3e4d143c198d3542a775d',
    spotifyUrl: 'https://open.spotify.com/playlist/0tlFCMRKSUPyGlhBmWWw1f',
  },
  {
    id: 'sv-10',
    trackIdx: 4,
    code: 'SV // 10',
    title: '⭐️⭐️',
    vibe: 'Five-Star Heavy Rotation & Hidden Gems',
    coverUrl:
      'https://mosaic.scdn.co/300/ab67616d00001e021e833673e0b4bf5c08b56c0cab67616d00001e029f600848070a2ae6cd2a1417ab67616d00001e02e84f43fcd694182cfd25a3e3ab67616d00001e02fd070c411ad6dacdf002f3dc',
    spotifyUrl: 'https://open.spotify.com/playlist/6jIph8POO2G0cII1El9kQr',
  },
];

export const PlaylistsApp: React.FC<{
  currentTrackIndex: number;
  isPlaying: boolean;
  onPlayTrack: (idx: number) => void;
  onPlayRandom: () => void;
  onTogglePlay: () => void;
  onStopPlay: () => void;
}> = ({
  currentTrackIndex,
  isPlaying,
  onPlayTrack,
  onPlayRandom,
  onTogglePlay,
}) => {
  const [selectedId, setSelectedId] = useState<string>(SPOTIFY_PLAYLISTS[0].id);
  const activeTrack = SONIC_TRACKS[currentTrackIndex];

  return (
    <div className="space-y-3">
      {/* Retro Header Banner with Play Random SV Song Button */}
      <div className="p-2.5 border-[1.5px] border-[#0a0a0a] rounded-[6px] bg-[#f5efea] space-y-2">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <img
              src="/assets/icon-cd-v2.svg"
              alt="Playlists"
              className={`w-8 h-8 shrink-0 object-contain ${
                isPlaying ? 'animate-spin-slow' : ''
              }`}
            />
            <div className="min-w-0">
              <div className="font-pixel text-[19px] leading-none text-[#0a0a0a] truncate">
                SONIC VERSE // CURATED PLAYLISTS
              </div>
              <p className="text-[10.5px] text-neutral-700 truncate mt-0.5">
                {isPlaying
                  ? `Playing: ${activeTrack.title} — ${activeTrack.artist}`
                  : 'Play a random track from SV playlists or open on Spotify.'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onPlayRandom}
            className="px-2.5 py-1.5 border-[1.5px] border-[#0a0a0a] rounded-[4px] bg-[#0a0a0a] text-[#f5efea] hover:bg-[#d92323] font-pixel text-[15px] leading-none shrink-0 transition-colors cursor-pointer"
          >
            🎲 RANDOM SV SONG
          </button>
        </div>
      </div>

      {/* Playlist Cover Art Grid matching Sonic Verse Retro Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 gap-2.5">
        {SPOTIFY_PLAYLISTS.map((pl) => {
          const isSelected = selectedId === pl.id;
          const isDeckActive = isSelected && isPlaying && currentTrackIndex === pl.trackIdx;
          return (
            <div
              key={pl.id}
              onClick={() => setSelectedId(pl.id)}
              className={`group flex flex-col justify-between border-[1.5px] border-[#0a0a0a] rounded-[6px] overflow-hidden transition ${
                isSelected ? 'bg-[#f5efea]' : 'bg-[#faf8f5] hover:bg-[#f5efea]'
              }`}
            >
              {/* Cover Art Frame */}
              <div>
                <a
                  href={pl.spotifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative block w-full aspect-square bg-[#071529] border-b-[1.5px] border-[#0a0a0a] overflow-hidden"
                  title={`Open "${pl.title}" on Spotify`}
                >
                  <img
                    src={pl.coverUrl}
                    alt={pl.title}
                    loading="lazy"
                    className="w-full h-full object-cover block group-hover:scale-105 transition-transform duration-300"
                  />

                  {/* Top-left catalog code badge */}
                  <span className="absolute top-1.5 left-1.5 px-1.5 py-0.5 border-[1.5px] border-[#0a0a0a] rounded-[3px] bg-[#f5efea]/95 text-[#0a0a0a] font-pixel text-[14px] leading-none">
                    {pl.code}
                  </span>

                  {/* Top-right spinning CD indicator when active */}
                  <div className="absolute top-1.5 right-1.5 w-6 h-6 rounded-full bg-black/75 border border-white/40 flex items-center justify-center">
                    <img
                      src="/assets/icon-cd-v2.svg"
                      alt=""
                      className={`w-4 h-4 ${isDeckActive ? 'animate-spin-slow' : ''}`}
                    />
                  </div>

                  {/* Subtle hover overlay */}
                  <div className="absolute inset-0 bg-black/35 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="px-2.5 py-1 border-[1.5px] border-[#0a0a0a] rounded-[4px] bg-[#f5efea] text-[#0a0a0a] font-pixel text-[16px] leading-none shadow-sm">
                      OPEN SPOTIFY ↗
                    </span>
                  </div>
                </a>

                {/* Playlist Title & Vibe */}
                <div className="p-2">
                  <h4 className="font-heading-sv font-bold text-[12px] leading-snug text-[#0a0a0a] line-clamp-1">
                    {pl.title}
                  </h4>
                  <p className="text-[10px] text-neutral-600 line-clamp-1 mt-0.5">
                    {pl.vibe}
                  </p>
                </div>
              </div>

              {/* Bottom Action Bar */}
              <div className="px-2 pb-2 pt-1 flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedId(pl.id);
                    if (isDeckActive) {
                      onTogglePlay();
                    } else {
                      onPlayTrack(pl.trackIdx);
                    }
                  }}
                  className={`flex-1 py-1 px-1.5 border-[1.5px] border-[#0a0a0a] rounded-[4px] font-pixel text-[15px] leading-none text-center cursor-pointer transition-colors ${
                    isDeckActive
                      ? 'bg-[#d92323] text-white'
                      : 'bg-white hover:bg-[#dfe8f2] text-[#0a0a0a]'
                  }`}
                >
                  {isDeckActive ? '❚❚ PAUSE' : '► PREVIEW'}
                </button>

                <a
                  href={pl.spotifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="py-1 px-2 border-[1.5px] border-[#0a0a0a] rounded-[4px] bg-[#0a0a0a] text-[#f5efea] hover:bg-[#1db954] hover:text-[#0a0a0a] font-pixel text-[15px] leading-none shrink-0 transition-colors cursor-pointer"
                >
                  PLAY ↗
                </a>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

/* ============================================================================
 * 6. JOIN THE COMMUNITY APPLICATION (WhatsApp Group Redirect + Email Newsletter Box)
 * ========================================================================== */
const WHATSAPP_COMMUNITY_LINK = 'https://chat.whatsapp.com/';

export const CommunityPassApp: React.FC = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <div className="space-y-3">
      {/* Header Banner */}
      <div className="flex items-center gap-2.5 p-2.5 border-[1.5px] border-[#0a0a0a] rounded-[6px] bg-[#f5efea]">
        <img
          src="/assets/icon-cd-v2.svg"
          alt="Sonic Verse Community"
          className="w-9 h-9 shrink-0 object-contain animate-spin-slow"
        />
        <div>
          <div className="font-pixel text-[21px] leading-none text-[#0a0a0a]">
            JOIN THE SONIC VERSE COMMUNITY
          </div>
          <p className="text-[11px] text-neutral-700 mt-0.5">
            Connect with music lovers, daydreamers, and midnight thinkers.
          </p>
        </div>
      </div>

      {/* WhatsApp Group Redirect Card */}
      <div className="p-3.5 border-[1.5px] border-[#0a0a0a] rounded-[6px] bg-[#faf8f5] space-y-2.5">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-[6px] border-[1.5px] border-[#0a0a0a] bg-white flex items-center justify-center shrink-0">
              <svg viewBox="0 0 24 24" className="w-6 h-6 fill-[#0a0a0a]">
                <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.82 14.01c-.24.68-1.41 1.3-1.95 1.38-.5.08-1.13.11-1.83-.11-.42-.13-.97-.31-1.66-.61-2.92-1.26-4.82-4.2-4.97-4.4-.15-.2-1.19-1.58-1.19-3.01 0-1.43.75-2.13 1.02-2.42.27-.29.59-.36.79-.36.2 0 .4.01.57.01.18 0 .43-.07.67.51.24.58.82 2 .89 2.15.07.15.12.32.02.52-.1.2-.15.32-.3.49-.15.17-.31.38-.44.51-.15.15-.3.31-.13.6.17.29.76 1.25 1.63 2.02 1.12.99 2.06 1.3 2.35 1.45.29.15.46.12.63-.07.17-.2.74-.86.94-1.16.2-.3.4-.25.67-.15.27.1 1.71.81 2 .96.29.15.49.22.56.34.07.12.07.71-.17 1.39z" />
              </svg>
            </div>
            <div>
              <div className="font-pixel text-[20px] leading-none text-[#0a0a0a]">
                OFFICIAL WHATSAPP COMMUNITY
              </div>
              <div className="text-[11px] font-semibold text-neutral-700 mt-0.5">
                Group chat for early ticket drops, playlists & secret raves
              </div>
            </div>
          </div>
          <span className="px-2 py-0.5 bg-white text-[#0a0a0a] border-[1.5px] border-[#0a0a0a] font-pixel text-[14px] rounded-[3px] shrink-0">
            GROUP LINK
          </span>
        </div>

        <a
          href={WHATSAPP_COMMUNITY_LINK}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full py-2 px-3 bg-[#0a0a0a] text-[#f5efea] hover:bg-[#1e3a5f] border-[1.5px] border-[#0a0a0a] font-pixel text-[20px] leading-none rounded-[5px] flex items-center justify-center gap-2 transition-colors cursor-pointer"
        >
          <span>JOIN WHATSAPP GROUP ↗</span>
        </a>
      </div>

      {/* Email Newsletter Box */}
      <form
        onSubmit={handleSubscribe}
        className="p-3.5 border-[1.5px] border-[#0a0a0a] rounded-[6px] bg-[#f5efea] space-y-2.5"
      >
        <div className="flex items-center justify-between">
          <div>
            <div className="font-pixel text-[20px] leading-none text-[#0a0a0a]">
              SONIC VERSE EMAIL NEWSLETTER
            </div>
            <p className="text-[11px] text-neutral-700 mt-0.5">
              Get Sonic-MAG issues, event flyers & mixtapes delivered to your inbox.
            </p>
          </div>
          <span className="px-2 py-0.5 bg-[#bad9ea] text-[#0a0a0a] border-[1.5px] border-[#0a0a0a] font-pixel text-[14px] rounded-[3px] shrink-0">
            ISSUE #44
          </span>
        </div>

        <div className="flex flex-col sm:flex-row gap-2 pt-0.5">
          <input
            type="email"
            required
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (subscribed) setSubscribed(false);
            }}
            placeholder="Enter your email address..."
            className="flex-1 px-3 py-1.5 text-xs font-medium border-[1.5px] border-[#0a0a0a] rounded-[4px] bg-white focus:outline-none"
          />
          <button
            type="submit"
            className="px-4 py-1.5 bg-[#0a0a0a] text-[#f5efea] hover:bg-[#d92323] border-[1.5px] border-[#0a0a0a] font-pixel text-[19px] leading-none rounded-[4px] shrink-0 transition-colors cursor-pointer"
          >
            SUBSCRIBE
          </button>
        </div>

        {subscribed && (
          <div className="p-2 border-[1.5px] border-[#0a0a0a] rounded-[4px] bg-[#fff9d2] text-xs font-bold text-[#0a0a0a] flex items-center justify-between">
            <span>✓ You are subscribed to the Sonic Verse newsletter!</span>
          </div>
        )}
      </form>
    </div>
  );
};

/* ============================================================================
 * 7. FOLLOW US APPLICATION (Social Media Directory: IG, TikTok, Twitter, Snapchat, Email)
 * ========================================================================== */
const SOCIAL_LINKS = [
  {
    id: 'instagram',
    name: 'Instagram',
    handle: '@sonicverse',
    desc: 'Reels, flyers, behind-the-scenes & event recaps',
    href: 'https://www.instagram.com/reel/DeYrCxyNOFO/?mdxt=d2xkNDVsMHc2aWl3',
    bgTint: '#ffe8f0',
    badgeBg: '#e1306c',
    icon: (
      <svg viewBox="0 0 24 24" className="w-7 h-7 fill-none stroke-[#0a0a0a]" strokeWidth="1.8">
        <rect x="3" y="3" width="18" height="18" rx="5" fill="#e4e4e7" />
        <circle cx="12" cy="12" r="4.2" fill="#ffffff" />
        <circle cx="17.5" cy="6.5" r="1.2" fill="#0a0a0a" stroke="none" />
      </svg>
    ),
  },
  {
    id: 'tiktok',
    name: 'TikTok',
    handle: '@sonicverse',
    desc: 'Live DJ clips, crowd energy & Song of the Day cuts',
    href: 'https://www.tiktok.com',
    bgTint: '#e6f7f8',
    badgeBg: '#0a0a0a',
    icon: (
      <svg viewBox="0 0 24 24" className="w-7 h-7 fill-[#0a0a0a]">
        <path d="M16.6 5.82A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 0 1-2.59 2.5c-1.42 0-2.6-1.16-2.6-2.6 0-1.72 1.66-3.01 3.37-2.48V9.66c-3.45-.46-6.47 2.22-6.47 5.64 0 3.33 2.76 5.7 5.69 5.7 3.14 0 5.69-2.55 5.69-5.7V9.01a7.35 7.35 0 0 0 4.3 1.38V7.3s-1.88.09-3.24-1.48z" />
      </svg>
    ),
  },
  {
    id: 'twitter',
    name: 'Twitter / X',
    handle: '@sonicverse',
    desc: 'Late-night music thoughts, drops & community threads',
    href: 'https://x.com',
    bgTint: '#e8f2fc',
    badgeBg: '#1d9bf0',
    icon: (
      <svg viewBox="0 0 24 24" className="w-6 h-6 fill-[#0a0a0a]">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    id: 'snapchat',
    name: 'Snapchat',
    handle: '@sonicverse',
    desc: 'Backstage stories, rave check-ins & exclusive snaps',
    href: 'https://www.snapchat.com',
    bgTint: '#fffbd6',
    badgeBg: '#d4b100',
    icon: (
      <svg viewBox="0 0 24 24" className="w-7 h-7 fill-[#e4e4e7] stroke-[#0a0a0a]" strokeWidth="1.6">
        <path d="M12 3c-3.2 0-5.4 2.2-5.4 5.3 0 .9.1 1.7.2 2.2-.4.2-.9.3-1.4.2-.5-.1-.9.2-1 .6-.1.4.2.9.7 1.1.8.3 1.4.7 1.6 1.1.1.3-.3 1.4-1.8 2.4-.5.3-.6.8-.3 1.2.3.4 1 .6 2 .7.4.1.6.5.8 1 .2.4.5.6 1 .5.6-.1 1.3-.3 2.1-.3.8 0 1.4.2 1.5.2.8 0 1.5-.2 2.1-.3.5.1.8-.1 1-.5.2-.5.4-.9.8-1 1-.1 1.7-.3 2-.7.3-.4.2-.9-.3-1.2-1.5-1-1.9-2.1-1.8-2.4.2-.4.8-.8 1.6-1.1.5-.2.8-.7.7-1.1-.1-.4-.5-.7-1-.6-.5.1-1 0-1.4-.2.1-.5.2-1.3.2-2.2C17.4 5.2 15.2 3 12 3z" />
      </svg>
    ),
  },
  {
    id: 'email',
    name: 'Email',
    handle: 'ogunjobifawaz163@gmail.com',
    desc: 'Bookings, press inquiries, demos & collaborations',
    href: 'mailto:ogunjobifawaz163@gmail.com',
    bgTint: '#eaf9ec',
    badgeBg: '#15883e',
    icon: (
      <svg viewBox="0 0 24 24" className="w-7 h-7 fill-none stroke-[#0a0a0a]" strokeWidth="1.8">
        <rect x="3" y="5" width="18" height="14" rx="2" fill="#ffffff" />
        <path d="M3 7l9 6 9-6" />
      </svg>
    ),
  },
];

export const FollowUsApp: React.FC = () => {
  return (
    <div className="space-y-3">
      {/* Header Banner */}
      <div className="flex items-center gap-2.5 p-2.5 border-[1.5px] border-[#0a0a0a] rounded-[6px] bg-[#f5efea]">
        <img
          src="/assets/follow-us-icon.svg"
          alt="Follow Us"
          className="w-9 h-9 shrink-0 object-contain"
        />
        <div>
          <div className="font-pixel text-[20px] leading-none text-[#0a0a0a]">
            CONNECT WITH SONIC VERSE
          </div>
          <p className="text-[11px] text-neutral-700 mt-0.5">
            Follow us across all channels for raves, playlists, and midnight drops.
          </p>
        </div>
      </div>

      {/* Social Media Icons Grid (Monochrome / Muted Retro Styling) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        {SOCIAL_LINKS.map((soc) => (
          <a
            key={soc.id}
            href={soc.href}
            target={soc.id === 'email' ? undefined : '_blank'}
            rel={soc.id === 'email' ? undefined : 'noopener noreferrer'}
            className={`group flex items-center gap-3 p-3 border-[1.5px] border-[#0a0a0a] rounded-[6px] bg-[#faf8f5] hover:bg-[#f0ece6] active:translate-y-[0.5px] transition cursor-pointer ${
              soc.id === 'email' ? 'sm:col-span-2' : ''
            }`}
          >
            <div className="w-11 h-11 rounded-[6px] border-[1.5px] border-[#0a0a0a] bg-white flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
              {soc.icon}
            </div>

            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-1.5">
                <span className="font-heading-sv font-bold text-xs sm:text-sm text-[#0a0a0a] uppercase">
                  {soc.name}
                </span>
                <span className="px-1.5 py-0.5 text-[10px] font-pixel bg-[#0a0a0a] text-white rounded-[3px] leading-none shrink-0">
                  OPEN ↗
                </span>
              </div>
              <div className="text-[11px] font-bold text-neutral-800 truncate mt-0.5">
                {soc.handle}
              </div>
              <p className="text-[10px] text-neutral-600 line-clamp-1 mt-0.5">
                {soc.desc}
              </p>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
};
