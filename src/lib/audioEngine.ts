// Sonic Verse Audio Engine — Plays real tracks from Sonic Verse Spotify Playlists (with Web Audio fallback)

export interface SonicTrack {
  id: string;
  title: string;
  artist: string;
  bpm: number;
  genre: string;
  duration: string;
  playlistName: string;
  playlistId: string;
  previewUrl: string;
  spotifyUrl: string;
  rootFreq: number;
  scale: number[];
  pattern: number[];
  bassPattern: number[];
}

export const SONIC_TRACKS: SonicTrack[] = [
  {
    id: '0Y4r9ZSrcImr6HcLAGY51R',
    title: 'Moët',
    artist: 'dndSection',
    bpm: 122,
    genre: 'Afro house SV',
    duration: '0:30',
    playlistName: 'Afro house SV',
    playlistId: '0ciAiKRICn9Ehy2GxoUgK8',
    previewUrl: 'https://p.scdn.co/mp3-preview/49377a9f52482d0a515f76eabbda78b90e53ea03',
    spotifyUrl: 'https://open.spotify.com/track/0Y4r9ZSrcImr6HcLAGY51R',
    rootFreq: 110,
    scale: [0, 3, 5, 7, 10, 12, 15],
    pattern: [0, 3, 5, 6, 4, 3, 1, 5],
    bassPattern: [0, 0, 3, 3, 5, 5, 2, 1],
  },
  {
    id: '6ZjGkJDonHgB9Z7Kzwj962',
    title: 'Moving - Francis Mercier Remix',
    artist: 'OMAH LAY, Francis Mercier',
    bpm: 124,
    genre: 'Afro house SV',
    duration: '0:30',
    playlistName: 'Afro house SV',
    playlistId: '0ciAiKRICn9Ehy2GxoUgK8',
    previewUrl: 'https://p.scdn.co/mp3-preview/e5aa0ff8fd779306b8fbddda8d62a3973d6b387e',
    spotifyUrl: 'https://open.spotify.com/track/6ZjGkJDonHgB9Z7Kzwj962',
    rootFreq: 98,
    scale: [0, 2, 3, 7, 8, 12, 14],
    pattern: [5, 4, 2, 0, 3, 5, 6, 4],
    bassPattern: [0, 0, 4, 4, 2, 2, 3, 3],
  },
  {
    id: '47hsUYxvbTlBAN3sP9dEOd',
    title: 'Love Me JeJe',
    artist: 'Tems',
    bpm: 114,
    genre: 'Independence Day SV 🇳🇬',
    duration: '0:30',
    playlistName: 'Independence Day SONIC VERSE 🇳🇬',
    playlistId: '3DPNPbi8YJGb5n8PsQ7Tgg',
    previewUrl: 'https://p.scdn.co/mp3-preview/e265dc92d3de0aacac1c5149c53985f054f08062',
    spotifyUrl: 'https://open.spotify.com/track/47hsUYxvbTlBAN3sP9dEOd',
    rootFreq: 116.54,
    scale: [0, 3, 5, 7, 9, 12, 15],
    pattern: [0, 2, 4, 5, 3, 1, 4, 2],
    bassPattern: [0, 2, 0, 3, 1, 1, 4, 2],
  },
  {
    id: '6AtTuFf3UXFFaCVglNwCGw',
    title: 'IKEBE 3000',
    artist: 'Blaqbonez, Asake',
    bpm: 118,
    genre: 'Blaqbonez SV',
    duration: '0:30',
    playlistName: 'Blaqbonez SV',
    playlistId: '6nJNoGXeDFKvTyIPttZdND',
    previewUrl: 'https://p.scdn.co/mp3-preview/a6909e62a962608ae00943f9cb906d929eb53c31',
    spotifyUrl: 'https://open.spotify.com/track/6AtTuFf3UXFFaCVglNwCGw',
    rootFreq: 87.31,
    scale: [0, 4, 7, 11, 12, 16, 19],
    pattern: [0, 1, 2, 3, 4, 3, 2, 1],
    bassPattern: [0, 0, 2, 2, 1, 1, 3, 3],
  },
  {
    id: '3cgxTwOpyqPgQbqcF41Xjw',
    title: 'Another Story (feat. M.anifest)',
    artist: 'Burna Boy, M.anifest',
    bpm: 102,
    genre: 'Another Story',
    duration: '0:30',
    playlistName: 'Another Story (feat. M.anifest)',
    playlistId: '2otK8kbRNEoUAgACu8wt3A',
    previewUrl: 'https://p.scdn.co/mp3-preview/49df15753af1661d535ec0faf78076536dbc339d',
    spotifyUrl: 'https://open.spotify.com/track/3cgxTwOpyqPgQbqcF41Xjw',
    rootFreq: 103.83,
    scale: [0, 3, 6, 7, 10, 12, 15],
    pattern: [6, 3, 0, 4, 5, 2, 1, 3],
    bassPattern: [0, 3, 0, 4, 0, 2, 1, 1],
  },
  {
    id: '1GO5njIVQqCwUkXXSFGoyJ',
    title: 'WICKED - BENSY REMIX',
    artist: 'SuperJazzClub, Bensy',
    bpm: 125,
    genre: 'Afro house SV',
    duration: '0:30',
    playlistName: 'Afro house SV',
    playlistId: '0ciAiKRICn9Ehy2GxoUgK8',
    previewUrl: 'https://p.scdn.co/mp3-preview/cd288050df7663449e6fe259e1c1fddf4d4393f0',
    spotifyUrl: 'https://open.spotify.com/track/1GO5njIVQqCwUkXXSFGoyJ',
    rootFreq: 110,
    scale: [0, 3, 5, 7, 10, 12, 15],
    pattern: [0, 3, 5, 6, 4, 3, 1, 5],
    bassPattern: [0, 0, 3, 3, 5, 5, 2, 1],
  },
  {
    id: '75T8S8gWkehx2iLOB3LMhT',
    title: 'Carry',
    artist: 'Rema',
    bpm: 116,
    genre: 'Independence Day SV 🇳🇬',
    duration: '0:30',
    playlistName: 'Independence Day SONIC VERSE 🇳🇬',
    playlistId: '3DPNPbi8YJGb5n8PsQ7Tgg',
    previewUrl: 'https://p.scdn.co/mp3-preview/9431707ab08d4ae83e2cc6f750287006a1d7b3a0',
    spotifyUrl: 'https://open.spotify.com/track/75T8S8gWkehx2iLOB3LMhT',
    rootFreq: 98,
    scale: [0, 2, 3, 7, 8, 12, 14],
    pattern: [5, 4, 2, 0, 3, 5, 6, 4],
    bassPattern: [0, 0, 4, 4, 2, 2, 3, 3],
  },
  {
    id: '0eZCDeswlheOHsgJtZE5BX',
    title: 'Deliberate Work',
    artist: 'BNXN',
    bpm: 112,
    genre: 'Blaqbonez SV',
    duration: '0:30',
    playlistName: 'Blaqbonez SV',
    playlistId: '6nJNoGXeDFKvTyIPttZdND',
    previewUrl: 'https://p.scdn.co/mp3-preview/55b8e72a73d4730519730315b4a07b40275f8459',
    spotifyUrl: 'https://open.spotify.com/track/0eZCDeswlheOHsgJtZE5BX',
    rootFreq: 116.54,
    scale: [0, 3, 5, 7, 9, 12, 15],
    pattern: [0, 2, 4, 5, 3, 1, 4, 2],
    bassPattern: [0, 2, 0, 3, 1, 1, 4, 2],
  },
  {
    id: '11WdecfJCcfcbI9TMqUmfF',
    title: 'Hotline Bling',
    artist: 'Dance Fruits Music',
    bpm: 126,
    genre: 'Sing along house',
    duration: '0:30',
    playlistName: 'Sing along house',
    playlistId: '5kuQpR0rDsZmz5FY3Nsp3Z',
    previewUrl: 'https://p.scdn.co/mp3-preview/4d202e22d0b00624d68be89a23bcde31884c158e',
    spotifyUrl: 'https://open.spotify.com/track/11WdecfJCcfcbI9TMqUmfF',
    rootFreq: 110,
    scale: [0, 3, 5, 7, 10, 12, 15],
    pattern: [0, 3, 5, 6, 4, 3, 1, 5],
    bassPattern: [0, 0, 3, 3, 5, 5, 2, 1],
  },
  {
    id: '59rJa8jUCy0wJQtUmggDK0',
    title: 'Injabulo',
    artist: 'Juls, Baby S.O.N',
    bpm: 115,
    genre: 'Jazz',
    duration: '0:30',
    playlistName: 'Jazz',
    playlistId: '14rYuB617vmoajJwJor7ZP',
    previewUrl: 'https://p.scdn.co/mp3-preview/768e14402b8c42db9cca93f493a26ce76c2d1123',
    spotifyUrl: 'https://open.spotify.com/track/59rJa8jUCy0wJQtUmggDK0',
    rootFreq: 87.31,
    scale: [0, 4, 7, 11, 12, 16, 19],
    pattern: [0, 1, 2, 3, 4, 3, 2, 1],
    bassPattern: [0, 0, 2, 2, 1, 1, 3, 3],
  },
  {
    id: '3fGdbjANHhuAhNo0f4POgw',
    title: 'Slow (feat. Anaïs Cardot)',
    artist: 'Wizkid, Anaïs Cardot',
    bpm: 96,
    genre: 'velvety',
    duration: '0:30',
    playlistName: 'velvety',
    playlistId: '31ffXSve2kbOc0hRtEwy8j',
    previewUrl: 'https://p.scdn.co/mp3-preview/89b7582a420a91f62cc9e8a48ada84ebd96aa2e2',
    spotifyUrl: 'https://open.spotify.com/track/3fGdbjANHhuAhNo0f4POgw',
    rootFreq: 103.83,
    scale: [0, 3, 6, 7, 10, 12, 15],
    pattern: [6, 3, 0, 4, 5, 2, 1, 3],
    bassPattern: [0, 3, 0, 4, 0, 2, 1, 1],
  },
  {
    id: '3cuUZnjDwk4cUJCFinYbAC',
    title: 'Free Fall (feat. J. Cole)',
    artist: 'Tems, J. Cole',
    bpm: 92,
    genre: 'velvety',
    duration: '0:30',
    playlistName: 'velvety',
    playlistId: '31ffXSve2kbOc0hRtEwy8j',
    previewUrl: 'https://p.scdn.co/mp3-preview/dfaa062ade59ed6277ae30ee8f67c2d03f5f3811',
    spotifyUrl: 'https://open.spotify.com/track/3cuUZnjDwk4cUJCFinYbAC',
    rootFreq: 98,
    scale: [0, 2, 3, 7, 8, 12, 14],
    pattern: [5, 4, 2, 0, 3, 5, 6, 4],
    bassPattern: [0, 0, 4, 4, 2, 2, 3, 3],
  },
  {
    id: '03eo7njiwkkNVjQSzZqFf7',
    title: 'Urban Jazz',
    artist: 'IAMDDB',
    bpm: 95,
    genre: 'sky',
    duration: '0:30',
    playlistName: 'sky',
    playlistId: '0tlFCMRKSUPyGlhBmWWw1f',
    previewUrl: 'https://p.scdn.co/mp3-preview/ff9cd927e844c728437ae257357d9ae914739292',
    spotifyUrl: 'https://open.spotify.com/track/03eo7njiwkkNVjQSzZqFf7',
    rootFreq: 110,
    scale: [0, 3, 5, 7, 10, 12, 15],
    pattern: [0, 3, 5, 6, 4, 3, 1, 5],
    bassPattern: [0, 0, 3, 3, 5, 5, 2, 1],
  },
  {
    id: '6WkVbo4Qkujo7UPHJOmOWY',
    title: 'Superpowers',
    artist: 'Daniel Caesar',
    bpm: 90,
    genre: '⭐️⭐️',
    duration: '0:30',
    playlistName: '⭐️⭐️',
    playlistId: '6jIph8POO2G0cII1El9kQr',
    previewUrl: 'https://p.scdn.co/mp3-preview/33c4b7ce820311cdd299d86bbfeb7b688cefe529',
    spotifyUrl: 'https://open.spotify.com/track/6WkVbo4Qkujo7UPHJOmOWY',
    rootFreq: 87.31,
    scale: [0, 4, 7, 11, 12, 16, 19],
    pattern: [0, 1, 2, 3, 4, 3, 2, 1],
    bassPattern: [0, 0, 2, 2, 1, 1, 3, 3],
  },
  {
    id: '3Lty2YgO8rYeaZyiCrLedq',
    title: 'CAN JUICE',
    artist: 'Victony',
    bpm: 116,
    genre: '⭐️⭐️',
    duration: '0:30',
    playlistName: '⭐️⭐️',
    playlistId: '6jIph8POO2G0cII1El9kQr',
    previewUrl: 'https://p.scdn.co/mp3-preview/eb4ea6bb1682fe27b72808c3cdcb60252deaf733',
    spotifyUrl: 'https://open.spotify.com/track/3Lty2YgO8rYeaZyiCrLedq',
    rootFreq: 116.54,
    scale: [0, 3, 5, 7, 9, 12, 15],
    pattern: [0, 2, 4, 5, 3, 1, 4, 2],
    bassPattern: [0, 2, 0, 3, 1, 1, 4, 2],
  },
];

