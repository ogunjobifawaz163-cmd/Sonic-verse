export interface MagArticle {
  id: string;
  issue: string;
  category: 'INTERVIEW' | 'MIXTAPE' | 'FEATURE' | 'OPINION' | 'CULTURE' | 'LIST';
  title: string;
  subtitle: string;
  author: string;
  date: string;
  readTime: string;
  image: string;
  content: string[];
  featuredTrackIndex: number;
}

export interface RecordWallNote {
  id: string;
  username: string;
  timestamp: string;
  message: string;
  color: string;
  rotation: number;
  likes: number;
  liked?: boolean;
  trackTag?: string;
}

export interface SonicEvent {
  id: string;
  title: string;
  date: string;
  dayOfMonth: number;
  time: string;
  location: string;
  status: 'UPCOMING' | 'ARCHIVE';
  attendees: number;
  description: string;
  lineup: string[];
  flyerImage?: string;
  ticketUrl?: string;
  ticketPrice?: string;
  reelUrl?: string;
  reelEmbedUrl?: string;
  archiveTrackIndex?: number;
}

export interface SonicMixtape {
  id: string;
  title: string;
  curator: string;
  format: 'CD-R 700MB' | 'CHROME CASSETTE' | '180G VINYL';
  coverIcon: string;
  vibe: string;
  trackCount: number;
  duration: string;
  trackIndex: number;
  tracks: { title: string; artist: string; length: string }[];
}

export const MAG_ARTICLES: MagArticle[] = [
  {
    id: 'mag-1',
    issue: 'ISSUE #44',
    category: 'FEATURE',
    title: 'THE RETURN OF CHROME & TACTILE SOUND: WHY PHYSICAL MEDIA NEVER DIED',
    subtitle: 'Inside the underground revival of custom CD-Rs, transparent cassettes, and retro music operating systems.',
    author: 'FAWAZ O. // EDITORIAL',
    date: 'NOV 14, 2026',
    readTime: '4 MIN READ',
    image: '/assets/hero-dj.jpg',
    featuredTrackIndex: 0,
    content: [
      'We live in an era of infinite algorithmic streams, yet midnight thinkers and bedroom producers are trading CDRs, dubbing chrome cassettes, and building digital spaces that feel like physical rooms again.',
      'Sonic Verse was born from a simple question: what if a music website felt like your favorite late-90s desktop combined with a community record store bulletin board?',
      'From Lagos to London, Tokyo to Berlin, collectives are pressing limited-run 50-copy mini-CDs and hosting intimate listening sessions where phones are checked at the door and the turntables take center stage.',
    ],
  },
  {
    id: 'mag-2',
    issue: 'ISSUE #44',
    category: 'INTERVIEW',
    title: 'DJ SILVER ON SCULPTING 160BPM LIQUID BREAKBEATS AT 3AM',
    subtitle: 'The enigmatic producer breaks down hardware samplers, blue-room club acoustics, and the Song of the Day.',
    author: 'SONIC MAG STAFF',
    date: 'NOV 12, 2026',
    readTime: '6 MIN READ',
    image: '/assets/extras/article-1.png',
    featuredTrackIndex: 1,
    content: [
      '"When you strip away the visual noise of modern social feeds, you start hearing the space between the snare hits again," DJ Silver tells Sonic Mag from a dimly lit studio stacked with Akai samplers.',
      'His latest dubplate, "CHROME SURFER (2AM DUB)", was recorded in a single take on two modified turntables and an analog delay unit.',
      'Listen to the full stems directly in the Sonic Verse Song of the Day player and leave your rating on the Record Wall.',
    ],
  },
  {
    id: 'mag-3',
    issue: 'ISSUE #43',
    category: 'CULTURE',
    title: 'ANATOMY OF THE 2AM LISTENER: WHY LYRICS HIT DIFFERENT AFTER MIDNIGHT',
    subtitle: 'Psychoacoustics, nocturnal solitude, and the albums that rewire our brains in the quiet hours.',
    author: 'MIRA V.',
    date: 'NOV 09, 2026',
    readTime: '5 MIN READ',
    image: '/assets/extras/article-2.png',
    featuredTrackIndex: 3,
    content: [
      'Ask anyone on the Sonic Verse Record Wall when they discovered the album that changed their life, and eight times out of ten the answer involves headphones after 1:30 AM.',
      'In the absence of daylight distractions, stereo panning feels wider, sub-bass feels warmer, and vocal harmonies speak directly to memory.',
    ],
  },
  {
    id: 'mag-4',
    issue: 'ISSUE #43',
    category: 'MIXTAPE',
    title: 'SUMMER IN LAGOS // HEAVY ROTATION FIELD RECORDINGS & SYNTHS',
    subtitle: 'A 45-minute continuous tape blending warm Rhodes chords, coastal rain, and percussive bass.',
    author: 'KORA & TIDE',
    date: 'NOV 04, 2026',
    readTime: '3 MIN READ',
    image: '/assets/extras/article-3.png',
    featuredTrackIndex: 2,
    content: [
      'Recorded between Victoria Island and Yaba, this mixtape captures the humid neon glow of late-night traffic and rooftop speakers.',
      'Hit play on Track 03 in the Sonic Verse player to stream the lead cut "LAGOS NIGHT DRIVE".',
    ],
  },
  {
    id: 'mag-5',
    issue: 'ISSUE #42',
    category: 'OPINION',
    title: 'CONSPIRACY THEORY: THE BEST SONGS ARE NEVER THE POPULAR ONES',
    subtitle: 'Why B-sides, Japanese bonus tracks, and unreleased SoundCloud demos hold the real magic.',
    author: 'ZERO_COOL',
    date: 'OCT 29, 2026',
    readTime: '4 MIN READ',
    image: '/assets/extras/vinyl.png',
    featuredTrackIndex: 4,
    content: [
      'When an artist makes a lead single, they are negotiating with expectations. When they make Track 9 or a hidden bonus cut, they are speaking purely to themselves.',
      'That is why Sonic DNA matches you with deep cuts rather than chart toppers.',
    ],
  },
];

