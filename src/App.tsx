import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { PerspectiveBackground } from './components/PerspectiveBackground';
import {
  ActiveAppId,
  TabWindowId,
  WindowControls,
  RetroWindowShell,
  SonicMagApp,
  SonicDnaApp,
  RecordWallApp,
  EventsApp,
  PlaylistsApp,
  FollowUsApp,
  CommunityPassApp,
} from './components/AppModals';
import { INITIAL_RECORD_WALL_NOTES, RecordWallNote } from './data/sonicData';
import { sonicAudio, SONIC_TRACKS } from './lib/audioEngine';

const DOCK_TABS: {
  id: 'home' | Exclude<ActiveAppId, null | 'community'>;
  label: string;
  icon: string;
  iconClass: string;
}[] = [
  {
    id: 'home',
    label: 'Home',
    icon: '/assets/icon-home-v2.svg',
    iconClass: 'w-[28px] sm:w-[32px] h-[26px] sm:h-[30px]',
  },
  {
    id: 'sonic-mag',
    label: 'Sonic-MAG',
    icon: '/assets/icon-mag-v2.svg',
    iconClass: 'w-[34px] sm:w-[38px] h-[26px] sm:h-[30px]',
  },
  {
    id: 'playlists',
    label: 'Playlists',
    icon: '/assets/icon-cd-v2.svg',
    iconClass: 'w-[28px] sm:w-[32px] h-[28px] sm:h-[32px]',
  },
  {
    id: 'sonic-dna',
    label: 'Sonic DNA',
    icon: '/assets/icon-dna-v2.svg',
    iconClass: 'w-[30px] sm:w-[34px] h-[28px] sm:h-[32px]',
  },
  {
    id: 'record-wall',
    label: 'Record Wall',
    icon: '/assets/icon-wall-v2.svg',
    iconClass: 'w-[29px] sm:w-[33px] h-[26px] sm:h-[30px]',
  },
  {
    id: 'events',
    label: 'Events',
    icon: '/assets/icon-events-v2.svg',
    iconClass: 'w-[29px] sm:w-[33px] h-[26px] sm:h-[30px]',
  },
  {
    id: 'follow-us',
    label: 'Follow Us',
    icon: '/assets/follow-us-icon.svg',
    iconClass: 'w-[28px] sm:w-[32px] h-[26px] sm:h-[30px]',
  },
];