class SonicAudioEngine {
  private ctx: AudioContext | null = null;
  private audioEl: HTMLAudioElement | null = null;
  private isPlaying = false;
  private stepTimer: number | null = null;
  private currentStep = 0;
  private currentTrackIndex = 0;
  private masterGain: GainNode | null = null;
  private volume = 0.65;

  private ensureContext() {
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.3;
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  public playClickSound(pitch = 680) {
    try {
      this.ensureContext();
      if (!this.ctx || !this.masterGain) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'square';
      osc.frequency.setValueAtTime(pitch, this.ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(
        pitch * 0.5,
        this.ctx.currentTime + 0.045
      );

      gain.gain.setValueAtTime(0.06, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(
        0.001,
        this.ctx.currentTime + 0.045
      );

      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start();
      osc.stop(this.ctx.currentTime + 0.05);
    } catch {
      // Ignore audio errors if blocked by autoplay policy
    }
  }

  private stopSynthFallback() {
    if (this.stepTimer) {
      window.clearInterval(this.stepTimer);
      this.stepTimer = null;
    }
  }

  private startSynthFallback() {
    this.ensureContext();
    this.stopSynthFallback();
    const track = SONIC_TRACKS[this.currentTrackIndex];
    const stepMs = (60 / track.bpm / 2) * 1000;
    this.stepTimer = window.setInterval(() => {
      if (!this.ctx || !this.masterGain) return;
      const stepIdx = this.currentStep % 8;
      const now = this.ctx.currentTime;
      const semitone =
        track.scale[track.pattern[stepIdx] % track.scale.length];
      const freq = track.rootFreq * Math.pow(2, semitone / 12);
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start(now);
      osc.stop(now + 0.17);
      this.currentStep++;
    }, stepMs);
  }

  public start(trackIndex?: number) {
    if (typeof trackIndex === 'number') {
      this.currentTrackIndex =
        (trackIndex + SONIC_TRACKS.length) % SONIC_TRACKS.length;
    }
    this.stopSynthFallback();
    const track = SONIC_TRACKS[this.currentTrackIndex];

    if (!this.audioEl) {
      this.audioEl = new Audio();
      this.audioEl.crossOrigin = 'anonymous';
      this.audioEl.addEventListener('ended', () => {
        // Automatically advance to a random SV song when finished
        this.playRandom();
      });
    }

    this.audioEl.src = track.previewUrl;
    this.audioEl.volume = this.volume;
    this.isPlaying = true;
    this.audioEl.play().catch(() => {
      this.startSynthFallback();
    });
  }

  public stop() {
    this.isPlaying = false;
    this.stopSynthFallback();
    if (this.audioEl) {
      this.audioEl.pause();
    }
  }

  public toggle(): boolean {
    if (this.isPlaying) {
      this.stop();
    } else {
      this.start(this.currentTrackIndex);
    }
    return this.isPlaying;
  }

  public setTrack(index: number, autoPlay = true): SonicTrack {
    this.currentTrackIndex =
      (index + SONIC_TRACKS.length) % SONIC_TRACKS.length;
    this.currentStep = 0;
    if (this.isPlaying || autoPlay) {
      this.start(this.currentTrackIndex);
    }
    return SONIC_TRACKS[this.currentTrackIndex];
  }

  public playRandom(): { index: number; track: SonicTrack } {
    let nextIdx = Math.floor(Math.random() * SONIC_TRACKS.length);
    if (SONIC_TRACKS.length > 1 && nextIdx === this.currentTrackIndex) {
      nextIdx = (nextIdx + 1) % SONIC_TRACKS.length;
    }
    this.setTrack(nextIdx, true);
    return { index: nextIdx, track: SONIC_TRACKS[nextIdx] };
  }

  public setVolume(v: number) {
    this.volume = Math.max(0, Math.min(1, v));
    if (this.audioEl) {
      this.audioEl.volume = this.volume;
    }
  }

  public getState() {
    return {
      isPlaying: this.isPlaying,
      currentTrackIndex: this.currentTrackIndex,
      currentTrack: SONIC_TRACKS[this.currentTrackIndex],
      volume: this.volume,
    };
  }
}

export const sonicAudio = new SonicAudioEngine();