export const INITIAL_RECORD_WALL_NOTES: RecordWallNote[] = [
  {
    id: 'note-1',
    username: '@nyx_audio',
    timestamp: '2m ago',
    message: 'who put me on this song?? thank you! been looping the Song of the Day for an hour straight.',
    color: '#FFF9D2',
    rotation: -1.8,
    likes: 42,
    trackTag: 'CHROME SURFER',
  },
  {
    id: 'note-2',
    username: '@midnight_drifter',
    timestamp: '14m ago',
    message: 'any similar songs to this one? vibey, calm, late night type.',
    color: '#E6F3FF',
    rotation: 1.5,
    likes: 29,
    trackTag: '2AM THOUGHTS',
  },
  {
    id: 'note-3',
    username: '@ blonded_99',
    timestamp: '31m ago',
    message: 'hot take: frank ocean > everything',
    color: '#FFE9EE',
    rotation: -1.2,
    likes: 94,
  },
  {
    id: 'note-4',
    username: '@kora_wav',
    timestamp: '1h ago',
    message: "new album tomorrow. who's excited?",
    color: '#E8FBE8',
    rotation: 2.1,
    likes: 51,
  },
  {
    id: 'note-5',
    username: '@echo_chamber',
    timestamp: '2h ago',
    message: 'lyrics that hit different at 2am >>>',
    color: '#F2EAFF',
    rotation: -2.2,
    likes: 77,
  },
  {
    id: 'note-6',
    username: '@vinyl_ghost',
    timestamp: '3h ago',
    message: 'what album changed your life? drop it below so i can queue it tonight.',
    color: '#FFF2E2',
    rotation: 1.1,
    likes: 63,
  },
  {
    id: 'note-7',
    username: '@sub_zero',
    timestamp: '5h ago',
    message: 'conspiracy theory: the best songs are never the popular ones.',
    color: '#FFF9D2',
    rotation: -1.4,
    likes: 118,
  },
];