export function App() {
  const [openTabs, setOpenTabs] = useState<TabWindowId[]>([]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [showTrackHud, setShowTrackHud] = useState(false);
  const [windowMinimized, setWindowMinimized] = useState(false);
  const [windowExpanded, setWindowExpanded] = useState(false);
  const [notes, setNotes] = useState<RecordWallNote[]>(INITIAL_RECORD_WALL_NOTES);
  const dockScrollRef = useRef<HTMLDivElement | null>(null);

  const currentTrack = SONIC_TRACKS[currentTrackIndex];
  const activeApp: ActiveAppId =
    openTabs.length > 0 ? openTabs[openTabs.length - 1] : null;

  const handleOpenApp = (appId: ActiveAppId) => {
    sonicAudio.playClickSound(720);
    if (windowMinimized) setWindowMinimized(false);
    if (appId === null) {
      setOpenTabs([]);
      return;
    }
    setOpenTabs((prev) => {
      const without = prev.filter((id) => id !== appId);
      return [...without, appId];
    });
  };

  const handleCloseTab = (appId: TabWindowId) => {
    sonicAudio.playClickSound(480);
    setOpenTabs((prev) => prev.filter((id) => id !== appId));
  };

  const handleFocusTab = (appId: TabWindowId) => {
    setOpenTabs((prev) => {
      if (prev[prev.length - 1] === appId) return prev;
      const without = prev.filter((id) => id !== appId);
      return [...without, appId];
    });
  };

  const handleTogglePlay = () => {
    const nextState = sonicAudio.toggle();
    setIsPlaying(nextState);
    if (nextState) {
      setShowTrackHud(true);
    }
  };

  const handleStopPlay = () => {
    sonicAudio.stop();
    setIsPlaying(false);
  };

  const handlePrevTrack = () => {
    sonicAudio.playClickSound(540);
    const nextIdx =
      (currentTrackIndex - 1 + SONIC_TRACKS.length) % SONIC_TRACKS.length;
    setCurrentTrackIndex(nextIdx);
    sonicAudio.setTrack(nextIdx, true);
    setIsPlaying(true);
    setShowTrackHud(true);
  };

  const handleNextTrack = () => {
    sonicAudio.playClickSound(840);
    const nextIdx = (currentTrackIndex + 1) % SONIC_TRACKS.length;
    setCurrentTrackIndex(nextIdx);
    sonicAudio.setTrack(nextIdx, true);
    setIsPlaying(true);
    setShowTrackHud(true);
  };

  const handlePlaySpecificTrack = (idx: number) => {
    const safeIdx = (idx + SONIC_TRACKS.length) % SONIC_TRACKS.length;
    setCurrentTrackIndex(safeIdx);
    sonicAudio.setTrack(safeIdx, true);
    setIsPlaying(true);
    setShowTrackHud(true);
  };

  const handlePlayRandomTrack = () => {
    sonicAudio.playClickSound(760);
    const { index } = sonicAudio.playRandom();
    setCurrentTrackIndex(index);
    setIsPlaying(true);
    setShowTrackHud(true);
  };

  const handleAddRecordNote = (
    username: string,
    message: string,
    color: string
  ) => {
    sonicAudio.playClickSound(880);
    const rotations = [-2.1, -1.4, 1.3, 2.0, -1.7, 1.6];
    const newNote: RecordWallNote = {
      id: `note-${Date.now()}`,
      username: username.startsWith('@') ? username : `@${username}`,
      timestamp: 'Just now',
      message,
      color,
      rotation: rotations[notes.length % rotations.length],
      likes: 1,
      liked: true,
      trackTag: currentTrack.title.split(' ')[0],
    };
    setNotes((prev) => [newNote, ...prev]);
  };

  const handleToggleLikeNote = (id: string) => {
    sonicAudio.playClickSound(640);
    setNotes((prev) =>
      prev.map((n) =>
        n.id === id
          ? {
              ...n,
              liked: !n.liked,
              likes: n.liked ? n.likes - 1 : n.likes + 1,
            }
          : n
      )
    );
  };

  // Scroll the 5-icon visible dock window left or right using the side buttons
  const handleScrollDock = (dir: -1 | 1) => {
    sonicAudio.playClickSound(600);
    if (!dockScrollRef.current) return;
    const itemWidth = dockScrollRef.current.clientWidth / 5;
    dockScrollRef.current.scrollBy({
      left: dir * itemWidth * 2,
      behavior: 'smooth',
    });
  };

  const getModalTitle = (app: TabWindowId) => {
    switch (app) {
      case 'sonic-mag':
        return 'SONIC - MAG';
      case 'sonic-dna':
        return 'SONIC - DNA';
      case 'record-wall':
        return 'RECORD WALL';
      case 'events':
        return 'EVENTS';
      case 'playlists':
        return 'PLAYLISTS';
      case 'follow-us':
        return 'FOLLOW US';
      case 'community':
        return 'COMMUNITY';
    }
  };

  return (
    <div className="relative h-[100dvh] max-h-[100dvh] w-full flex flex-col justify-between items-center overflow-hidden select-none">
      {/* 1. Deep Navy Radial Glow + 3D Perspective Tunnel Grid Background */}
      <PerspectiveBackground />

      {/* 2. Top-Left "JOIN THE COMMUNITY" Component - z-30 so dragged tabs stay underneath */}
      <header className="relative z-30 w-full max-w-[420px] md:max-w-[760px] lg:max-w-[900px] px-2.5 sm:px-4 pt-2 md:pt-2.5 flex items-center justify-between pointer-events-none shrink-0">
        <button
          type="button"
          onClick={() => handleOpenApp('community')}
          className="pointer-events-auto group relative inline-block w-[164px] sm:w-[182px] md:w-[192px] active:scale-[0.98] transition-transform cursor-pointer focus:outline-none"
          aria-label="Join the Community"
        >
          {/* GitHub UI Component: Join the community rectangle */}
          <img
            src="/assets/join-community.png"
            alt=""
            className="w-full h-auto block drop-shadow-[0_3px_8px_rgba(0,0,0,0.45)]"
          />

          {/* Redesigned CD inside the left black cap */}
          <img
            src="/assets/icon-cd-v2.svg"
            alt="CD"
            className={`absolute left-[10.2%] top-1/2 -translate-x-1/2 -translate-y-1/2 w-[13.5%] h-auto pointer-events-none ${
              isPlaying
                ? 'animate-spin-slow'
                : 'group-hover:rotate-45 transition-transform duration-300'
            }`}
          />

          {/* Crisp Pixel Text inside the white/ice-blue pill */}
          <span className="absolute left-[20.5%] right-[2%] inset-y-0 flex items-center justify-center font-pixel text-[15.5px] sm:text-[17.5px] leading-none tracking-[0.02em] text-[#0d0d0d] uppercase">
            JOIN THE COMMUNITY
          </span>
        </button>

        {/* Subtle live audio indicator pill when music is playing */}
        {isPlaying && (
          <button
            type="button"
            onClick={() => handleOpenApp('playlists')}
            className="pointer-events-auto mr-1 px-2 py-0.5 rounded-full bg-black/75 border border-sky-400/50 text-sky-200 font-pixel text-[14px] leading-none flex items-center gap-1 cursor-pointer animate-pulse"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#d92323]" />
            <span>ON AIR: {currentTrack.title.slice(0, 12)}...</span>
          </button>
        )}
      </header>

      {/* 3. Center Column: Compact 3D Chrome SONIC VERSE Logo (z-30) + Responsive Homepage Window (z-20) */}
      <main className="relative w-full flex flex-col items-center px-3 my-auto py-0.5 min-h-0">
        {/* GitHub UI Component: Sonic verse logo - pushed up above the window, z-30 so dragged tabs stay underneath */}
        <div className="relative z-30 w-[180px] sm:w-[205px] md:w-[215px] lg:w-[235px] -mt-3 sm:-mt-4 md:-mt-5 mb-1.5 pointer-events-none shrink-0">
          <img
            src="/assets/sonic-verse-logo.png"
            alt="SONIC VERSE"
            className="w-full h-auto block drop-shadow-[0_8px_18px_rgba(0,0,0,0.65)]"
          />
        </div>

        {/* Window Stage anchored directly below the Sonic Verse logo so tabs never go under the logo on mobile or laptop */}
        <div className="relative w-full flex justify-center">
        {/* Redesigned Homepage Window (Compact on mobile, wide 2-column on laptop/desktop so both width and height fit cleanly) */}
        <motion.section
          drag={!windowExpanded}
          dragMomentum={false}
          dragElastic={0}
          dragConstraints={{ top: 0, bottom: 180, left: -260, right: 260 }}
          animate={windowExpanded ? { x: 0, y: 0 } : undefined}
          className={
            windowExpanded
              ? 'fixed inset-0 z-50 w-screen h-[100dvh] max-w-none sv-cream-surface border-[1.5px] border-[#0a0a0a] rounded-none shadow-2xl flex flex-col overflow-y-auto select-none'
              : 'relative z-20 w-[88vw] max-w-[365px] sm:max-w-[388px] md:max-w-[680px] lg:max-w-[740px] sv-cream-surface border-[1.5px] border-[#0a0a0a] rounded-[9px] shadow-[0_14px_38px_rgba(0,0,0,0.58)] overflow-hidden cursor-grab active:cursor-grabbing'
          }
          aria-label="Sonic Verse Main Application Window"
        >
          {/* Window Title Bar */}
          <div className="flex items-center justify-between px-3 py-1.5 bg-[#f5efea] select-none shrink-0">
            <div className="flex items-center gap-2">
              <h1 className="font-pixel text-[22px] sm:text-[24px] leading-none tracking-[0.03em] text-[#0d0d0d] uppercase">
                SONIC VERSE
              </h1>
              <span className="px-1.5 py-0.5 text-[9.5px] font-bold uppercase bg-[#bad9ea] text-[#0a0a0a] border-[1.5px] border-[#0a0a0a] rounded-[3px] leading-none">
                OS v4.4
              </span>
            </div>

            {/* Redesigned Window Controls (Minimize, Maximize, Close) */}
            <WindowControls
              isMaximized={windowExpanded}
              onMinimize={() => {
                sonicAudio.playClickSound(520);
                if (windowExpanded) {
                  setWindowExpanded(false);
                } else {
                  setWindowMinimized(!windowMinimized);
                }
              }}
              onMaximize={() => {
                sonicAudio.playClickSound(660);
                setWindowExpanded(!windowExpanded);
                setWindowMinimized(false);
              }}
              onClose={() => {
                sonicAudio.playClickSound(440);
                sonicAudio.stop();
                setIsPlaying(false);
                setShowTrackHud(false);
                setWindowExpanded(false);
                setWindowMinimized(false);
                setOpenTabs([]);
              }}
            />
          </div>

          {!windowMinimized && (
            <div
              className="mx-2 mb-2 p-2 md:p-2.5 bg-white border-[1.5px] border-[#0a0a0a] rounded-[6px] space-y-2 md:space-y-0 md:grid md:grid-cols-12 md:gap-2.5 md:items-stretch cursor-auto"
              onPointerDownCapture={(e) => e.stopPropagation()}
            >
              {/* Left Column on Laptop: Inner Framed Hero Artwork + SONG OF THE DAY Transport Bar */}
              <div className="md:col-span-6 flex flex-col border-[1.5px] border-[#0a0a0a] rounded-[6px] overflow-hidden bg-[#050811]">
                {/* Chrome Cyborg DJ Hero Image */}
                <div
                  className="relative w-full aspect-[1215/640] md:aspect-auto md:flex-1 md:min-h-[185px] lg:min-h-[210px] bg-[#050811] overflow-hidden cursor-pointer group"
                  onClick={handleTogglePlay}
                  title="Click to Play / Pause Song of the Day"
                >
                  <img
                    src="/assets/hero-dj.jpg"
                    alt="Chrome Cyborg DJ spinning on turntables"
                    draggable={false}
                    className={`w-full h-full object-cover block transition-transform duration-700 ${
                      isPlaying ? 'scale-[1.02]' : 'group-hover:scale-[1.01]'
                    }`}
                  />

                  {/* Subtle Hologram Pulse Overlay when playing */}
                  {isPlaying && (
                    <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-sky-500/15 via-transparent to-sky-400/10 animate-pulse" />
                  )}

                  {/* Optional Track HUD Overlay when playing or toggled */}
                  {showTrackHud && (
                    <div
                      className="absolute bottom-1.5 left-1.5 right-1.5 px-2 py-1 bg-black/85 border border-sky-400/60 rounded-[4px] text-white flex items-center justify-between gap-2 backdrop-blur-xs"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <div className="flex items-center gap-1.5 min-w-0">
                        <span className="font-pixel text-[14px] text-sky-300 shrink-0">
                          {isPlaying ? '▶ SV:' : '❚❚ SV:'}
                        </span>
                        <span className="font-pixel text-[14px] tracking-wide truncate text-white">
                          {currentTrack.title} — {currentTrack.artist}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={handlePlayRandomTrack}
                        className="px-1.5 py-0.5 bg-sky-500/30 hover:bg-sky-500/50 border border-sky-300/50 rounded font-pixel text-[12px] text-sky-100 shrink-0 cursor-pointer"
                      >
                        SHUFFLE 🎲
                      </button>
                    </div>
                  )}
                </div>

                {/* Transport Bar: << || >> • SONG OF THE DAY */}
                <div className="bg-[#f5efea] border-t-[1.5px] border-[#0a0a0a] px-2.5 py-1 flex items-center justify-between gap-2">
                  {/* Transport Controls */}
                  <div className="flex items-center gap-2 shrink-0">
                    {/* Rewind / Previous Button << */}
                    <button
                      type="button"
                      onClick={handlePrevTrack}
                      title="Previous Track"
                      className="p-0.5 hover:scale-110 active:scale-95 transition cursor-pointer"
                      aria-label="Previous Track"
                    >
                      <svg
                        viewBox="0 0 36 24"
                        className="w-[19px] sm:w-[21px] h-[13px] sm:h-[14px] fill-[#0d0d0d] block"
                      >
                        <polygon points="18,2 2,12 18,22" />
                        <polygon points="34,2 18,12 34,22" />
                      </svg>
                    </button>

                    {/* GitHub UI Component: Pause icon .svg (Play / Pause Toggle) */}
                    <button
                      type="button"
                      onClick={handleTogglePlay}
                      title={isPlaying ? 'Pause Song of the Day' : 'Play Song of the Day'}
                      className="p-0.5 hover:scale-110 active:scale-95 transition cursor-pointer flex items-center justify-center"
                      aria-label={isPlaying ? 'Pause' : 'Play'}
                    >
                      <img
                        src="/assets/pause-icon.svg"
                        alt="Pause / Play"
                        draggable={false}
                        className="h-[15px] sm:h-[16px] w-auto block"
                      />
                    </button>

                    {/* Fast-Forward / Next Button >> */}
                    <button
                      type="button"
                      onClick={handleNextTrack}
                      title="Next Track"
                      className="p-0.5 hover:scale-110 active:scale-95 transition cursor-pointer"
                      aria-label="Next Track"
                    >
                      <svg
                        viewBox="0 0 36 24"
                        className="w-[19px] sm:w-[21px] h-[13px] sm:h-[14px] fill-[#0d0d0d] block"
                      >
                        <polygon points="2,2 18,12 2,22" />
                        <polygon points="18,2 34,12 18,22" />
                      </svg>
                    </button>
                  </div>

                  {/* Red Status Dot + SONG OF THE DAY (click plays random song from SV playlists) */}
                  <button
                    type="button"
                    onClick={handlePlayRandomTrack}
                    className="flex items-center gap-1.5 min-w-0 text-left group cursor-pointer"
                    title="Click to play a random song from SV playlists"
                  >
                    <span
                      className={`w-[7px] h-[7px] rounded-full bg-[#d92323] inline-block shrink-0 ${
                        isPlaying ? 'animate-ping' : ''
                      }`}
                    />
                    <span className="font-pixel text-[18px] sm:text-[20px] leading-none tracking-[0.02em] text-[#0d0d0d] uppercase truncate group-hover:text-[#0d3666] transition-colors">
                      SONG OF THE DAY
                    </span>
                  </button>
                </div>
              </div>

              {/* Right Column on Laptop: 4 Non-Draggable Retro Card Buttons (2x2 Grid) + Upcoming Event Bar */}
              <div className="md:col-span-6 flex flex-col justify-between gap-2">
              <div className="flex-1 grid grid-cols-2 gap-1.5 sm:gap-2 items-stretch">
                {/* Button 1: SONIC - MAG */}
                <button
                  type="button"
                  onClick={() => handleOpenApp('sonic-mag')}
                  className="group flex items-center gap-2 p-2 border-[1.5px] border-[#0a0a0a] rounded-[5px] bg-[#faf8f5] hover:bg-[#eef4fa] active:translate-y-[0.5px] text-left transition cursor-pointer"
                >
                  <img
                    src="/assets/icon-mag-v2.svg"
                    alt="SONIC - MAG"
                    draggable={false}
                    className="w-[44px] sm:w-[50px] h-auto shrink-0 object-contain group-hover:-translate-y-0.5 transition-transform"
                  />
                  <div className="min-w-0">
                    <div className="font-heading-sv font-bold text-[10.5px] sm:text-[11.5px] tracking-[0.01em] text-[#0a0a0a] uppercase leading-tight">
                      SONIC - MAG
                    </div>
                    <p className="text-[9px] sm:text-[9.5px] font-normal text-[#1a1a1a] leading-[1.15] mt-0.5">
                      Read the latest issues.
                    </p>
                  </div>
                </button>

                {/* Button 2: SONIC - DNA */}
                <button
                  type="button"
                  onClick={() => handleOpenApp('sonic-dna')}
                  className="group flex items-center gap-2 p-2 border-[1.5px] border-[#0a0a0a] rounded-[5px] bg-[#faf8f5] hover:bg-[#eef4fa] active:translate-y-[0.5px] text-left transition cursor-pointer"
                >
                  <img
                    src="/assets/icon-dna-v2.svg"
                    alt="SONIC - DNA"
                    draggable={false}
                    className="w-[42px] sm:w-[46px] h-auto shrink-0 object-contain group-hover:-translate-y-0.5 transition-transform"
                  />
                  <div className="min-w-0">
                    <div className="font-heading-sv font-bold text-[10.5px] sm:text-[11.5px] tracking-[0.01em] text-[#0a0a0a] uppercase leading-tight">
                      SONIC - DNA
                    </div>
                    <p className="text-[9px] sm:text-[9.5px] font-normal text-[#1a1a1a] leading-[1.15] mt-0.5">
                      Discover music just for you
                    </p>
                  </div>
                </button>

                {/* Button 3: RECORD WALL */}
                <button
                  type="button"
                  onClick={() => handleOpenApp('record-wall')}
                  className="group flex items-center gap-2 p-2 border-[1.5px] border-[#0a0a0a] rounded-[5px] bg-[#faf8f5] hover:bg-[#eef4fa] active:translate-y-[0.5px] text-left transition cursor-pointer"
                >
                  <img
                    src="/assets/icon-wall-v2.svg"
                    alt="RECORD WALL"
                    draggable={false}
                    className="w-[42px] sm:w-[46px] h-auto shrink-0 object-contain group-hover:-translate-y-0.5 transition-transform"
                  />
                  <div className="min-w-0">
                    <div className="font-heading-sv font-bold text-[10px] sm:text-[11px] tracking-[0.01em] text-[#0a0a0a] uppercase leading-tight">
                      RECORD WALL
                    </div>
                    <p className="text-[8.5px] sm:text-[9.5px] font-normal text-[#1a1a1a] leading-[1.14] mt-0.5">
                      Everyone has something to say. What's yours?
                    </p>
                  </div>
                </button>

                {/* Button 4: EVENTS */}
                <button
                  type="button"
                  onClick={() => handleOpenApp('events')}
                  className="group flex items-center gap-2 p-2 border-[1.5px] border-[#0a0a0a] rounded-[5px] bg-[#faf8f5] hover:bg-[#eef4fa] active:translate-y-[0.5px] text-left transition cursor-pointer"
                >
                  <img
                    src="/assets/icon-events-v2.svg"
                    alt="EVENTS"
                    draggable={false}
                    className="w-[42px] sm:w-[46px] h-auto shrink-0 object-contain group-hover:-translate-y-0.5 transition-transform"
                  />
                  <div className="min-w-0">
                    <div className="font-heading-sv font-bold text-[10.5px] sm:text-[11.5px] tracking-[0.01em] text-[#0a0a0a] uppercase leading-tight">
                      EVENTS
                    </div>
                    <p className="text-[8.5px] sm:text-[9.5px] font-normal text-[#1a1a1a] leading-[1.14] mt-0.5">
                      check when the next event is and previous archives
                    </p>
                  </div>
                </button>
              </div>

              {/* Compact Fetched Upcoming Event & Past Archive Bar */}
              <div className="p-1.5 border-[1.5px] border-[#0a0a0a] rounded-[5px] bg-[#f5efea] flex items-center justify-between gap-2">
                <a
                  href="https://popouttickets.com/events/svhouse?utm_source=ig&utm_medium=social&utm_content=link_in_bio&fbclid=PAdGRleAVlgVpleHRuA2FlbQExAHBkb2YCZmRpZBZRI4-CPcGiCB_uuk17qmhN48azsyLtc3J0YwZhcHBfaWQPMTI0MDI0NTc0Mjg3NDE0AAGnQqMAhtAuHdkY4fi-yTV8q9e5VZo6lljkpm9cZt02V0roSzh7ocd_QbyM5iQ_aem_xabOauJPxvUo5mIhUu-eHA"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 min-w-0 flex-1 group cursor-pointer"
                  title="Buy Tickets: HOUSE CHORES with COZY CTRL"
                >
                  <img
                    src="/assets/svhouse-flyer.jpg"
                    alt="HOUSE CHORES with COZY CTRL"
                    draggable={false}
                    className="w-8 h-8 rounded-[3px] border border-[#0a0a0a] object-cover shrink-0"
                  />
                  <div className="min-w-0">
                    <div className="flex items-center gap-1">
                      <span className="px-1 py-0.2 bg-[#d92323] text-white font-pixel text-[11px] leading-none rounded-[2px]">
                        NOV 15
                      </span>
                      <span className="font-bold text-[10px] text-[#0a0a0a] truncate group-hover:underline">
                        HOUSE CHORES w/ COZY CTRL
                      </span>
                    </div>
                    <div className="text-[9px] text-neutral-700 truncate">
                      BLXCK LAGOS • 4PM WAT • ₦3,000 ↗
                    </div>
                  </div>
                </a>

                <a
                  href="https://popouttickets.com/events/svhouse?utm_source=ig&utm_medium=social&utm_content=link_in_bio&fbclid=PAdGRleAVlgVpleHRuA2FlbQExAHBkb2YCZmRpZBZRI4-CPcGiCB_uuk17qmhN48azsyLtc3J0YwZhcHBfaWQPMTI0MDI0NTc0Mjg3NDE0AAGnQqMAhtAuHdkY4fi-yTV8q9e5VZo6lljkpm9cZt02V0roSzh7ocd_QbyM5iQ_aem_xabOauJPxvUo5mIhUu-eHA"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-2 py-1 border-[1.5px] border-[#0a0a0a] rounded-[4px] bg-[#fff9d2] hover:bg-[#d92323] hover:text-white text-[#0a0a0a] font-pixel text-[14px] leading-none shrink-0 transition-colors cursor-pointer"
                  title="Don’t miss it!!!"
                >
                  Don’t miss it!!!
                </a>
              </div>
              </div>
            </div>
          )}
        </motion.section>

        {/* 6. Stackable, Draggable Retro OS Tab Windows anchored below the Sonic Verse logo (z-21..28: on top of bottom dock nav controls z-10, never above the Sonic Verse logo) */}
        {openTabs.map((tabId, idx) => (
          <RetroWindowShell
            key={tabId}
            title={getModalTitle(tabId)}
            stackIndex={idx}
            totalOpen={openTabs.length}
            zIndex={21 + idx}
            badgeText={
              tabId === 'record-wall'
                ? `${356 + notes.length - 7} online`
                : tabId === 'sonic-mag'
                ? 'Get the newsletter'
                : tabId === 'playlists'
                ? 'Spotify Profile ↗'
                : tabId === 'events'
                ? 'Buy Tickets ↗'
                : undefined
            }
            badgeHref={
              tabId === 'playlists'
                ? 'https://open.spotify.com/user/31hopejx3xeqqaoud6cqgiidvkda?si=pBUiGB5NRe-eam9JIen32g&utm_source=copy-link'
                : tabId === 'events'
                ? 'https://popouttickets.com/events/svhouse?utm_source=ig&utm_medium=social&utm_content=link_in_bio&fbclid=PAdGRleAVlgVpleHRuA2FlbQExAHBkb2YCZmRpZBZRI4-CPcGiCB_uuk17qmhN48azsyLtc3J0YwZhcHBfaWQPMTI0MDI0NTc0Mjg3NDE0AAGnQqMAhtAuHdkY4fi-yTV8q9e5VZo6lljkpm9cZt02V0roSzh7ocd_QbyM5iQ_aem_xabOauJPxvUo5mIhUu-eHA'
                : undefined
            }
            onFocus={() => handleFocusTab(tabId)}
            onClose={() => handleCloseTab(tabId)}
          >
            {tabId === 'sonic-mag' && (
              <SonicMagApp onPlayTrack={handlePlaySpecificTrack} />
            )}
            {tabId === 'sonic-dna' && (
              <SonicDnaApp onPlayTrack={handlePlaySpecificTrack} />
            )}
            {tabId === 'record-wall' && (
              <RecordWallApp
                notes={notes}
                onAddNote={handleAddRecordNote}
                onToggleLike={handleToggleLikeNote}
              />
            )}
            {tabId === 'events' && (
              <EventsApp onPlayTrack={handlePlaySpecificTrack} />
            )}
            {tabId === 'playlists' && (
              <PlaylistsApp
                currentTrackIndex={currentTrackIndex}
                isPlaying={isPlaying}
                onPlayTrack={handlePlaySpecificTrack}
                onPlayRandom={handlePlayRandomTrack}
                onTogglePlay={handleTogglePlay}
                onStopPlay={handleStopPlay}
              />
            )}
            {tabId === 'follow-us' && <FollowUsApp />}
            {tabId === 'community' && <CommunityPassApp />}
          </RetroWindowShell>
        ))}
        </div>
      </main>

      {/* 5. Compact Bottom Dock Bar using GitHub UI Component: Tabs below.svg (5 icons visible at all times, scrollable with working side buttons) */}
      <footer className="relative w-full max-w-[420px] md:max-w-[460px] lg:max-w-[485px] px-2 sm:px-0 pt-1 pb-1.5 md:pb-2 shrink-0">
        <nav
          className="relative w-full select-none"
          aria-label="Sonic Verse Bottom Dock Navigation"
        >
          {/* GitHub UI Component: Tabs below rectangle + blue buttons layered at z-10 */}
          <img
            src="/assets/tabs-below.png"
            alt=""
            className="relative z-10 w-full h-auto block pointer-events-none drop-shadow-[0_10px_25px_rgba(0,0,0,0.55)]"
          />

          {/* Working Left Side Button ◄ (z-10) */}
          <button
            type="button"
            onClick={() => handleScrollDock(-1)}
            title="Scroll Dock Left"
            className="absolute z-10 left-[2.1%] top-[9.6%] w-[4.5%] h-[75.5%] flex items-center justify-center cursor-pointer hover:brightness-95 active:scale-95 transition"
            aria-label="Scroll Dock Left"
          >
            <svg viewBox="0 0 12 14" className="w-[7px] sm:w-[8px] h-auto fill-[#0d0d0d]">
              <polygon points="10,1 2,7 10,13" />
            </svg>
          </button>

          {/* Scrollable Dock Viewport: 5 Icons Visible at All Times (z-10, locked/non-draggable buttons) */}
          <div
            ref={dockScrollRef}
            style={{ scrollbarWidth: 'none' }}
            className="absolute z-10 left-[9.5%] right-[9.5%] top-[11%] bottom-[15%] flex overflow-x-auto snap-x snap-mandatory scroll-smooth items-end [&::-webkit-scrollbar]:hidden"
          >
            {DOCK_TABS.map((tab) => {
              const isActive =
                (tab.id === 'home' && activeApp === null) ||
                activeApp === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() =>
                    handleOpenApp(tab.id === 'home' ? null : tab.id)
                  }
                  className={`w-1/5 shrink-0 snap-start relative group h-full flex flex-col items-center justify-between py-0.5 rounded-[6px] transition cursor-pointer ${
                    isActive
                      ? 'bg-black/[0.06]'
                      : 'hover:bg-black/[0.04]'
                  }`}
                >
                  <div className="flex-1 flex items-center justify-center pointer-events-none">
                    <img
                      src={tab.icon}
                      alt={tab.label}
                      draggable={false}
                      className={`${tab.iconClass} object-contain block group-hover:-translate-y-0.5 transition-transform`}
                    />
                  </div>
                  <span className="text-[10px] sm:text-[11px] font-normal text-[#0d0d0d] leading-none tracking-tight whitespace-nowrap pointer-events-none">
                    {tab.label}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Working Right Side Button ► (z-10) */}
          <button
            type="button"
            onClick={() => handleScrollDock(1)}
            title="Scroll Dock Right"
            className="absolute z-10 left-[93.2%] top-[9.6%] w-[4.5%] h-[75.5%] flex items-center justify-center cursor-pointer hover:brightness-95 active:scale-95 transition"
            aria-label="Scroll Dock Right"
          >
            <svg viewBox="0 0 12 14" className="w-[7px] sm:w-[8px] h-auto fill-[#0d0d0d]">
              <polygon points="2,1 10,7 2,13" />
            </svg>
          </button>
        </nav>
      </footer>
    </div>
  );
}

export default App;
