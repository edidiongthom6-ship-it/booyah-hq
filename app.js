/* =========================================================
   BOOYAH HQ — Interactive Community Engine
   Live Chat · Level-Up Bots · V-Badge Verification · Leaderboard
   ========================================================= */
(() => {
  'use strict';

  const STORAGE_KEY = 'booyah_hq_state_v1';

  const AVATARS = [
    { id: 'sniper', src: 'assets/avatar-sniper.jpg', label: 'Sniper Ace' },
    { id: 'pro', src: 'assets/avatar-pro.jpg', label: 'Commander' },
    { id: 'striker', src: 'assets/avatar-striker.jpg', label: 'Striker' },
    { id: 'bot', src: 'assets/avatar-bot.jpg', label: 'Cyber Unit' },
  ];

  const REGION_STATS = {
    AFR: { online: 1482, verified: 6 },
    IND: { online: 4920, verified: 14 },
    LATAM: { online: 3180, verified: 11 },
    SEA: { online: 3845, verified: 12 },
    MENA: { online: 1960, verified: 8 },
    EU: { online: 1274, verified: 7 },
  };

  const CHANNELS = [
    { id: 'global-booyah', name: 'global-booyah', topic: 'Main lobby for squads, callouts, and match highlights.', locked: false },
    { id: 'rank-push', name: 'rank-push', topic: 'Find duo or squad teammates for BR & CS Ranked.', locked: false },
    { id: 'custom-rooms', name: 'custom-rooms', topic: 'Live scrims, 4v4 challenges & RoomHost Bot IDs.', locked: false },
    { id: 'v-badge-lounge', name: 'v-badge-lounge', topic: 'Exclusive partner channel for verified V-Badge players.', locked: true },
    { id: 'guild-recruit', name: 'guild-recruit', topic: 'Guild glory pushes, roster tryouts, and clan alliances.', locked: false },
  ];

  const VERIFIED_PLAYERS = [
    {
      id: 'kaze',
      ign: 'KazeFF_NG',
      uid: '2489104432',
      region: 'AFR',
      guild: 'Apex Lagos',
      tier: 'Official Partner',
      serial: 'VB-AFR-2026-0104',
      verifiedSince: 'Jan 2024',
      level: 74,
      xp: 18400,
      wins: 1420,
      headshot: 64.2,
      glory: 98400,
      kd: 4.82,
      followers: '410K YT',
      handle: '@KazeFF_NG',
      avatar: 'assets/avatar-sniper.jpg',
      status: 'online',
      activity: 'In CS Ranked',
      bio: 'West Africa Free Fire Partner & custom room host. Streaming nightly Heroic pushes and sniper breakdowns.',
    },
    {
      id: 'nova',
      ign: 'NovaValkyrie',
      uid: '1842907751',
      region: 'EU',
      guild: 'Obsidian Crown',
      tier: 'Esports Pro',
      serial: 'VB-EU-2026-0089',
      verifiedSince: 'Aug 2023',
      level: 78,
      xp: 22100,
      wins: 1890,
      headshot: 68.5,
      glory: 112500,
      kd: 5.44,
      followers: '285K TT',
      handle: '@NovaValkyrie',
      avatar: 'assets/avatar-striker.jpg',
      status: 'online',
      activity: 'Scrim Lobby',
      bio: 'Entry fragger and two-time regional Clash Squad finalist. Coaching high-sensitivity drag headshots.',
    },
    {
      id: 'raze',
      ign: 'RazeCommander',
      uid: '3091458820',
      region: 'IND',
      guild: 'Solar Vanguard',
      tier: 'Official Partner',
      serial: 'VB-IND-2026-0312',
      verifiedSince: 'Mar 2023',
      level: 81,
      xp: 24950,
      wins: 2340,
      headshot: 61.9,
      glory: 138000,
      kd: 4.95,
      followers: '1.2M YT',
      handle: '@RazeCommanderFF',
      avatar: 'assets/avatar-pro.jpg',
      status: 'online',
      activity: 'Streaming Live',
      bio: 'Official Partner Creator focusing on guild tournaments, patch breakdowns, and meta skill combos.',
    },
    {
      id: 'sombra',
      ign: 'SombraMX',
      uid: '4510293847',
      region: 'LATAM',
      guild: 'Fuego Norte',
      tier: 'Creator Gold',
      serial: 'VB-LAT-2026-0527',
      verifiedSince: 'Nov 2024',
      level: 69,
      xp: 14800,
      wins: 1105,
      headshot: 59.4,
      glory: 76200,
      kd: 4.18,
      followers: '190K IG',
      handle: '@SombraMX_FF',
      avatar: 'assets/avatar-sniper.jpg',
      status: 'away',
      activity: 'Reviewing Clips',
      bio: 'One-tap montage creator and weekend 4v4 Desert Eagle tournament organizer across LATAM servers.',
    },
    {
      id: 'zara',
      ign: 'ZaraRush',
      uid: '5190823411',
      region: 'MENA',
      guild: 'Dune Protocol',
      tier: 'Esports Pro',
      serial: 'VB-MNA-2026-0218',
      verifiedSince: 'Jun 2024',
      level: 72,
      xp: 16900,
      wins: 1318,
      headshot: 66.1,
      glory: 89400,
      kd: 5.12,
      followers: '340K TT',
      handle: '@ZaraRushFF',
      avatar: 'assets/avatar-striker.jpg',
      status: 'online',
      activity: 'Online',
      bio: 'AWM specialist & IGL for Dune Protocol. Known for late-zone gloo wall clutches.',
    },
    {
      id: 'kaito',
      ign: 'KaitoZero',
      uid: '6203948112',
      region: 'SEA',
      guild: 'Amber Syndicate',
      tier: 'Community Lead',
      serial: 'VB-SEA-2026-0440',
      verifiedSince: 'Feb 2025',
      level: 66,
      xp: 13200,
      wins: 980,
      headshot: 55.8,
      glory: 82900,
      kd: 3.92,
      followers: '95K YT',
      handle: '@KaitoZeroHQ',
      avatar: 'assets/avatar-pro.jpg',
      status: 'online',
      activity: 'Hosting Scrims',
      bio: 'Moderator and scrim coordinator helping emerging SEA squads enter community cups.',
    },
  ];

  const SQUAD_PLAYERS = [
    { id: 'tunde', ign: 'TundeClutch', uid: '7741209381', region: 'AFR', guild: 'Eko Titans', level: 54, xp: 9400, wins: 612, headshot: 49.5, glory: 44100, kd: 3.1, avatar: 'assets/avatar-sniper.jpg', status: 'online', activity: 'LF CS Squad' },
    { id: 'aria', ign: 'AriaOneTap', uid: '8120394851', region: 'IND', guild: 'Night Ember', level: 49, xp: 8100, wins: 520, headshot: 53.2, glory: 38200, kd: 2.95, avatar: 'assets/avatar-striker.jpg', status: 'online', activity: 'Training Grounds' },
    { id: 'dante', ign: 'DanteGloo', uid: '9021847123', region: 'LATAM', guild: 'Fuego Norte', level: 58, xp: 10900, wins: 745, headshot: 51.4, glory: 52300, kd: 3.35, avatar: 'assets/avatar-pro.jpg', status: 'away', activity: 'Idle' },
    { id: 'yusuf', ign: 'YusufSniper', uid: '6648291033', region: 'AFR', guild: 'Kano Wolves', level: 46, xp: 7300, wins: 438, headshot: 58.0, glory: 31500, kd: 3.22, avatar: 'assets/avatar-sniper.jpg', status: 'online', activity: 'In BR Ranked' },
  ];

  const BOT_DEFS = [
    {
      id: 'xp',
      name: 'BooyahXP Bot',
      role: 'PROGRESSION & STREAKS',
      desc: 'Runs community XP missions, tracks daily login streaks, and scales your account XP multiplier across chat and bots.',
      actionLabel: 'Run XP Mission (+65 XP)',
      upgradeBase: 140,
      xpReward: 65,
      coinReward: 35,
      icon: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" stroke-linejoin="round"/></svg>`,
    },
    {
      id: 'aim',
      name: 'AimDrill Bot',
      role: 'REFLEX & SENSITIVITY',
      desc: 'Launches an interactive 15-second headshot firing range to sharpen tap accuracy, test reaction time, and earn drill XP.',
      actionLabel: 'Launch Firing Drill',
      upgradeBase: 160,
      xpReward: 50,
      coinReward: 30,
      icon: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/><path d="M12 1v4M12 19v4M1 12h4M19 12h4"/></svg>`,
    },
    {
      id: 'room',
      name: 'RoomHost Bot',
      role: 'CUSTOM ROOMS & SCRIMS',
      desc: 'Generates custom room presets (Bermuda, Purgatory, Kalahari) with Room IDs & passwords and posts straight to #custom-rooms.',
      actionLabel: 'Host Custom Room',
      upgradeBase: 150,
      xpReward: 35,
      coinReward: 25,
      icon: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 9h10M7 13h6"/></svg>`,
    },
    {
      id: 'coach',
      name: 'GuildCoach Bot',
      role: 'META & GLORY TRACKER',
      desc: 'Audits your guild glory pace, ranks active skill combos, and delivers a quick tactical tip into your command log.',
      actionLabel: 'Run Strategy Scan (+40 XP)',
      upgradeBase: 130,
      xpReward: 40,
      coinReward: 25,
      icon: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3l8 4v6c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10V7l8-4z"/><path d="M9 12l2 2 4-4"/></svg>`,
    },
  ];

  const ACTIVE_SKILLS = [
    { id: 'alok', name: 'DJ Alok (Drop the Beat)', role: 'Support', power: 92, note: 'Aura heal + movement speed boost.' },
    { id: 'tatsuya', name: 'Tatsuya (Rebel Rush)', role: 'Rusher', power: 96, note: 'Two rapid dashes for instant flanks.' },
    { id: 'orion', name: 'Orion (Crimson Crush)', role: 'Rusher', power: 94, note: 'Brief invulnerability & HP drain.' },
    { id: 'dimitri', name: 'Dimitri (Healing Heartbeat)', role: 'Support', power: 90, note: 'Self-revive zone for squad holds.' },
    { id: 'chrono', name: 'Chrono (Time Turner)', role: 'Defense', power: 88, note: 'Force shield blocking 800 dmg.' },
  ];

  const PASSIVE_SKILLS = [
    { id: 'kelly', name: 'Kelly · Speed', tag: 'Speed', power: 28 },
    { id: 'hayato', name: 'Hayato · Pierce', tag: 'Armor Pen', power: 30 },
    { id: 'moco', name: 'Moco · Intel', tag: 'Intel', power: 27 },
    { id: 'sonia', name: 'Sonia · Clutch', tag: 'Clutch', power: 31 },
    { id: 'maxim', name: 'Maxim · Medkit', tag: 'Medkit', power: 26 },
    { id: 'jota', name: 'Jota · Sustain', tag: 'Sustain', power: 29 },
    { id: 'andrew', name: 'Andrew · Armor', tag: 'Armor', power: 25 },
    { id: 'laura', name: 'Laura · Accuracy', tag: 'Accuracy', power: 27 },
  ];

  const EVENTS = [
    { time: 'TONIGHT · 20:00 WAT', title: 'Lagos Clash Squad 4v4 Open', desc: 'Unlimited gloo custom rooms hosted by RoomHost Bot. Top 2 squads featured on the Hub.', slots: '14/16 Squads', reward: '+300 XP · 250 BC' },
    { time: 'SAT · 18:30 WAT', title: 'V-Badge Creator Showmatch', desc: 'Watch verified partners squad up against top leaderboard grinders across Bermuda & Purgatory.', slots: '48/48 Filled', reward: 'Live in #custom-rooms' },
    { time: 'SUN · 21:00 WAT', title: 'Desert Eagle One-Tap Cup', desc: '1v1 headshot-only bracket with live aim drill warmups and GuildCoach MVP tracking.', slots: '22/32 Players', reward: '+450 XP · Badge Tag' },
  ];

  const LIVE_CHATTER = [
    { ch: 'global-booyah', who: 'tunde', text: 'Who else feels Tatsuya + Sonia is still unbeatable in CS Ranked?' },
    { ch: 'global-booyah', who: 'kaze', text: 'Just dropped a new 4v4 scrim schedule. Check #custom-rooms in 2 mins!' },
    { ch: 'global-booyah', who: 'sombra', text: 'Drop your best headshot sensitivity below — testing 188 General today.' },
    { ch: 'global-booyah', who: 'aria', text: 'Clock Tower final zone was pure chaos tonight, 12 kills Booyah!' },
    { ch: 'global-booyah', who: 'dante', text: 'MP40 Cobra or M1887 for last circle clutch? Drop your pick.' },
    { ch: 'global-booyah', who: 'nova', text: 'Remember to run /combo if you want feedback on your active loadout.' },
    { ch: 'rank-push', who: 'yusuf', text: 'LF2 Master pushers on AFR server. Mic preferred, I anchor with AWM.' },
    { ch: 'rank-push', who: 'aria', text: 'Need one support running Dimitri + Thiva for Heroic final push.' },
    { ch: 'rank-push', who: 'tunde', text: 'Anyone up for a quick 5-win streak in Clash Squad? Room ready.' },
    { ch: 'custom-rooms', who: 'nova', text: 'Warming up with AimDrill Bot before EU scrims. Hit 680 score.' },
    { ch: 'custom-rooms', who: 'kaze', text: 'Hosting another unlimited gloo 4v4 right after this match finishes.' },
    { ch: 'v-badge-lounge', who: 'raze', text: 'Partner check-in: weekend creator tournament rules are finalized.' },
    { ch: 'v-badge-lounge', who: 'zara', text: 'Dune Protocol roster locked in. See everyone in Bermuda!' },
    { ch: 'v-badge-lounge', who: 'kaito', text: 'Verified creator spotlight submissions open through Friday night.' },
    { ch: 'guild-recruit', who: 'kaito', text: 'Amber Syndicate has 3 slots open for active glory grinders (Level 50+).' },
    { ch: 'guild-recruit', who: 'yusuf', text: 'Kano Wolves looking for consistent BR IGLs with solid comms.' },
  ];

  const COACH_TIPS = [
    'Use gloo walls at a 45° angle when rotating out of Clock Tower to prevent crossfire.',
    'Pair Hayato + Jota on aggressive SMG rushes to shred vests while healing on knocks.',
    'Pull slightly down-then-up on close-range M1887 flicks for tighter pellet spread.',
    'Keep one squadmate with Moco or Shirou to mark flankers before committing to zone.',
    'In 4v4 CS, save 400 coins on Round 2 for helmet upgrades rather than over-buying scopes.',
  ];

  const DEFAULT_MESSAGES = {
    'global-booyah': [
      { id: 'm1', who: 'kaze', text: 'Welcome to BOOYAH HQ! Drop your UID or run /room to spin up a custom scrim.', time: '21:14', reactions: { '🔥': 6, '💯': 3 } },
      { id: 'm2', who: 'nova', text: 'Server is buzzing tonight. Anyone running warmups in the AimDrill Bot range?', time: '21:16', reactions: { '🎯': 4 } },
      { id: 'm3', who: 'tunde', text: 'AFR squads tap in — pushing Diamond IV to Heroic before midnight.', time: '21:18', reactions: {} },
    ],
    'rank-push': [
      { id: 'r1', who: 'yusuf', text: 'Need +1 rusher for BR Ranked (AFR). Holding Factory & Peak rotations.', time: '21:08', reactions: { '🔥': 2 } },
      { id: 'r2', who: 'dante', text: 'Running Alok + Kelly + Moco + Hayato. Always ready to support CS push.', time: '21:15', reactions: {} },
    ],
    'custom-rooms': [
      {
        id: 'c1',
        isBot: true,
        botName: 'RoomHost Bot',
        text: 'New community scrim lobby generated:',
        time: '21:10',
        embed: {
          title: 'BERMUDA · 4V4 CLASH SQUAD',
          rows: [
            ['Room ID', '74820194'],
            ['Password', '2026'],
            ['Preset', 'Unlimited Gloo / 500 HP'],
            ['Host', 'KazeFF_NG'],
          ],
        },
        reactions: { '🔥': 5, '🏆': 2 },
      },
    ],
    'v-badge-lounge': [
      { id: 'v1', who: 'raze', text: 'Verified partners: keep your guild UIDs updated inside the V-Badge Directory.', time: '20:55', reactions: { '💯': 4 } },
      { id: 'v2', who: 'kaze', text: 'Shoutout to all creators hosting weekend rooms for emerging squads.', time: '21:12', reactions: { '🏆': 3 } },
    ],
    'guild-recruit': [
      { id: 'g1', who: 'kaito', text: 'Amber Syndicate recruiting: 2,500+ weekly glory, chill Discord comms, daily custom rooms.', time: '21:02', reactions: {} },
      { id: 'g2', who: 'sombra', text: 'Fuego Norte looking for 1 dedicated sniper for Sunday Desert Eagle cup.', time: '21:11', reactions: { '🎯': 2 } },
    ],
  };

  function getDefaultState() {
    return {
      user: {
        ign: 'Striker_NG',
        uid: '4082917365',
        guild: 'Apex Lagos',
        region: 'AFR',
        avatar: 'assets/avatar-sniper.jpg',
        level: 12,
        xp: 420,
        coins: 450,
        streak: 3,
        dailyClaimed: false,
        wins: 284,
        headshot: 48.6,
        glory: 26400,
        verified: false,
        verifiedTier: 'Creator Gold',
        verifiedSerial: '',
        verifiedHandle: '@Striker_NG',
        verifiedBio: 'Active BOOYAH HQ squad player grinding Clash Squad & custom rooms.',
        aimBest: 0,
        botRuns: 0,
      },
      bots: {
        xp: { level: 2, xp: 40, enabled: true },
        aim: { level: 1, xp: 20, enabled: true },
        room: { level: 1, xp: 30, enabled: true },
        coach: { level: 1, xp: 10, enabled: true },
      },
      activeChannel: 'global-booyah',
      liveStream: true,
      sfx: false,
      autoGrind: false,
      combo: { active: 'tatsuya', p1: 'kelly', p2: 'hayato', p3: 'sonia' },
      messages: JSON.parse(JSON.stringify(DEFAULT_MESSAGES)),
      consoleLog: [
        { time: nowTime(), type: 'bot', label: 'SYSTEM', msg: 'BOOYAH HQ Bot Engine initialized. 4/4 units standing by.' },
        { time: nowTime(), type: 'xp', label: 'STREAK', msg: 'Day 3 community streak active (1.2× XP multiplier).' },
      ],
    };
  }

  let state = loadState();
  let replyTarget = null;
  let chatterTimer = null;
  let autoGrindTimer = null;
  let typingTimer = null;
  let lbSort = 'xp';
  let vbTierFilter = 'all';
  let vbRegionFilter = 'all';
  let vbSearch = '';
  let chatVBadgeOnly = false;
  let chatSearch = '';

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return getDefaultState();
      const parsed = JSON.parse(raw);
      const def = getDefaultState();
      return {
        ...def,
        ...parsed,
        user: { ...def.user, ...(parsed.user || {}) },
        bots: { ...def.bots, ...(parsed.bots || {}) },
        combo: { ...def.combo, ...(parsed.combo || {}) },
        messages: parsed.messages && Object.keys(parsed.messages).length ? parsed.messages : def.messages,
        consoleLog: Array.isArray(parsed.consoleLog) ? parsed.consoleLog : def.consoleLog,
      };
    } catch {
      return getDefaultState();
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      /* ignore quota errors */
    }
  }

  function nowTime() {
    const d = new Date();
    return d.toTimeString().slice(0, 5);
  }

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function xpForNextLevel(level) {
    return 600 + level * 150;
  }

  function getRankTier(level) {
    if (level >= 60) return 'Grandmaster';
    if (level >= 40) return 'Heroic';
    if (level >= 25) return 'Master';
    if (level >= 15) return 'Diamond IV';
    if (level >= 10) return 'Diamond II';
    if (level >= 5) return 'Platinum III';
    return 'Gold II';
  }

  function getMultiplier() {
    const xpBotLv = state.bots.xp.level || 1;
    return Number((1 + (xpBotLv - 1) * 0.25 + Math.min(state.user.streak, 7) * 0.05).toFixed(2));
  }

  function vbadgeSvg(tier = 'Official Partner', size = 16) {
    let top = '#ffd96a', bot = '#d48112', stroke = '#ffda75';
    if (tier === 'Esports Pro') {
      top = '#ff9a9e'; bot = '#d93843'; stroke = '#ff8b91';
    } else if (tier === 'Community Lead') {
      top = '#9ed0ff'; bot = '#2b7de9'; stroke = '#8ac4ff';
    }
    const uid = `vb_${tier.replace(/\s+/g, '')}_${Math.random().toString(36).slice(2, 6)}`;
    return `<svg class="vbadge-icon" viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" role="img" aria-label="Verified ${escapeHtml(tier)}">
      <defs><linearGradient id="${uid}" x1="4" y1="2" x2="20" y2="22" gradientUnits="userSpaceOnUse"><stop stop-color="${top}"/><stop offset="1" stop-color="${bot}"/></linearGradient></defs>
      <path d="M12 2L21 6V11.8C21 17.2 17.1 21.1 12 22.6C6.9 21.1 3 17.2 3 11.8V6L12 2Z" fill="url(#${uid})" stroke="${stroke}" stroke-width="0.9"/>
      <path d="M7.6 7.8H10.4L12 13.7L13.6 7.8H16.4L13.4 16.7H10.6L7.6 7.8Z" fill="#17120a"/>
    </svg>`;
  }

  function playSfx(kind = 'tick') {
    if (!state.sfx) return;
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      const ctx = new Ctx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = kind === 'levelup' ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(kind === 'levelup' ? 520 : kind === 'hit' ? 760 : 420, ctx.currentTime);
      if (kind === 'levelup') osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.22);
      gain.gain.setValueAtTime(0.05, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + (kind === 'levelup' ? 0.3 : 0.08));
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + (kind === 'levelup' ? 0.32 : 0.09));
    } catch {
      /* ignore audio block */
    }
  }

  function toast(msg, kind = 'info') {
    const stack = document.getElementById('toast-stack');
    const el = document.createElement('div');
    el.className = `toast ${kind}`;
    el.textContent = msg;
    stack.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transition = 'opacity 0.2s ease';
      setTimeout(() => el.remove(), 220);
    }, 3000);
  }

  function addLog(label, msg, type = 'bot') {
    state.consoleLog.push({ time: nowTime(), label, msg, type });
    if (state.consoleLog.length > 60) state.consoleLog.shift();
    renderConsole();
    saveState();
  }

  function gainXp(baseXp, baseCoins = 0, sourceLabel = 'Mission', silent = false) {
    const mult = getMultiplier();
    const earnedXp = Math.round(baseXp * mult);
    const earnedCoins = Math.round(baseCoins * (1 + (state.bots.xp.level - 1) * 0.1));
    state.user.xp += earnedXp;
    state.user.coins += earnedCoins;
    state.user.glory += Math.round(earnedXp * 0.4);

    let leveled = false;
    while (state.user.xp >= xpForNextLevel(state.user.level)) {
      state.user.xp -= xpForNextLevel(state.user.level);
      state.user.level += 1;
      state.user.coins += 150;
      leveled = true;
    }

    if (!silent) {
      toast(`+${earnedXp} XP${earnedCoins ? ` · +${earnedCoins} BC` : ''} (${sourceLabel})`, 'xp');
    }

    if (leveled) {
      playSfx('levelup');
      document.getElementById('levelup-title').textContent = `Reached Level ${state.user.level}!`;
      document.getElementById('levelup-sub').textContent = `Rank Tier: ${getRankTier(state.user.level)} · Reward: +150 Booyah Coins`;
      document.getElementById('levelup-banner').hidden = false;
      addLog('LEVEL UP', `Account promoted to Level ${state.user.level} (${getRankTier(state.user.level)})! +150 BC bonus.`, 'gold');
    }

    updateAllUI();
    saveState();
    return { earnedXp, earnedCoins };
  }

  function getPlayerById(id) {
    if (id === 'self') {
      return {
        id: 'self',
        ign: state.user.ign,
        uid: state.user.uid,
        region: state.user.region,
        guild: state.user.guild,
        level: state.user.level,
        xp: state.user.level * 155 + Math.round(state.user.xp * 0.25),
        wins: state.user.wins,
        headshot: state.user.headshot,
        glory: state.user.glory,
        kd: 3.45,
        avatar: state.user.avatar,
        verified: state.user.verified,
        tier: state.user.verifiedTier,
        serial: state.user.verifiedSerial || `VB-${state.user.region}-2026-DEMO`,
        verifiedSince: 'Dec 2026',
        followers: 'Community Creator',
        handle: state.user.verifiedHandle || `@${state.user.ign}`,
        bio: state.user.verifiedBio,
        status: 'online',
        activity: 'Active Now',
      };
    }
    const vp = VERIFIED_PLAYERS.find((p) => p.id === id);
    if (vp) return { ...vp, verified: true };
    const sp = SQUAD_PLAYERS.find((p) => p.id === id);
    if (sp) return { ...sp, verified: false };
    return null;
  }

  /* ==================== NAVIGATION ==================== */
  function navigate(viewId) {
    document.querySelectorAll('.view').forEach((v) => v.classList.remove('active'));
    const target = document.getElementById(`view-${viewId}`);
    if (target) target.classList.add('active');

    document.querySelectorAll('[data-nav]').forEach((btn) => {
      if (btn.classList.contains('nav-link') || btn.classList.contains('mobile-nav-link')) {
        btn.classList.toggle('active', btn.dataset.nav === viewId);
      }
    });

    document.getElementById('mobile-nav').hidden = true;
    document.getElementById('mobile-menu-btn').setAttribute('aria-expanded', 'false');
    window.scrollTo({ top: 0, behavior: 'instant' });

    if (viewId === 'chat') {
      scrollChatToBottom();
    }
  }

  /* ==================== RENDER: HEADER & HOME ==================== */
  function renderHeaderAndHome() {
    const u = state.user;
    const needed = xpForNextLevel(u.level);
    const pct = Math.min(100, Math.round((u.xp / needed) * 100));
    const badgeHtml = u.verified ? vbadgeSvg(u.verifiedTier, 15) : '';

    document.getElementById('header-avatar').src = u.avatar;
    document.getElementById('header-ign').textContent = u.ign;
    document.getElementById('header-vbadge-slot').innerHTML = badgeHtml;
    document.getElementById('header-level').textContent = u.level;
    document.getElementById('header-coins').textContent = u.coins;
    document.getElementById('header-server-label').textContent = u.region;

    document.getElementById('home-level').textContent = u.level;
    document.getElementById('home-next-level').textContent = u.level + 1;
    document.getElementById('home-ign').textContent = u.ign;
    document.getElementById('home-vbadge-slot').innerHTML = badgeHtml;
    document.getElementById('home-rank-tier').textContent = getRankTier(u.level);
    document.getElementById('home-xp-curr').textContent = u.xp;
    document.getElementById('home-xp-next').textContent = needed;
    document.getElementById('home-xp-fill').style.width = `${pct}%`;

    const claimBtn = document.getElementById('home-daily-claim-btn');
    claimBtn.disabled = u.dailyClaimed;
    claimBtn.textContent = u.dailyClaimed ? 'Daily Drop Claimed ✓' : 'Claim Daily Drop (+120 XP)';

    const reg = REGION_STATS[u.region] || REGION_STATS.AFR;
    document.getElementById('hero-online-count').textContent = reg.online.toLocaleString();
    document.getElementById('hero-verified-count').textContent = reg.verified;
    const activeBots = Object.values(state.bots).filter((b) => b.enabled).length;
    document.getElementById('hero-bots-active').textContent = `${activeBots}/4`;

    document.querySelectorAll('.region-pill').forEach((p) => {
      p.classList.toggle('active', p.dataset.region === u.region);
    });

    document.getElementById('home-bot-mult').textContent = `${getMultiplier()}×`;
    document.getElementById('home-bot-runs').textContent = u.botRuns;
    document.getElementById('home-aim-best').textContent = u.aimBest ? `${u.aimBest} pts` : '—';

    // Mini chat preview
    const previewMsgs = (state.messages['global-booyah'] || []).slice(-3);
    document.getElementById('home-chat-preview').innerHTML = previewMsgs
      .map((m) => {
        if (m.isBot) {
          return `<div class="mini-chat-row"><strong>${escapeHtml(m.botName)}:</strong> <span>${escapeHtml(m.text)}</span></div>`;
        }
        const p = getPlayerById(m.who);
        return `<div class="mini-chat-row"><strong>${escapeHtml(p?.ign || 'Player')} ${p?.verified ? vbadgeSvg(p.tier, 12) : ''}:</strong> <span>${escapeHtml(m.text)}</span></div>`;
      })
      .join('');

    // Mini V-Badge preview
    document.getElementById('home-vbadge-preview').innerHTML = VERIFIED_PLAYERS.slice(0, 3)
      .map((p) => `<div class="mini-vb-item"><span class="mini-vb-item-left">${escapeHtml(p.ign)} ${vbadgeSvg(p.tier, 13)}</span><span>${p.region}</span></div>`)
      .join('');

    // Featured partners
    document.getElementById('featured-partners-grid').innerHTML = VERIFIED_PLAYERS.slice(0, 4)
      .map((p) => `
        <button class="partner-card" data-inspect="${p.id}">
          <div class="partner-card-top">
            <img src="${p.avatar}" alt="${escapeHtml(p.ign)}" class="avatar-md" />
            <div>
              <div class="partner-name-row">${escapeHtml(p.ign)} ${vbadgeSvg(p.tier, 15)}</div>
              <div class="partner-guild">${escapeHtml(p.guild)} &middot; ${p.region}</div>
            </div>
          </div>
          <div class="partner-meta-row">
            <span>${escapeHtml(p.tier)}</span>
            <span>${p.followers}</span>
          </div>
        </button>
      `).join('');

    // Events
    document.getElementById('events-list').innerHTML = EVENTS.map((ev) => `
      <div class="event-row">
        <span class="event-time">${ev.time}</span>
        <h3>${escapeHtml(ev.title)}</h3>
        <p>${escapeHtml(ev.desc)}</p>
        <div class="event-bottom">
          <span>${ev.slots}</span>
          <span class="gold-txt">${ev.reward}</span>
        </div>
      </div>
    `).join('');
  }

  /* ==================== RENDER: LIVE CHAT ==================== */
  function renderChannels() {
    document.getElementById('channel-list').innerHTML = CHANNELS.map((ch) => {
      const count = (state.messages[ch.id] || []).length;
      const isActive = ch.id === state.activeChannel;
      return `
        <button class="channel-btn ${isActive ? 'active' : ''}" data-channel="${ch.id}">
          <span><span class="ch-prefix">#</span>${ch.name}</span>
          ${ch.locked ? `<span class="ch-badge gold">V</span>` : `<span class="ch-badge">${count}</span>`}
        </button>
      `;
    }).join('');
  }

  function renderRoster() {
    const selfP = getPlayerById('self');
    const verifiedList = [...VERIFIED_PLAYERS];
    if (state.user.verified) verifiedList.unshift(selfP);
    const squadList = [...SQUAD_PLAYERS];
    if (!state.user.verified) squadList.unshift(selfP);

    const total = verifiedList.length + squadList.length + 1;
    document.getElementById('roster-count').textContent = total;
    document.getElementById('nav-chat-badge').textContent = total;

    const itemHtml = (p) => `
      <button class="roster-item" data-inspect="${p.id}">
        <div class="roster-avatar-wrap">
          <img src="${p.avatar}" alt="${escapeHtml(p.ign)}" class="avatar-xs" />
          <span class="presence-dot ${p.status === 'away' ? 'away' : ''}"></span>
        </div>
        <div class="roster-info">
          <div class="roster-name">${escapeHtml(p.ign)} ${p.verified ? vbadgeSvg(p.tier, 13) : ''}</div>
          <div class="roster-sub">${escapeHtml(p.activity || p.guild)}</div>
        </div>
      </button>
    `;

    document.getElementById('roster-list').innerHTML = `
      <div>
        <div class="roster-group-title">V-Badge Verified — ${verifiedList.length}</div>
        ${verifiedList.map(itemHtml).join('')}
      </div>
      <div>
        <div class="roster-group-title">Squad Members — ${squadList.length}</div>
        ${squadList.map(itemHtml).join('')}
      </div>
      <div>
        <div class="roster-group-title">Active Bot Unit — 1</div>
        <div class="roster-item" style="cursor:default;">
          <div class="roster-avatar-wrap">
            <img src="assets/avatar-bot.jpg" alt="RoomHost Bot" class="avatar-xs" />
            <span class="presence-dot"></span>
          </div>
          <div class="roster-info">
            <div class="roster-name">BooyahBot <span class="msg-tag bot-tag">BOT</span></div>
            <div class="roster-sub">Listening for /commands</div>
          </div>
        </div>
      </div>
    `;
  }

  function renderChatMessages() {
    const chObj = CHANNELS.find((c) => c.id === state.activeChannel) || CHANNELS[0];
    document.getElementById('active-channel-name').textContent = `#${chObj.name}`;
    document.getElementById('active-channel-topic').textContent = chObj.topic;
    document.getElementById('active-channel-lock').hidden = !chObj.locked;

    const lockedForUser = chObj.locked && !state.user.verified;
    document.getElementById('lounge-gate-banner').hidden = !lockedForUser;
    const input = document.getElementById('chat-input');
    const sendBtn = document.getElementById('chat-send-btn');
    input.disabled = lockedForUser;
    sendBtn.disabled = lockedForUser;
    input.placeholder = lockedForUser
      ? 'Activate V-Badge verification to post in #v-badge-lounge'
      : `Message #${chObj.name} or type /help...`;

    let msgs = state.messages[chObj.id] || [];
    if (chatVBadgeOnly) {
      msgs = msgs.filter((m) => {
        if (m.isBot) return false;
        const p = getPlayerById(m.who);
        return Boolean(p && p.verified);
      });
    }
    if (chatSearch.trim()) {
      const q = chatSearch.toLowerCase();
      msgs = msgs.filter((m) => {
        const p = m.isBot ? null : getPlayerById(m.who);
        return (
          m.text.toLowerCase().includes(q) ||
          (p?.ign || '').toLowerCase().includes(q) ||
          (m.botName || '').toLowerCase().includes(q)
        );
      });
    }

    const container = document.getElementById('chat-messages');
    if (!msgs.length) {
      container.innerHTML = `<div class="empty-state">No messages match the current filter.</div>`;
      return;
    }

    container.innerHTML = msgs
      .map((m) => {
        if (m.isBot) {
          const embedHtml = m.embed
            ? `<div class="msg-embed">
                <div class="msg-embed-title">${escapeHtml(m.embed.title)}</div>
                <div class="msg-embed-grid">
                  ${m.embed.rows.map(([k, v]) => `<div>${escapeHtml(k)}: <strong>${escapeHtml(v)}</strong></div>`).join('')}
                </div>
              </div>`
            : '';
          return `
            <div class="msg-row is-bot" data-msg-id="${m.id}">
              <img src="assets/avatar-bot.jpg" alt="${escapeHtml(m.botName)}" class="avatar-sm" />
              <div class="msg-body">
                <div class="msg-meta">
                  <span class="msg-author bot-name">${escapeHtml(m.botName)}</span>
                  <span class="msg-tag bot-tag">BOT</span>
                  <span class="msg-time">${m.time}</span>
                </div>
                <div class="msg-text">${escapeHtml(m.text)}</div>
                ${embedHtml}
                ${renderReactionsHtml(m)}
              </div>
              <div class="msg-actions">
                <button class="msg-act-btn" data-react="🔥" data-mid="${m.id}">🔥</button>
                <button class="msg-act-btn" data-react="🎯" data-mid="${m.id}">🎯</button>
              </div>
            </div>
          `;
        }

        const p = getPlayerById(m.who) || SQUAD_PLAYERS[0];
        const isSelf = m.who === 'self';
        const replyHtml = m.replyTo
          ? `<div class="msg-reply-ref">↩ <strong>${escapeHtml(m.replyTo.author)}</strong>: ${escapeHtml(m.replyTo.text)}</div>`
          : '';
        return `
          <div class="msg-row" data-msg-id="${m.id}">
            <img src="${p.avatar}" alt="${escapeHtml(p.ign)}" class="avatar-sm" />
            <div class="msg-body">
              ${replyHtml}
              <div class="msg-meta">
                <button class="msg-author ${isSelf ? 'self' : ''}" data-inspect="${p.id}">${escapeHtml(p.ign)}</button>
                ${p.verified ? `<button class="vbadge-slot" data-inspect="${p.id}" title="Verified ${escapeHtml(p.tier)}">${vbadgeSvg(p.tier, 15)}</button>` : ''}
                <span class="msg-tag lv-tag">LV.${p.level}</span>
                ${p.verified ? `<span class="msg-tag">${escapeHtml(p.tier)}</span>` : ''}
                <span class="msg-time">${m.time}</span>
              </div>
              <div class="msg-text">${escapeHtml(m.text)}</div>
              ${renderReactionsHtml(m)}
            </div>
            <div class="msg-actions">
              <button class="msg-act-btn" data-reply="${m.id}" title="Reply">↩</button>
              <button class="msg-act-btn" data-react="🔥" data-mid="${m.id}">🔥</button>
              <button class="msg-act-btn" data-react="💯" data-mid="${m.id}">💯</button>
              <button class="msg-act-btn" data-react="🎯" data-mid="${m.id}">🎯</button>
              <button class="msg-act-btn" data-react="🏆" data-mid="${m.id}">🏆</button>
            </div>
          </div>
        `;
      })
      .join('');
  }

  function renderReactionsHtml(m) {
    const entries = Object.entries(m.reactions || {}).filter(([, c]) => c > 0);
    if (!entries.length) return '';
    return `<div class="msg-reactions">${entries
      .map(([emoji, count]) => `<button class="react-pill" data-react="${emoji}" data-mid="${m.id}">${emoji} <span>${count}</span></button>`)
      .join('')}</div>`;
  }

  function scrollChatToBottom() {
    const box = document.getElementById('chat-messages');
    if (box) box.scrollTop = box.scrollHeight;
  }

  function pushMessage(channelId, msgObj) {
    if (!state.messages[channelId]) state.messages[channelId] = [];
    state.messages[channelId].push(msgObj);
    if (state.messages[channelId].length > 50) state.messages[channelId].shift();
    if (channelId === state.activeChannel) {
      renderChatMessages();
      scrollChatToBottom();
    }
    renderChannels();
    renderHeaderAndHome();
    saveState();
  }

  function handleSlashCommand(raw) {
    const [cmd, ...rest] = raw.trim().split(/\s+/);
    const ch = state.activeChannel;
    if (cmd === '/help') {
      pushMessage(ch, {
        id: `b_${Date.now()}`,
        isBot: true,
        botName: 'BooyahBot',
        time: nowTime(),
        text: 'Available community slash commands:',
        embed: {
          title: 'COMMAND INDEX',
          rows: [
            ['/room', 'Generate custom room ID'],
            ['/xp', 'Display your Level & XP'],
            ['/rank', 'Post your rank & V-Badge'],
            ['/combo', 'Share current skill combo'],
            ['/uid', 'Drop your Free Fire UID'],
            ['/help', 'Show this guide'],
          ],
        },
        reactions: {},
      });
      return true;
    }
    if (cmd === '/room') {
      const mapArg = rest.join(' ') || 'Bermuda';
      const roomId = String(Math.floor(10000000 + Math.random() * 89999999));
      const pass = String(Math.floor(1000 + Math.random() * 8999));
      pushMessage(ch, {
        id: `b_${Date.now()}`,
        isBot: true,
        botName: 'RoomHost Bot',
        time: nowTime(),
        text: `Custom room spawned for ${state.user.ign}:`,
        embed: {
          title: `${mapArg.toUpperCase()} · 4V4 CLASH SQUAD`,
          rows: [
            ['Room ID', roomId],
            ['Password', pass],
            ['Region', state.user.region],
            ['Preset', 'Unlimited Gloo / 500 HP'],
          ],
        },
        reactions: { '🔥': 1 },
      });
      addLog('ROOMHOST', `Generated room ${roomId} (${mapArg}) in #${ch}.`, 'bot');
      gainXp(20, 10, 'Room Command');
      return true;
    }
    if (cmd === '/xp') {
      const needed = xpForNextLevel(state.user.level);
      pushMessage(ch, {
        id: `b_${Date.now()}`,
        isBot: true,
        botName: 'BooyahXP Bot',
        time: nowTime(),
        text: `XP telemetry for ${state.user.ign}:`,
        embed: {
          title: `LEVEL ${state.user.level} · ${getRankTier(state.user.level).toUpperCase()}`,
          rows: [
            ['Current XP', `${state.user.xp} / ${needed}`],
            ['Multiplier', `${getMultiplier()}×`],
            ['Coins', `${state.user.coins} BC`],
            ['Streak', `Day ${state.user.streak}`],
          ],
        },
        reactions: {},
      });
      return true;
    }
    if (cmd === '/rank') {
      pushMessage(ch, {
        id: `b_${Date.now()}`,
        isBot: true,
        botName: 'GuildCoach Bot',
        time: nowTime(),
        text: `Verified stat snapshot for ${state.user.ign}:`,
        embed: {
          title: state.user.verified ? `V-BADGE · ${state.user.verifiedTier.toUpperCase()}` : 'PLAYER RANK CARD',
          rows: [
            ['Tier', getRankTier(state.user.level)],
            ['Wins', state.user.wins],
            ['Headshot %', `${state.user.headshot}%`],
            ['Guild', state.user.guild],
          ],
        },
        reactions: {},
      });
      return true;
    }
    if (cmd === '/combo') {
      const act = ACTIVE_SKILLS.find((s) => s.id === state.combo.active) || ACTIVE_SKILLS[0];
      const ps = [state.combo.p1, state.combo.p2, state.combo.p3]
        .map((id) => PASSIVE_SKILLS.find((p) => p.id === id)?.name.split(' ')[0] || 'Kelly');
      pushMessage(ch, {
        id: `b_${Date.now()}`,
        isBot: true,
        botName: 'GuildCoach Bot',
        time: nowTime(),
        text: `Skill loadout shared by ${state.user.ign}:`,
        embed: {
          title: `${act.name.toUpperCase()}`,
          rows: [
            ['Passive 1', ps[0]],
            ['Passive 2', ps[1]],
            ['Passive 3', ps[2]],
            ['Role Focus', act.role],
          ],
        },
        reactions: { '💯': 1 },
      });
      return true;
    }
    if (cmd === '/uid') {
      pushMessage(ch, {
        id: `u_${Date.now()}`,
        who: 'self',
        time: nowTime(),
        text: `Add me on Free Fire (${state.user.region}) — UID: ${state.user.uid} · Guild: ${state.user.guild}`,
        reactions: {},
      });
      gainXp(10, 5, 'Squad Invite', true);
      return true;
    }
    return false;
  }

  let chatterCursor = 0;

  function startChatterLoop() {
    if (chatterTimer) clearInterval(chatterTimer);
    chatterTimer = setInterval(() => {
      if (!state.liveStream) return;
      let sample = null;
      for (let i = 0; i < LIVE_CHATTER.length; i++) {
        const cand = LIVE_CHATTER[(chatterCursor + i) % LIVE_CHATTER.length];
        const recent = (state.messages[cand.ch] || []).slice(-6);
        if (!recent.some((m) => m.text === cand.text)) {
          sample = cand;
          chatterCursor = (chatterCursor + i + 1) % LIVE_CHATTER.length;
          break;
        }
      }
      if (!sample) return;
      const player = getPlayerById(sample.who);
      if (!player) return;

      if (sample.ch === state.activeChannel) {
        const typingEl = document.getElementById('typing-bar');
        typingEl.textContent = `${player.ign} is typing...`;
        clearTimeout(typingTimer);
        typingTimer = setTimeout(() => {
          typingEl.textContent = '';
          if (!state.liveStream) return;
          pushMessage(sample.ch, {
            id: `sim_${Date.now()}`,
            who: sample.who,
            text: sample.text,
            time: nowTime(),
            reactions: {},
          });
          playSfx('tick');
        }, 1600);
      } else {
        pushMessage(sample.ch, {
          id: `sim_${Date.now()}`,
          who: sample.who,
          text: sample.text,
          time: nowTime(),
          reactions: {},
        });
      }
    }, 10500);
  }

  /* ==================== RENDER: LEVEL-UP BOTS ==================== */
  function renderBots() {
    const u = state.user;
    const needed = xpForNextLevel(u.level);
    document.getElementById('bot-player-level').textContent = u.level;
    document.getElementById('bot-player-tier').textContent = getRankTier(u.level);
    document.getElementById('bot-xp-curr').textContent = u.xp;
    document.getElementById('bot-xp-next').textContent = needed;
    document.getElementById('bot-xp-fill').style.width = `${Math.min(100, Math.round((u.xp / needed) * 100))}%`;
    document.getElementById('bot-coins-val').textContent = u.coins;
    document.getElementById('bot-mult-val').textContent = `${getMultiplier()}×`;
    document.getElementById('bot-streak-val').textContent = `Day ${u.streak} Streak`;

    const activeCount = Object.values(state.bots).filter((b) => b.enabled).length;
    document.getElementById('bot-active-count').textContent = `${activeCount} / 4`;
    document.getElementById('auto-grind-toggle').checked = state.autoGrind;
    document.getElementById('bot-loop-status').textContent = state.autoGrind ? 'Auto-Grinding (3s cycle)' : 'Manual Mode';

    document.getElementById('bots-grid').innerHTML = BOT_DEFS.map((def) => {
      const b = state.bots[def.id];
      const upCost = Math.round(def.upgradeBase * Math.pow(1.45, b.level - 1));
      const nextXp = b.level * 100;
      const pct = Math.min(100, Math.round((b.xp / nextXp) * 100));
      return `
        <article class="bot-card">
          <div class="bot-card-head">
            <div class="bot-id-group">
              <div class="bot-icon-box">${def.icon}</div>
              <div>
                <h3>${def.name}</h3>
                <span class="bot-role">${def.role} &middot; LV.${b.level}</span>
              </div>
            </div>
            <label class="switch" title="Enable or pause ${def.name}">
              <input type="checkbox" data-bot-toggle="${def.id}" ${b.enabled ? 'checked' : ''} />
              <span class="slider"></span>
            </label>
          </div>
          <p class="bot-desc">${def.desc}</p>
          <div class="bot-progress-row">
            <div class="bot-prog-meta">
              <span>Bot Tier Progress</span>
              <span>${b.xp} / ${nextXp} XP</span>
            </div>
            <div class="xp-bar-wrap" style="max-width:none;">
              <div class="xp-bar-fill" style="width:${pct}%;"></div>
            </div>
          </div>
          <div class="bot-actions">
            <button class="btn btn-primary btn-sm" data-bot-run="${def.id}" ${!b.enabled ? 'disabled' : ''}>${def.actionLabel}</button>
            <button class="btn btn-secondary btn-sm" data-bot-upgrade="${def.id}" ${u.coins < upCost ? 'disabled' : ''}>Upgrade (${upCost} BC)</button>
          </div>
        </article>
      `;
    }).join('');

    renderConsole();
    renderComboBuilder();
  }

  function renderConsole() {
    const el = document.getElementById('bot-console-log');
    if (!el) return;
    el.innerHTML = state.consoleLog
      .map((entry) => `<div class="log-line"><span class="log-time">[${entry.time}]</span><span class="log-${entry.type}">[${escapeHtml(entry.label)}]</span> ${escapeHtml(entry.msg)}</div>`)
      .join('');
    el.scrollTop = el.scrollHeight;
  }

  function bumpBotXp(botId, amt) {
    const b = state.bots[botId];
    b.xp += amt;
    while (b.xp >= b.level * 100) {
      b.xp -= b.level * 100;
      b.level += 1;
      addLog('BOT TIER', `${BOT_DEFS.find((d) => d.id === botId).name} leveled up to Tier ${b.level}!`, 'gold');
    }
  }

  function renderComboBuilder() {
    const activeSel = document.getElementById('combo-active');
    const p1Sel = document.getElementById('combo-p1');
    const p2Sel = document.getElementById('combo-p2');
    const p3Sel = document.getElementById('combo-p3');
    if (!activeSel.options.length) {
      activeSel.innerHTML = ACTIVE_SKILLS.map((s) => `<option value="${s.id}">${s.name}</option>`).join('');
      const passOpts = PASSIVE_SKILLS.map((s) => `<option value="${s.id}">${s.name}</option>`).join('');
      p1Sel.innerHTML = passOpts;
      p2Sel.innerHTML = passOpts;
      p3Sel.innerHTML = passOpts;
    }
    activeSel.value = state.combo.active;
    p1Sel.value = state.combo.p1;
    p2Sel.value = state.combo.p2;
    p3Sel.value = state.combo.p3;

    const act = ACTIVE_SKILLS.find((s) => s.id === state.combo.active) || ACTIVE_SKILLS[0];
    const pObjs = [state.combo.p1, state.combo.p2, state.combo.p3].map((id) => PASSIVE_SKILLS.find((p) => p.id === id) || PASSIVE_SKILLS[0]);
    const uniqueTags = new Set(pObjs.map((p) => p.tag)).size;
    const rawScore = Math.min(99, Math.round((act.power * 0.45) + pObjs.reduce((acc, p) => acc + p.power * 0.6, 0) + (uniqueTags === 3 ? 6 : 0)));
    const rating = rawScore >= 92 ? 'S+ Meta' : rawScore >= 86 ? 'S Tier' : 'A Tier';

    document.getElementById('combo-summary').innerHTML = `
      <div class="combo-score-row">
        <span>Synergy Rating: <strong class="amber-txt">${rating}</strong></span>
        <strong class="gold-txt">${rawScore}/99</strong>
      </div>
      <div style="color:var(--text-secondary);">Active Focus: ${escapeHtml(act.role)} — ${escapeHtml(act.note)} Passives cover ${pObjs.map((p) => p.tag).join(' · ')}.</div>
    `;
  }

  function updateAutoGrindLoop() {
    if (autoGrindTimer) clearInterval(autoGrindTimer);
    if (!state.autoGrind) return;
    autoGrindTimer = setInterval(() => {
      const enabledIds = Object.keys(state.bots).filter((id) => state.bots[id].enabled);
      if (!enabledIds.length) return;
      const pick = enabledIds[Math.floor(Math.random() * enabledIds.length)];
      const def = BOT_DEFS.find((d) => d.id === pick);
      state.user.botRuns += 1;
      bumpBotXp(pick, 14);
      const { earnedXp, earnedCoins } = gainXp(18, 9, def.name, true);
      addLog(def.name.split(' ')[0].toUpperCase(), `Auto-cycle completed: +${earnedXp} XP, +${earnedCoins} BC.`, 'xp');
    }, 3200);
  }

  /* ==================== AIM DRILL MINI-GAME ==================== */
  let aimInterval = null;
  let aimTargetTimeout = null;
  let aimTimeLeft = 15.0;
  let aimScore = 0;
  let aimHs = 0;
  let aimActive = false;

  function stopAimDrill(completed = false) {
    aimActive = false;
    clearInterval(aimInterval);
    clearTimeout(aimTargetTimeout);
    const arena = document.getElementById('aim-arena');
    arena.querySelectorAll('.aim-target').forEach((t) => t.remove());
    const overlay = document.getElementById('aim-overlay');
    overlay.hidden = false;

    if (completed) {
      const isBest = aimScore > state.user.aimBest;
      if (isBest) state.user.aimBest = aimScore;
      state.user.botRuns += 1;
      const xpGain = Math.max(30, Math.round(aimScore * 0.14));
      const coinGain = Math.max(15, Math.round(aimScore * 0.08));
      bumpBotXp('aim', 25);
      gainXp(xpGain, coinGain, 'AimDrill Bot');
      addLog('AIMDRILL', `Finished reflex drill: ${aimScore} pts (${aimHs} headshots). Best: ${state.user.aimBest} pts.`, 'xp');
      const rec = aimHs >= 10 ? 'General 190 · Red Dot 175 · 2x 148' : aimHs >= 5 ? 'General 182 · Red Dot 164 · 2x 140' : 'General 174 · Red Dot 155 · 2x 132';
      document.getElementById('aim-sens-tip').textContent = `Tuned Sensitivity Tip: ${rec}`;
      document.getElementById('aim-result-text').textContent = `Drill Complete! Score: ${aimScore} pts · ${aimHs} Headshots${isBest ? ' (New Personal Best!)' : ''}`;
      document.getElementById('aim-start-btn').textContent = 'Run Again';
    }
  }

  function spawnAimTarget() {
    if (!aimActive) return;
    const arena = document.getElementById('aim-arena');
    arena.querySelectorAll('.aim-target').forEach((t) => t.remove());

    const x = 12 + Math.random() * 76;
    const y = 18 + Math.random() * 64;
    const t = document.createElement('button');
    t.type = 'button';
    t.className = 'aim-target';
    t.style.left = `${x}%`;
    t.style.top = `${y}%`;
    t.setAttribute('aria-label', 'Target');
    const core = document.createElement('span');
    core.className = 'aim-target-core';
    t.appendChild(core);

    t.addEventListener('pointerdown', (e) => {
      e.stopPropagation();
      if (!aimActive) return;
      const isHeadshot = e.target === core;
      if (isHeadshot) {
        aimScore += 50;
        aimHs += 1;
        playSfx('hit');
      } else {
        aimScore += 25;
        playSfx('tick');
      }
      document.getElementById('aim-score').textContent = aimScore;
      document.getElementById('aim-hs').textContent = aimHs;
      spawnAimTarget();
    });

    arena.appendChild(t);
    aimTargetTimeout = setTimeout(() => {
      if (aimActive) spawnAimTarget();
    }, 1150);
  }

  function startAimDrill() {
    aimActive = true;
    aimTimeLeft = 15.0;
    aimScore = 0;
    aimHs = 0;
    document.getElementById('aim-score').textContent = '0';
    document.getElementById('aim-hs').textContent = '0';
    document.getElementById('aim-time').textContent = '15.0s';
    document.getElementById('aim-overlay').hidden = true;
    spawnAimTarget();

    aimInterval = setInterval(() => {
      aimTimeLeft -= 0.1;
      if (aimTimeLeft <= 0) {
        document.getElementById('aim-time').textContent = '0.0s';
        stopAimDrill(true);
      } else {
        document.getElementById('aim-time').textContent = `${aimTimeLeft.toFixed(1)}s`;
      }
    }, 100);
  }

  /* ==================== RENDER: V-BADGE CENTER ==================== */
  function renderVBadgeCenter() {
    const u = state.user;
    const statusBox = document.getElementById('user-vbadge-status-box');
    if (u.verified) {
      statusBox.innerHTML = `
        <span style="font-size:11px;text-transform:uppercase;color:var(--text-muted);letter-spacing:0.08em;">Your Status</span>
        <div style="display:flex;align-items:center;gap:6px;font-weight:700;font-size:15px;color:var(--gold);">
          ${vbadgeSvg(u.verifiedTier, 18)} Verified ${escapeHtml(u.verifiedTier)}
        </div>
        <span class="mono-num" style="font-size:11px;color:var(--text-secondary);">${escapeHtml(u.verifiedSerial || 'VB-DEMO-2026')}</span>
      `;
    } else {
      statusBox.innerHTML = `
        <span style="font-size:11px;text-transform:uppercase;color:var(--text-muted);letter-spacing:0.08em;">Your Status</span>
        <strong style="font-size:15px;">Unverified Member</strong>
        <button class="btn btn-gold btn-sm" id="scroll-apply-btn">Apply Below</button>
      `;
      document.getElementById('scroll-apply-btn').addEventListener('click', () => {
        document.getElementById('vbadge-apply-section').scrollIntoView({ behavior: 'smooth' });
      });
    }

    const allVerified = [...VERIFIED_PLAYERS];
    if (u.verified) allVerified.unshift(getPlayerById('self'));

    const q = vbSearch.trim().toLowerCase();
    const filtered = allVerified.filter((p) => {
      if (vbTierFilter !== 'all' && p.tier !== vbTierFilter) return false;
      if (vbRegionFilter !== 'all' && p.region !== vbRegionFilter) return false;
      if (q && !(p.ign.toLowerCase().includes(q) || p.uid.includes(q) || p.guild.toLowerCase().includes(q))) return false;
      return true;
    });

    const grid = document.getElementById('verified-directory-grid');
    if (!filtered.length) {
      grid.innerHTML = `<div class="empty-state" style="grid-column:1/-1;">No verified players match your filter.</div>`;
    } else {
      grid.innerHTML = filtered
        .map((p) => {
          const pillCls = p.tier === 'Esports Pro' ? 'pro' : p.tier === 'Community Lead' ? 'lead' : '';
          return `
            <article class="verified-card">
              <div class="vc-top">
                <div class="vc-identity">
                  <img src="${p.avatar}" alt="${escapeHtml(p.ign)}" class="avatar-md" />
                  <div>
                    <div class="partner-name-row">${escapeHtml(p.ign)} ${vbadgeSvg(p.tier, 17)}</div>
                    <div class="partner-guild">${escapeHtml(p.guild)} &middot; ${p.region}</div>
                  </div>
                </div>
                <span class="vc-tier-pill ${pillCls}">${escapeHtml(p.tier)}</span>
              </div>
              <p class="vc-bio">${escapeHtml(p.bio || '')}</p>
              <div class="vc-stats">
                <div><strong>${p.wins.toLocaleString()}</strong><span>Wins</span></div>
                <div><strong>${p.headshot}%</strong><span>Headshot</span></div>
                <div><strong>${p.kd || 3.45}</strong><span>K/D Ratio</span></div>
              </div>
              <div class="vc-footer">
                <button class="uid-copy-btn" data-copy-uid="${p.uid}">UID: ${p.uid}</button>
                <button class="btn btn-secondary btn-sm" data-inspect="${p.id}">Inspect Card</button>
              </div>
            </article>
          `;
        })
        .join('');
    }

    // Pre-fill apply form defaults if blank
    const ignInput = document.getElementById('vb-ign');
    if (!ignInput.value) ignInput.value = u.ign;
    if (!document.getElementById('vb-uid').value) document.getElementById('vb-uid').value = u.uid;
    if (!document.getElementById('vb-guild').value) document.getElementById('vb-guild').value = u.guild;
    if (!document.getElementById('vb-handle').value) document.getElementById('vb-handle').value = u.verifiedHandle;
    document.getElementById('vb-region').value = u.region;
    document.getElementById('vb-tier').value = u.verifiedTier;
    document.getElementById('vb-revoke-btn').hidden = !u.verified;

    updateEligibilityChecklist();
  }

  function updateEligibilityChecklist() {
    const ignOk = document.getElementById('vb-ign').value.trim().length >= 3;
    const uidOk = /^[0-9]{8,12}$/.test(document.getElementById('vb-uid').value.trim());
    const roleOk = document.getElementById('vb-handle').value.trim().length >= 2;
    const lvOk = state.user.level >= 5;

    const set = (id, ok) => {
      const li = document.getElementById(id);
      li.classList.toggle('pass', ok);
      li.querySelector('.chk-icon').textContent = ok ? '✓' : '○';
    };
    set('chk-ign', ignOk);
    set('chk-uid', uidOk);
    set('chk-role', roleOk);
    set('chk-level', lvOk);
  }

  /* ==================== RENDER: LEADERBOARD ==================== */
  function renderLeaderboard() {
    const entries = [...VERIFIED_PLAYERS.map((p) => ({ ...p, verified: true })), ...SQUAD_PLAYERS.map((p) => ({ ...p, verified: false })), getPlayerById('self')];
    entries.sort((a, b) => (b[lbSort] || 0) - (a[lbSort] || 0));

    const metricLabel = { xp: 'Total XP', wins: 'Wins', headshot: 'Headshot %', glory: 'Guild Glory' }[lbSort];
    document.getElementById('lb-metric-col').textContent = metricLabel;

    const formatMetric = (p) => {
      if (lbSort === 'headshot') return `${p.headshot}%`;
      if (lbSort === 'xp') return `${Number(p.xp).toLocaleString()} XP`;
      return Number(p[lbSort]).toLocaleString();
    };

    document.getElementById('lb-podium').innerHTML = entries
      .slice(0, 3)
      .map((p, idx) => `
        <div class="podium-card rank-${idx + 1}">
          <span class="podium-rank">#${idx + 1}</span>
          <img src="${p.avatar}" alt="${escapeHtml(p.ign)}" class="avatar-md" />
          <div style="min-width:0;">
            <div class="partner-name-row">${escapeHtml(p.ign)} ${p.verified ? vbadgeSvg(p.tier, 15) : ''}</div>
            <div class="partner-guild">${escapeHtml(p.guild)} &middot; <strong class="amber-txt mono-num">${formatMetric(p)}</strong></div>
          </div>
        </div>
      `)
      .join('');

    document.getElementById('lb-tbody').innerHTML = entries
      .map((p, idx) => `
        <tr class="${p.id === 'self' ? 'is-self' : ''}">
          <td class="mono-num"><strong>#${idx + 1}</strong></td>
          <td>
            <div class="lb-player-cell">
              <img src="${p.avatar}" alt="${escapeHtml(p.ign)}" class="avatar-xs" />
              <button class="lb-name-row" data-inspect="${p.id}">
                ${escapeHtml(p.ign)} ${p.verified ? vbadgeSvg(p.tier, 14) : ''}
                ${p.id === 'self' ? '<span class="msg-tag bot-tag">YOU</span>' : ''}
              </button>
            </div>
          </td>
          <td class="mono-num">${p.region}</td>
          <td class="mono-num">LV.${p.level}</td>
          <td class="mono-num amber-txt"><strong>${formatMetric(p)}</strong></td>
          <td class="mono-num">${p.wins.toLocaleString()}</td>
          <td class="mono-num">${p.headshot}%</td>
          <td>${p.verified ? `<span class="vc-tier-pill">${escapeHtml(p.tier)}</span>` : '<span class="field-hint">Member</span>'}</td>
        </tr>
      `)
      .join('');
  }

  /* ==================== MODALS ==================== */
  function openInspectModal(playerId) {
    const p = getPlayerById(playerId);
    if (!p) return;
    const body = document.getElementById('player-modal-body');
    body.innerHTML = `
      <div class="dossier-head">
        <img src="${p.avatar}" alt="${escapeHtml(p.ign)}" class="avatar-md" style="width:68px;height:68px;" />
        <div>
          <h2 id="pm-title" style="display:flex;align-items:center;gap:8px;margin-bottom:4px;">
            ${escapeHtml(p.ign)} ${p.verified ? vbadgeSvg(p.tier, 22) : ''}
          </h2>
          <div style="color:var(--text-secondary);font-size:13px;">${escapeHtml(p.guild)} &middot; ${p.region} &middot; LV.${p.level}</div>
          ${p.verified ? `<span class="dossier-serial">VERIFIED ${escapeHtml(p.tier.toUpperCase())} &middot; ${escapeHtml(p.serial || '')}</span>` : `<span class="msg-tag">Community Member</span>`}
        </div>
      </div>
      <p style="color:var(--text-secondary);font-size:13.5px;">${escapeHtml(p.bio || 'Active squad player on BOOYAH HQ.')}</p>
      <div class="dossier-stats">
        <div><strong>${p.wins.toLocaleString()}</strong><span>Wins</span></div>
        <div><strong>${p.headshot}%</strong><span>Headshot</span></div>
        <div><strong>${p.kd || 3.45}</strong><span>K/D Ratio</span></div>
        <div><strong>${Number(p.glory).toLocaleString()}</strong><span>Glory</span></div>
      </div>
      <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;">
        <button class="uid-copy-btn" data-copy-uid="${p.uid}">Copy UID: ${p.uid}</button>
        ${p.handle ? `<span class="mono-num" style="font-size:12px;color:var(--gold);">${escapeHtml(p.handle)}${p.followers ? ` · ${escapeHtml(p.followers)}` : ''}</span>` : ''}
      </div>
    `;
    document.getElementById('player-modal').hidden = false;
  }

  function openProfileModal() {
    const u = state.user;
    document.getElementById('prof-ign').value = u.ign;
    document.getElementById('prof-uid').value = u.uid;
    document.getElementById('prof-guild').value = u.guild;
    document.getElementById('prof-region').value = u.region;
    document.getElementById('prof-vbadge-toggle').checked = u.verified;

    document.getElementById('avatar-picker').innerHTML = AVATARS.map((a) => `
      <button type="button" class="avatar-choice ${u.avatar === a.src ? 'selected' : ''}" data-pick-avatar="${a.src}" title="${a.label}">
        <img src="${a.src}" alt="${a.label}" />
      </button>
    `).join('');

    document.getElementById('profile-modal').hidden = false;
  }

  function updateAllUI() {
    renderHeaderAndHome();
    renderChannels();
    renderRoster();
    renderChatMessages();
    renderBots();
    renderVBadgeCenter();
    renderLeaderboard();
  }

  /* ==================== EVENTS & LISTENERS ==================== */
  document.addEventListener('click', (e) => {
    const navBtn = e.target.closest('[data-nav]');
    if (navBtn) {
      navigate(navBtn.dataset.nav);
      return;
    }

    const inspectBtn = e.target.closest('[data-inspect]');
    if (inspectBtn) {
      openInspectModal(inspectBtn.dataset.inspect);
      return;
    }

    const copyBtn = e.target.closest('[data-copy-uid]');
    if (copyBtn) {
      const uid = copyBtn.dataset.copyUid;
      navigator.clipboard?.writeText(uid).catch(() => {});
      toast(`Copied Free Fire UID: ${uid}`, 'info');
      return;
    }

    const closeBtn = e.target.closest('[data-close]');
    if (closeBtn) {
      const id = closeBtn.dataset.close;
      if (id === 'aim-modal' && aimActive) stopAimDrill(false);
      document.getElementById(id).hidden = true;
      return;
    }

    const chBtn = e.target.closest('[data-channel]');
    if (chBtn) {
      state.activeChannel = chBtn.dataset.channel;
      document.getElementById('chat-channels-panel').classList.remove('mobile-open');
      renderChannels();
      renderChatMessages();
      scrollChatToBottom();
      saveState();
      return;
    }

    const cmdBtn = e.target.closest('[data-cmd]');
    if (cmdBtn) {
      const cmd = cmdBtn.dataset.cmd;
      if (state.activeChannel === 'v-badge-lounge' && !state.user.verified) {
        toast('Switch to a public channel or activate V-Badge first.', 'info');
        return;
      }
      handleSlashCommand(cmd);
      return;
    }

    const chipBtn = e.target.closest('[data-insert]');
    if (chipBtn) {
      const input = document.getElementById('chat-input');
      if (input.disabled) return;
      input.value = chipBtn.dataset.insert;
      input.focus();
      return;
    }

    const replyBtn = e.target.closest('[data-reply]');
    if (replyBtn) {
      const mid = replyBtn.dataset.reply;
      const msg = (state.messages[state.activeChannel] || []).find((m) => m.id === mid);
      if (msg) {
        const p = getPlayerById(msg.who);
        replyTarget = { id: mid, author: p?.ign || 'Player', text: msg.text.slice(0, 60) };
        document.getElementById('reply-target-name').textContent = replyTarget.author;
        document.getElementById('reply-target-text').textContent = replyTarget.text;
        document.getElementById('reply-bar').hidden = false;
        document.getElementById('chat-input').focus();
      }
      return;
    }

    const reactBtn = e.target.closest('[data-react]');
    if (reactBtn) {
      const mid = reactBtn.dataset.mid;
      const emoji = reactBtn.dataset.react;
      const msg = (state.messages[state.activeChannel] || []).find((m) => m.id === mid);
      if (msg) {
        if (!msg.reactions) msg.reactions = {};
        msg.reactions[emoji] = (msg.reactions[emoji] || 0) + 1;
        renderChatMessages();
        playSfx('tick');
        saveState();
      }
      return;
    }

    const regionPill = e.target.closest('[data-region]');
    if (regionPill) {
      state.user.region = regionPill.dataset.region;
      updateAllUI();
      saveState();
      toast(`Switched region to ${state.user.region}`, 'info');
      return;
    }

    const botRun = e.target.closest('[data-bot-run]');
    if (botRun) {
      const id = botRun.dataset.botRun;
      if (id === 'aim') {
        document.getElementById('aim-modal').hidden = false;
      } else if (id === 'room') {
        document.getElementById('room-modal').hidden = false;
      } else if (id === 'xp') {
        state.user.botRuns += 1;
        bumpBotXp('xp', 30);
        const { earnedXp, earnedCoins } = gainXp(65, 35, 'BooyahXP Bot');
        addLog('BOOYAHXP', `Completed community XP mission: +${earnedXp} XP, +${earnedCoins} BC.`, 'xp');
      } else if (id === 'coach') {
        state.user.botRuns += 1;
        bumpBotXp('coach', 25);
        const tip = COACH_TIPS[Math.floor(Math.random() * COACH_TIPS.length)];
        const { earnedXp, earnedCoins } = gainXp(40, 25, 'GuildCoach Bot');
        addLog('GUILDCOACH', `${tip} (+${earnedXp} XP, +${earnedCoins} BC)`, 'gold');
      }
      return;
    }

    const botUp = e.target.closest('[data-bot-upgrade]');
    if (botUp) {
      const id = botUp.dataset.botUpgrade;
      const def = BOT_DEFS.find((d) => d.id === id);
      const b = state.bots[id];
      const cost = Math.round(def.upgradeBase * Math.pow(1.45, b.level - 1));
      if (state.user.coins >= cost) {
        state.user.coins -= cost;
        b.level += 1;
        b.xp = 0;
        addLog('UPGRADE', `${def.name} upgraded to Tier LV.${b.level} (-${cost} BC).`, 'gold');
        toast(`${def.name} upgraded to LV.${b.level}!`, 'gold');
        playSfx('levelup');
        updateAllUI();
        saveState();
      }
      return;
    }

    const pickAv = e.target.closest('[data-pick-avatar]');
    if (pickAv) {
      document.querySelectorAll('.avatar-choice').forEach((c) => c.classList.remove('selected'));
      pickAv.classList.add('selected');
      return;
    }

    const vbTab = e.target.closest('#vbadge-tier-filters .filter-tab');
    if (vbTab) {
      document.querySelectorAll('#vbadge-tier-filters .filter-tab').forEach((t) => t.classList.remove('active'));
      vbTab.classList.add('active');
      vbTierFilter = vbTab.dataset.tier;
      renderVBadgeCenter();
      return;
    }

    const lbTab = e.target.closest('#lb-sort-tabs .filter-tab');
    if (lbTab) {
      document.querySelectorAll('#lb-sort-tabs .filter-tab').forEach((t) => t.classList.remove('active'));
      lbTab.classList.add('active');
      lbSort = lbTab.dataset.sort;
      renderLeaderboard();
      return;
    }
  });

  document.addEventListener('change', (e) => {
    const botToggle = e.target.closest('[data-bot-toggle]');
    if (botToggle) {
      const id = botToggle.dataset.botToggle;
      state.bots[id].enabled = botToggle.checked;
      addLog('SYSTEM', `${BOT_DEFS.find((d) => d.id === id).name} ${botToggle.checked ? 'activated' : 'paused'}.`);
      updateAllUI();
      saveState();
    }
  });

  document.querySelectorAll('.modal-backdrop').forEach((bd) => {
    bd.addEventListener('click', (e) => {
      if (e.target === bd) {
        if (bd.id === 'aim-modal' && aimActive) stopAimDrill(false);
        bd.hidden = true;
      }
    });
  });

  // Header & Menu Controls
  document.getElementById('open-profile-btn').addEventListener('click', openProfileModal);
  document.getElementById('header-server-btn').addEventListener('click', () => {
    const keys = Object.keys(REGION_STATS);
    state.user.region = keys[(keys.indexOf(state.user.region) + 1) % keys.length];
    updateAllUI();
    saveState();
    toast(`Active server: ${state.user.region}`, 'info');
  });

  document.getElementById('mobile-menu-btn').addEventListener('click', () => {
    const nav = document.getElementById('mobile-nav');
    const open = nav.hidden;
    nav.hidden = !open;
    document.getElementById('mobile-menu-btn').setAttribute('aria-expanded', String(open));
  });

  document.getElementById('home-daily-claim-btn').addEventListener('click', () => {
    if (state.user.dailyClaimed) return;
    state.user.dailyClaimed = true;
    state.user.streak += 1;
    gainXp(120, 80, 'Daily Supply Drop');
    addLog('DAILY', 'Daily supply drop claimed. Streak incremented!', 'gold');
  });

  // Chat Controls
  document.getElementById('chat-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const input = document.getElementById('chat-input');
    const val = input.value.trim();
    if (!val) return;
    input.value = '';

    if (val.startsWith('/') && handleSlashCommand(val)) {
      replyTarget = null;
      document.getElementById('reply-bar').hidden = true;
      return;
    }

    pushMessage(state.activeChannel, {
      id: `u_${Date.now()}`,
      who: 'self',
      text: val,
      time: nowTime(),
      replyTo: replyTarget ? { ...replyTarget } : undefined,
      reactions: {},
    });
    replyTarget = null;
    document.getElementById('reply-bar').hidden = true;
    playSfx('tick');
    gainXp(8, 2, 'Chat', true);
  });

  document.getElementById('cancel-reply-btn').addEventListener('click', () => {
    replyTarget = null;
    document.getElementById('reply-bar').hidden = true;
  });

  document.getElementById('chat-vbadge-filter').addEventListener('change', (e) => {
    chatVBadgeOnly = e.target.checked;
    renderChatMessages();
  });

  document.getElementById('chat-search-input').addEventListener('input', (e) => {
    chatSearch = e.target.value;
    renderChatMessages();
  });

  document.getElementById('chat-live-toggle').addEventListener('click', () => {
    state.liveStream = !state.liveStream;
    document.getElementById('live-indicator').classList.toggle('paused', !state.liveStream);
    document.getElementById('live-toggle-label').textContent = state.liveStream ? 'Live' : 'Paused';
    document.getElementById('chat-live-toggle').setAttribute('aria-pressed', String(state.liveStream));
    saveState();
  });

  document.getElementById('chat-sfx-toggle').addEventListener('click', () => {
    state.sfx = !state.sfx;
    document.getElementById('sfx-label').textContent = state.sfx ? 'SFX On' : 'SFX Off';
    document.getElementById('chat-sfx-toggle').setAttribute('aria-pressed', String(state.sfx));
    if (state.sfx) playSfx('hit');
    saveState();
  });

  document.getElementById('lounge-unlock-btn').addEventListener('click', () => {
    navigate('vbadge');
    setTimeout(() => document.getElementById('vbadge-apply-section').scrollIntoView({ behavior: 'smooth' }), 80);
  });

  document.getElementById('open-channels-btn').addEventListener('click', () => {
    document.getElementById('chat-channels-panel').classList.add('mobile-open');
  });
  document.getElementById('close-channels-btn').addEventListener('click', () => {
    document.getElementById('chat-channels-panel').classList.remove('mobile-open');
  });
  document.getElementById('open-roster-btn').addEventListener('click', () => {
    document.getElementById('chat-roster-panel').classList.add('mobile-open');
  });
  document.getElementById('close-roster-btn').addEventListener('click', () => {
    document.getElementById('chat-roster-panel').classList.remove('mobile-open');
  });

  // Bots Controls
  document.getElementById('auto-grind-toggle').addEventListener('change', (e) => {
    state.autoGrind = e.target.checked;
    updateAutoGrindLoop();
    renderBots();
    addLog('LOOP', state.autoGrind ? 'Auto-XP Loop started (safe local progression).' : 'Auto-XP Loop paused.');
    saveState();
  });

  document.getElementById('clear-console-btn').addEventListener('click', () => {
    state.consoleLog = [{ time: nowTime(), label: 'SYSTEM', msg: 'Console cleared.', type: 'bot' }];
    renderConsole();
    saveState();
  });

  ['combo-active', 'combo-p1', 'combo-p2', 'combo-p3'].forEach((id) => {
    document.getElementById(id).addEventListener('change', () => {
      state.combo = {
        active: document.getElementById('combo-active').value,
        p1: document.getElementById('combo-p1').value,
        p2: document.getElementById('combo-p2').value,
        p3: document.getElementById('combo-p3').value,
      };
      renderComboBuilder();
      saveState();
    });
  });

  document.getElementById('share-combo-btn').addEventListener('click', () => {
    state.activeChannel = 'global-booyah';
    navigate('chat');
    handleSlashCommand('/combo');
    gainXp(25, 10, 'Combo Share');
  });

  // Aim Drill & Room Host Forms
  document.getElementById('aim-start-btn').addEventListener('click', startAimDrill);

  document.getElementById('room-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const map = document.getElementById('room-map').value;
    const mode = document.getElementById('room-mode').value;
    const ammo = document.getElementById('room-ammo').value;
    const slots = document.getElementById('room-slots').value;
    const roomId = String(Math.floor(10000000 + Math.random() * 89999999));
    const pass = String(Math.floor(1000 + Math.random() * 8999));

    pushMessage('custom-rooms', {
      id: `rm_${Date.now()}`,
      isBot: true,
      botName: 'RoomHost Bot',
      time: nowTime(),
      text: `Custom room hosted by ${state.user.ign}:`,
      embed: {
        title: `${map.toUpperCase()} · ${mode.toUpperCase()}`,
        rows: [
          ['Room ID', roomId],
          ['Password', pass],
          ['Preset', ammo],
          ['Slots', `${slots} Players`],
        ],
      },
      reactions: { '🔥': 1 },
    });

    state.user.botRuns += 1;
    bumpBotXp('room', 30);
    gainXp(35, 25, 'RoomHost Bot');
    addLog('ROOMHOST', `Posted ${map} (${mode}) Room ID ${roomId} to #custom-rooms.`, 'bot');
    document.getElementById('room-modal').hidden = true;
    state.activeChannel = 'custom-rooms';
    navigate('chat');
  });

  // V-Badge Controls
  document.getElementById('vbadge-search').addEventListener('input', (e) => {
    vbSearch = e.target.value;
    renderVBadgeCenter();
  });
  document.getElementById('vbadge-region-filter').addEventListener('change', (e) => {
    vbRegionFilter = e.target.value;
    renderVBadgeCenter();
  });
  ['vb-ign', 'vb-uid', 'vb-handle'].forEach((id) => {
    document.getElementById(id).addEventListener('input', updateEligibilityChecklist);
  });

  document.getElementById('vbadge-apply-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const ign = document.getElementById('vb-ign').value.trim();
    const uid = document.getElementById('vb-uid').value.trim();
    const region = document.getElementById('vb-region').value;
    const tier = document.getElementById('vb-tier').value;
    const guild = document.getElementById('vb-guild').value.trim() || 'Independent';
    const handle = document.getElementById('vb-handle').value.trim();
    const bio = document.getElementById('vb-bio').value.trim() || 'Verified community player & creator on BOOYAH HQ.';

    if (!/^[0-9]{8,12}$/.test(uid)) {
      toast('Please enter a valid 8–12 digit Free Fire UID.', 'info');
      return;
    }

    const serial = `VB-${region}-2026-${Math.floor(1000 + Math.random() * 8999)}`;
    Object.assign(state.user, {
      ign,
      uid,
      region,
      guild,
      verified: true,
      verifiedTier: tier,
      verifiedSerial: serial,
      verifiedHandle: handle,
      verifiedBio: bio,
    });

    const res = document.getElementById('vb-apply-result');
    res.hidden = false;
    res.innerHTML = `<strong style="color:var(--success);">Verification Approved (Demo Active)</strong> — ${vbadgeSvg(tier, 15)} <strong>${escapeHtml(ign)}</strong> now carries the <strong>${escapeHtml(tier)}</strong> V-Badge (Serial: <code class="mono-num">${serial}</code>) across Live Chat, #v-badge-lounge, and Leaderboards.`;

    playSfx('levelup');
    toast(`V-Badge activated: ${tier}!`, 'gold');
    addLog('V-BADGE', `Verification approved for ${ign} (${serial}). Lounge unlocked!`, 'gold');
    updateAllUI();
    saveState();
  });

  document.getElementById('vb-revoke-btn').addEventListener('click', () => {
    state.user.verified = false;
    document.getElementById('vb-apply-result').hidden = true;
    toast('V-Badge preview disabled.', 'info');
    updateAllUI();
    saveState();
  });

  // Profile Form
  document.getElementById('profile-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const selectedAv = document.querySelector('.avatar-choice.selected');
    state.user.ign = document.getElementById('prof-ign').value.trim() || state.user.ign;
    state.user.uid = document.getElementById('prof-uid').value.trim() || state.user.uid;
    state.user.guild = document.getElementById('prof-guild').value.trim() || 'Independent';
    state.user.region = document.getElementById('prof-region').value;
    if (selectedAv) state.user.avatar = selectedAv.dataset.pickAvatar;
    state.user.verified = document.getElementById('prof-vbadge-toggle').checked;
    if (state.user.verified && !state.user.verifiedSerial) {
      state.user.verifiedSerial = `VB-${state.user.region}-2026-${Math.floor(1000 + Math.random() * 8999)}`;
    }
    document.getElementById('profile-modal').hidden = true;
    updateAllUI();
    saveState();
    toast('Profile updated!', 'info');
  });

  document.getElementById('reset-data-btn').addEventListener('click', () => {
    localStorage.removeItem(STORAGE_KEY);
    state = getDefaultState();
    document.getElementById('profile-modal').hidden = true;
    updateAutoGrindLoop();
    updateAllUI();
    toast('Demo data reset to defaults.', 'info');
  });

  document.getElementById('levelup-close-btn').addEventListener('click', () => {
    document.getElementById('levelup-banner').hidden = true;
  });

  // Initialize
  updateAllUI();
  startChatterLoop();
  updateAutoGrindLoop();
})();