export const SONIC_EVENTS: SonicEvent[] = [
  {
    id: 'evt-svhouse',
    title: 'HOUSE CHORES with COZY CTRL',
    date: 'Sun, 15 Nov 2026',
    dayOfMonth: 15,
    time: '4:00 pm – 10:00 pm WAT',
    location: 'BLXCK LAGOS, SABO YABA',
    status: 'UPCOMING',
    attendees: 412,
    description:
      'It’s a special house music rave with Cozy Ctrl and also a MOTION SICKNESS: Vol 1 Listening party',
    lineup: [
      'Normal Event • Music',
      'COZY CTRL',
      'MOTION SICKNESS: Vol 1 Listening Party',
      'HOUSE REP: ₦0 (Sold out)',
      'HOUSE CAPTAIN: ₦3,000',
    ],
    flyerImage: '/assets/svhouse-flyer.jpg',
    ticketPrice: '₦3,000',
    ticketUrl:
      'https://popouttickets.com/events/svhouse?utm_source=ig&utm_medium=social&utm_content=link_in_bio&fbclid=PAdGRleAVlgVpleHRuA2FlbQExAHBkb2YCZmRpZBZRI4-CPcGiCB_uuk17qmhN48azsyLtc3J0YwZhcHBfaWQPMTI0MDI0NTc0Mjg3NDE0AAGnQqMAhtAuHdkY4fi-yTV8q9e5VZo6lljkpm9cZt02V0roSzh7ocd_QbyM5iQ_aem_xabOauJPxvUo5mIhUu-eHA',
    archiveTrackIndex: 0,
  },
  {
    id: 'evt-ig-reel',
    title: 'SONIC VERSE ARCHIVE // INSTAGRAM REEL RECAP',
    date: 'PAST ARCHIVE',
    dayOfMonth: 1,
    time: 'INSTAGRAM REEL',
    location: 'LAGOS // SONIC VERSE COMMUNITY',
    status: 'ARCHIVE',
    attendees: 580,
    description:
      'Watch the official Sonic Verse event archive reel and community recap on Instagram.',
    lineup: ['SONIC VERSE', 'COMMUNITY ARCHIVE', 'INSTAGRAM REEL'],
    reelUrl: 'https://www.instagram.com/reel/DeYrCxyNOFO/?mdxt=d2xkNDVsMHc2aWl3',
    reelEmbedUrl: 'https://www.instagram.com/reel/DeYrCxyNOFO/embed',
    archiveTrackIndex: 0,
  },
];

export const SONIC_MIXTAPES: SonicMixtape[] = [
  {
    id: 'mix-1',
    title: 'LATE NIGHT DRIVES',
    curator: 'SONIC VERSE CORE',
    format: 'CD-R 700MB',
    coverIcon: '/assets/icon-cd-v2.svg',
    vibe: 'Neon highways, 132 BPM breakbeats & warm sub-bass',
    trackCount: 5,
    duration: '19:18',
    trackIndex: 0,
    tracks: [
      { title: 'CHROME SURFER (2AM DUB)', artist: 'DJ SILVER', length: '03:44' },
      { title: 'LIQUID MERCURY 160', artist: 'ATMOS-99', length: '04:12' },
      { title: 'LAGOS NIGHT DRIVE', artist: 'AERO & KORA', length: '03:58' },
      { title: 'RECORD WALL MEMORIES', artist: 'MIDNIGHT THINKER', length: '03:19' },
      { title: 'HOLOGRAM TURNTABLES', artist: 'DREX-04', length: '04:05' },
    ],
  },
  {
    id: 'mix-2',
    title: '2AM THOUGHTS',
    curator: 'MIDNIGHT THINKERS',
    format: 'CHROME CASSETTE',
    coverIcon: '/assets/extras/cassette.png',
    vibe: 'Weightless ambient pads, tape hiss & introspective chords',
    trackCount: 4,
    duration: '15:40',
    trackIndex: 3,
    tracks: [
      { title: 'RECORD WALL MEMORIES', artist: 'MIDNIGHT THINKER', length: '03:19' },
      { title: 'VELVET STATIC', artist: 'MIRA V.', length: '04:02' },
      { title: 'CEILING FAN REVERB', artist: 'SUB ZERO', length: '04:15' },
      { title: 'BLUE GRID LULLABY', artist: 'DJ SILVER', length: '04:04' },
    ],
  },
  {
    id: 'mix-3',
    title: 'SUMMER IN LAGOS',
    curator: 'AERO & KORA',
    format: '180G VINYL',
    coverIcon: '/assets/extras/vinyl.png',
    vibe: 'Deep Afro-electronic grooves, Rhodes keys & coastal percussion',
    trackCount: 4,
    duration: '16:22',
    trackIndex: 2,
    tracks: [
      { title: 'LAGOS NIGHT DRIVE', artist: 'AERO & KORA', length: '03:58' },
      { title: 'THIRD MAINLAND SYNTH', artist: 'KORA_WAV', length: '04:10' },
      { title: 'PALM WINE DUBPLATE', artist: 'EKO SOUND', length: '03:50' },
      { title: 'ATLANTIC HORIZON', artist: 'AERO 99', length: '04:24' },
    ],
  },
  {
    id: 'mix-4',
    title: 'HEAVY ROTATION // CLUB',
    curator: 'DJ SILVER',
    format: 'CD-R 700MB',
    coverIcon: '/assets/icon-cd-v2.svg',
    vibe: 'High-voltage 156 BPM atmospheric jungle & Detroit electro',
    trackCount: 4,
    duration: '16:55',
    trackIndex: 1,
    tracks: [
      { title: 'LIQUID MERCURY 160', artist: 'ATMOS-99', length: '04:12' },
      { title: 'HOLOGRAM TURNTABLES', artist: 'DREX-04', length: '04:05' },
      { title: 'CYBERCHROME VIP', artist: 'DJ SILVER', length: '04:30' },
      { title: 'SUBWOOFER TEST 2000', artist: 'ZERO_COOL', length: '04:08' },
    ],
  },
];

export interface QuizQuestion {
  id: string;
  question: string;
  options: { label: string; tag: string; desc: string }[];
}

export const DNA_QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1',
    question: '01 // WHERE ARE YOU LISTENING RIGHT NOW?',
    options: [
      { label: 'Bedroom at 2AM', tag: 'nocturnal', desc: 'Headphones on, ceiling staring' },
      { label: 'Night Drive', tag: 'drive', desc: 'Empty highway, sodium streetlights' },
      { label: 'Underground Club', tag: 'club', desc: 'Near the left subwoofer stack' },
      { label: 'Beach / Rooftop', tag: 'warm', desc: 'Warm breeze & horizon glow' },
    ],
  },
  {
    id: 'q2',
    question: '02 // WHAT ARE YOU FEELING?',
    options: [
      { label: 'Nostalgic', tag: 'nocturnal', desc: 'Missing a year you never lived in' },
      { label: 'Euphoric', tag: 'warm', desc: 'Weightless, ready to float' },
      { label: 'Melancholic', tag: 'drive', desc: 'Deep chords & rain on glass' },
      { label: 'Cybernetic / Unhinged', tag: 'club', desc: '160 BPM breakbeats & chrome' },
    ],
  },
  {
    id: 'q3',
    question: '03 // PICK YOUR PHYSICAL ARTIFACT:',
    options: [
      { label: 'Silver CD-R (700MB)', tag: 'club', desc: 'Sharpie tracklist, jewel case' },
      { label: 'Clear Chrome Cassette', tag: 'nocturnal', desc: 'Warm analog tape saturation' },
      { label: '180g Heavy Vinyl', tag: 'warm', desc: 'Tactile sleeve & needle crackle' },
      { label: 'Blue MiniDisc', tag: 'drive', desc: 'Pocket-sized futuristic precision' },
    ],
  },
];

export interface DnaProfile {
  title: string;
  code: string;
  summary: string;
  stats: { label: string; value: number }[];
  recommendedMixtapeId: string;
  recommendedTrackIndex: number;
}

export const DNA_PROFILES: Record<string, DnaProfile> = {
  nocturnal: {
    title: 'MIDNIGHT ANALOG DAYDREAMER',
    code: 'DNA-SEQ // 02:00-AM',
    summary: 'Your soul sounds like warm tape delay, half-remembered vocal samples, and deep sub-bass humming through closed-back headphones.',
    stats: [
      { label: 'NOCTURNAL RESONANCE', value: 96 },
      { label: 'ANALOG WARMTH', value: 89 },
      { label: 'BASS DEPTH', value: 84 },
    ],
    recommendedMixtapeId: 'mix-2',
    recommendedTrackIndex: 3,
  },
  drive: {
    title: 'NEON HIGHWAY NAVIGATOR',
    code: 'DNA-SEQ // 132-BPM',
    summary: 'Your soul sounds like chrome synths reflecting off wet asphalt, rolling breakbeats, and panoramic stereo arpeggios.',
    stats: [
      { label: 'VELOCITY INDEX', value: 94 },
      { label: 'SYNTH CHROME', value: 92 },
      { label: 'LATE-NIGHT FOCUS', value: 88 },
    ],
    recommendedMixtapeId: 'mix-1',
    recommendedTrackIndex: 0,
  },
  club: {
    title: 'CYBERCHROME BREAKBEAT ARCHITECT',
    code: 'DNA-SEQ // 160-JGL',
    summary: 'Your soul sounds like chopped Amen breaks, futuristic turntablism, and low-end frequencies that rattle the ribs.',
    stats: [
      { label: 'BREAKBEAT COMPLEXITY', value: 98 },
      { label: 'SUB-BASS PRESSURE', value: 95 },
      { label: 'FUTURISM', value: 91 },
    ],
    recommendedMixtapeId: 'mix-4',
    recommendedTrackIndex: 1,
  },
  warm: {
    title: 'COASTAL SYNTH & VINYL SELECTOR',
    code: 'DNA-SEQ // LAGOS-99',
    summary: 'Your soul sounds like sun-drenched Rhodes chords, polyrhythmic percussion, and rare grooves spun on warm wax.',
    stats: [
      { label: 'HARMONIC SOUL', value: 95 },
      { label: 'RHYTHMIC SWING', value: 93 },
      { label: 'CRATE DIGGER', value: 90 },
    ],
    recommendedMixtapeId: 'mix-3',
    recommendedTrackIndex: 2,
  },
};
