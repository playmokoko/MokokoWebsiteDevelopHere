(function(){
  // ---- Edit NAV here to add/remove/reorder sidebar links. Icons are simple stroke-only SVG paths. ----
  // Hrefs are written as clean paths — the ROOT prefix below resolves them
  // correctly no matter which page injects this file (every content page is 1 folder deep).
  var NAV = [
    { group: "Getting Started", items: [
      { href: "/", label: "Welcome", icon: '<path d="M3 11l9-8 9 8"/><path d="M9 22V12h6v10"/>' },
      { href: "getting-started/joining", label: "Joining the Server", icon: '<path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/><path d="M10 17l5-5-5-5"/><path d="M15 12H3"/>' },
      { href: "getting-started/rules", label: "Server Rules", icon: '<path d="M12 2l8 4v6c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10V6l8-4z"/>' }
    ]},
    { group: "Gameplay", items: [
      { href: "gameplay/survival", label: "Survival Basics", icon: '<path d="M12 21s-7-4.5-9.5-9A5.5 5.5 0 0 1 12 6a5.5 5.5 0 0 1 9.5 6c-2.5 4.5-9.5 9-9.5 9z"/>' },
      { href: "gameplay/economy", label: "Economy & Shops", icon: '<circle cx="12" cy="12" r="9"/><path d="M9 12h6M12 9v6"/>' },
      { href: "gameplay/claims", label: "Land Claims", icon: '<path d="M12 22s7-6.5 7-12a7 7 0 0 0-14 0c0 5.5 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/>' },
      { href: "gameplay/enchantments", label: "Enchantments", icon: '<path d="M12 3l1.5 4.5L18 9l-4.5 1.5L12 15l-1.5-4.5L6 9l4.5-1.5L12 3z"/><path d="M19 13l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7.7-2z"/>' },
      { href: "gameplay/limits", label: "Server Limits", icon: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>' },
      { href: "gameplay/tv", label: "Time & Weather Voting", icon: '<path d="M17.5 19H7a5 5 0 1 1 1.5-9.77A6 6 0 0 1 20 11a4 4 0 0 1-2.5 8z"/>' },
      { href: "rankup", label: "Rankup Guide", icon: '<path d="M4 20V10M10 20V4M16 20v-7"/><path d="M2 20h20"/>' }
    ]},
    { group: "Fishing", items: [
      { href: "fishing", label: "Fishing", icon: '<path d="M3 12c3-3.5 7-5 11-5 3 0 5.5 2 7 5-1.5 3-4 5-7 5-4 0-8-1.5-11-5z"/><circle cx="8.5" cy="11" r=".6" fill="currentColor" stroke="none"/><path d="M21 12l2-3M21 12l2 3"/>' },
      { href: "fishing/selling", label: "How to Sell Fish", icon: '<path d="M20.59 13.41 12 22l-9-9V4h9l8.59 8.59a2 2 0 0 1 0 2.82z"/><circle cx="8" cy="8" r="1.2" fill="currentColor" stroke="none"/>' },
      { href: "fishing/augments", label: "Augments", icon: '<path d="M13 2 3 14h7l-1 8 11-14h-7l1-6z"/>' },
      { href: "fishing/baits", label: "Baits", icon: '<path d="M4 12c2-3 4-3 6 0s4 3 6 0 4-3 6 0"/><path d="M20 12v3a2 2 0 0 1-2 2"/>' }
    ]},
    { group: "Restaurant Tycoon", items: [
      { href: "tycoon/restaurant-tycoon", label: "Restaurant Tycoon", icon: '<path d="M4 3v7a3 3 0 0 0 6 0V3M7 3v7M10 3v7M7 13v8"/><path d="M15 3v18M15 3c3 0 5 2 5 5s-2 5-5 5"/>' }
    ]},
    { group: "Community", items: [
      { href: "community/ranks", label: "Ranks & Perks", icon: '<path d="M12 2l3 6.5 7 .8-5 5 1.3 7-6.3-3.4L6.7 21.3 8 14.3l-5-5 7-.8L12 2z"/>' },
      { href: "community/staff", label: "Staff Team", icon: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>' },
      { href: "community/events", label: "Events", live: true, icon: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/>' }
    ]}
  ];

  // ---- Edit the links below (Store / Vote / Vote) for the top-right dropdown ----
  var DROPDOWN_LINKS = [
    { label: "Store", href: "http://store.mokoko.org/" },
    { label: "Vote \u2014 minecraft-mp.com", href: "https://minecraft-mp.com/server/362210/vote/" },
    { label: "Vote \u2014 minecraftservers.org", href: "https://minecraftservers.org/vote/692405" }
  ];

  var DISCORD_URL = "https://discord.gg/2gbfRfr4DE";
  var VOTE_URL = "https://minecraftservers.org/vote/692405";
  var DISCORD_ICON = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.317 4.37a19.79 19.79 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.865-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.618-1.25.077.077 0 0 0-.078-.037 19.736 19.736 0 0 0-4.885 1.515.07.07 0 0 0-.032.028C.533 9.046-.319 13.58.099 18.058a.082.082 0 0 0 .031.056 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.873-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128c.126-.094.252-.192.372-.291a.074.074 0 0 1 .078-.011c3.928 1.793 8.18 1.793 12.061 0a.074.074 0 0 1 .079.01c.12.099.246.198.373.292a.077.077 0 0 1-.007.128 12.3 12.3 0 0 1-1.873.891.077.077 0 0 0-.04.107c.36.698.772 1.363 1.225 1.993a.076.076 0 0 0 .084.029 19.84 19.84 0 0 0 6.002-3.03.077.077 0 0 0 .032-.056c.501-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.029ZM8.02 15.331c-1.183 0-2.157-1.086-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.211 0 2.176 1.096 2.157 2.419 0 1.333-.956 2.419-2.157 2.419Zm7.975 0c-1.183 0-2.157-1.086-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.211 0 2.176 1.096 2.157 2.419 0 1.333-.946 2.419-2.157 2.419Z"/></svg>';

  var stylesheet = document.querySelector('link[rel="stylesheet"][href*="style.css"]');
  var ROOT = stylesheet ? new URL('../', stylesheet.href).pathname : "../";
  var currentTheme = document.documentElement.dataset.theme === 'frost' ? 'frost' : 'warm';

  // Read saved desktop rail state & collapsed category preferences
  var isRailCollapsed = false;
  var savedGroups = {};
  try {
    isRailCollapsed = window.localStorage.getItem('mokoko-sidebar-rail') === '1';
    savedGroups = JSON.parse(window.localStorage.getItem('mokoko-sidebar-groups') || '{}') || {};
  } catch (e) {}

  if (isRailCollapsed && window.innerWidth >= 961) {
    document.documentElement.classList.add('mk-rail-collapsed');
  }

  // ---- Upgraded Mobile + PC Sidebar Styles ----
  if (!document.getElementById('mk-sidebar-upgrade-css')) {
    var sbStyle = document.createElement('style');
    sbStyle.id = 'mk-sidebar-upgrade-css';
    sbStyle.textContent = ''
      + '#sidebar {'
      + '  --sb-accent: #f2b857;'
      + '  --sb-accent-rgb: 242, 184, 87;'
      + '  --sb-live: #7dbf8a;'
      + '  --sb-live-rgb: 125, 191, 138;'
      + '  --sb-bg: linear-gradient(180deg, rgba(26, 17, 13, 0.96) 0%, rgba(16, 11, 9, 0.98) 100%);'
      + '  --sb-card: rgba(255, 244, 226, 0.045);'
      + '  --sb-text: #e2d2bb;'
      + '  --sb-text-hi: #fff4e2;'
      + '  --sb-muted: #9f8b74;'
      + '  background: var(--sb-bg) !important;'
      + '  backdrop-filter: blur(18px);'
      + '  -webkit-backdrop-filter: blur(18px);'
      + '  border-right: 1px solid rgba(var(--sb-accent-rgb), 0.18) !important;'
      + '  box-shadow: 8px 0 32px rgba(0, 0, 0, 0.48);'
      + '  padding-bottom: env(safe-area-inset-bottom, 0px);'
      + '  transition: width .22s ease, transform .26s cubic-bezier(.22,1,.36,1) !important;'
      + '}'
      + '[data-theme="frost"] #sidebar {'
      + '  --sb-accent: #7dd3fc;'
      + '  --sb-accent-rgb: 125, 211, 252;'
      + '  --sb-live: #34d399;'
      + '  --sb-live-rgb: 52, 211, 153;'
      + '  --sb-bg: linear-gradient(180deg, rgba(11, 24, 37, 0.96) 0%, rgba(7, 16, 26, 0.98) 100%);'
      + '  --sb-card: rgba(224, 242, 254, 0.05);'
      + '  --sb-text: #cbd5e1;'
      + '  --sb-text-hi: #f8fafc;'
      + '  --sb-muted: #7dd3fc99;'
      + '}'
      + '[data-theme="light"] #sidebar {'
      + '  --sb-accent: #b56c12;'
      + '  --sb-accent-rgb: 181, 108, 18;'
      + '  --sb-live: #2b6a3d;'
      + '  --sb-live-rgb: 43, 106, 61;'
      + '  --sb-bg: linear-gradient(180deg, rgba(252, 246, 236, 0.98) 0%, rgba(244, 234, 218, 0.98) 100%);'
      + '  --sb-card: rgba(166, 114, 28, 0.08);'
      + '  --sb-text: #4a3525;'
      + '  --sb-text-hi: #1f140d;'
      + '  --sb-muted: #7a5f49;'
      + '  box-shadow: 6px 0 24px rgba(60, 40, 20, 0.1);'
      + '}'
      + '#sidebar::before {'
      + '  content: "";'
      + '  position: absolute;'
      + '  top: -50px;'
      + '  left: -30px;'
      + '  width: 220px;'
      + '  height: 150px;'
      + '  background: radial-gradient(circle, rgba(var(--sb-accent-rgb), 0.14) 0%, transparent 72%);'
      + '  pointer-events: none;'
      + '}'
      /* Desktop Rail Collapse Toggle Button */
      + '#sidebar .mk-rail-toggle {'
      + '  display: none;'
      + '  width: 28px;'
      + '  height: 28px;'
      + '  border-radius: 8px;'
      + '  border: 1px solid rgba(var(--sb-accent-rgb), 0.22);'
      + '  background: var(--sb-card);'
      + '  color: var(--sb-text);'
      + '  align-items: center;'
      + '  justify-content: center;'
      + '  cursor: pointer;'
      + '  flex-shrink: 0;'
      + '  transition: background .18s ease, color .18s ease, border-color .18s ease;'
      + '}'
      + '#sidebar .mk-rail-toggle:hover {'
      + '  background: rgba(var(--sb-accent-rgb), 0.14);'
      + '  border-color: rgba(var(--sb-accent-rgb), 0.45);'
      + '  color: var(--sb-accent);'
      + '}'
      + '#sidebar .mk-rail-toggle svg {'
      + '  width: 14px;'
      + '  height: 14px;'
      + '  transition: transform .22s ease;'
      + '}'
      /* Top Server IP + Bedrock Port + Search Tools */
      + '#sidebar .mk-sb-tools {'
      + '  padding: 10px 14px 12px;'
      + '  border-bottom: 1px solid rgba(var(--sb-accent-rgb), 0.12);'
      + '  display: flex;'
      + '  flex-direction: column;'
      + '  gap: 8px;'
      + '  position: relative;'
      + '  z-index: 1;'
      + '}'
      + '#sidebar .mk-sb-ip-row {'
      + '  display: flex;'
      + '  align-items: stretch;'
      + '  gap: 6px;'
      + '}'
      + '#sidebar .mk-sb-ip, #sidebar .mk-sb-port {'
      + '  display: flex;'
      + '  align-items: center;'
      + '  justify-content: space-between;'
      + '  padding: 7px 10px;'
      + '  border-radius: 10px;'
      + '  background: var(--sb-card);'
      + '  border: 1px solid rgba(var(--sb-accent-rgb), 0.2);'
      + '  color: var(--sb-text-hi);'
      + '  font-family: "JetBrains Mono", ui-monospace, monospace;'
      + '  font-size: 11.5px;'
      + '  cursor: pointer;'
      + '  transition: background .2s ease, border-color .2s ease;'
      + '}'
      + '#sidebar .mk-sb-ip { flex: 1; min-width: 0; }'
      + '#sidebar .mk-sb-port { flex-shrink: 0; gap: 4px; padding: 7px 8px; color: var(--sb-accent); font-weight: 700; }'
      + '#sidebar .mk-sb-ip:hover, #sidebar .mk-sb-port:hover {'
      + '  background: rgba(var(--sb-accent-rgb), 0.13);'
      + '  border-color: rgba(var(--sb-accent-rgb), 0.45);'
      + '}'
      + '#sidebar .mk-sb-ip-left {'
      + '  display: flex;'
      + '  align-items: center;'
      + '  gap: 7px;'
      + '  min-width: 0;'
      + '  overflow: hidden;'
      + '}'
      + '#sidebar .mk-sb-ip-host {'
      + '  white-space: nowrap;'
      + '  overflow: hidden;'
      + '  text-overflow: ellipsis;'
      + '}'
      + '#sidebar .mk-sb-dot {'
      + '  width: 7px;'
      + '  height: 7px;'
      + '  border-radius: 50%;'
      + '  background: var(--sb-live);'
      + '  box-shadow: 0 0 8px var(--sb-live);'
      + '  flex-shrink: 0;'
      + '}'
      + '#sidebar .mk-sb-players {'
      + '  font-size: 10.5px;'
      + '  font-weight: 700;'
      + '  color: var(--sb-live);'
      + '  white-space: nowrap;'
      + '  margin-left: 4px;'
      + '}'
      + '#sidebar .mk-sb-players:empty { display: none; }'
      + '#sidebar .mk-sb-search {'
      + '  position: relative;'
      + '}'
      + '#sidebar .mk-sb-search input {'
      + '  width: 100%;'
      + '  box-sizing: border-box;'
      + '  padding: 7px 32px 7px 30px;'
      + '  border-radius: 10px;'
      + '  background: rgba(0, 0, 0, 0.28);'
      + '  border: 1px solid rgba(var(--sb-accent-rgb), 0.16);'
      + '  color: var(--sb-text-hi);'
      + '  font-size: 12.5px;'
      + '  outline: none;'
      + '  transition: border-color .2s ease, box-shadow .2s ease;'
      + '}'
      + '[data-theme="light"] #sidebar .mk-sb-search input {'
      + '  background: rgba(255, 255, 255, 0.8);'
      + '}'
      + '#sidebar .mk-sb-search input::placeholder { color: var(--sb-muted); }'
      + '#sidebar .mk-sb-search input:focus {'
      + '  border-color: var(--sb-accent);'
      + '  box-shadow: 0 0 0 3px rgba(var(--sb-accent-rgb), 0.15);'
      + '}'
      + '#sidebar .mk-sb-search svg {'
      + '  position: absolute;'
      + '  left: 9px;'
      + '  top: 50%;'
      + '  transform: translateY(-50%);'
      + '  width: 14px;'
      + '  height: 14px;'
      + '  color: var(--sb-muted);'
      + '  pointer-events: none;'
      + '}'
      + '#sidebar .mk-sb-kbd {'
      + '  position: absolute;'
      + '  right: 8px;'
      + '  top: 50%;'
      + '  transform: translateY(-50%);'
      + '  font-family: "JetBrains Mono", ui-monospace, monospace;'
      + '  font-size: 10px;'
      + '  font-weight: 700;'
      + '  padding: 1px 5px;'
      + '  border-radius: 5px;'
      + '  background: var(--sb-card);'
      + '  border: 1px solid rgba(var(--sb-accent-rgb), 0.2);'
      + '  color: var(--sb-muted);'
      + '  pointer-events: none;'
      + '}'
      + '#sidebar .mk-sb-search input:focus ~ .mk-sb-kbd { display: none; }'
      + '#sidebar .mk-sb-clear {'
      + '  position: absolute;'
      + '  right: 7px;'
      + '  top: 50%;'
      + '  transform: translateY(-50%);'
      + '  border: none;'
      + '  background: transparent;'
      + '  color: var(--sb-muted);'
      + '  font-size: 15px;'
      + '  line-height: 1;'
      + '  cursor: pointer;'
      + '  display: none;'
      + '  padding: 2px 5px;'
      + '}'
      + '#sidebar .mk-sb-clear:hover { color: var(--sb-text-hi); }'
      /* Ultra-thin 4px scrollbar */
      + '#sidebar .sidebar-body {'
      + '  padding: 10px 10px 18px !important;'
      + '  scrollbar-width: thin;'
      + '  scrollbar-color: rgba(var(--sb-accent-rgb), 0.3) transparent;'
      + '}'
      + '#sidebar .sidebar-body::-webkit-scrollbar { width: 4px; }'
      + '#sidebar .sidebar-body::-webkit-scrollbar-track { background: transparent; }'
      + '#sidebar .sidebar-body::-webkit-scrollbar-thumb {'
      + '  background: rgba(var(--sb-accent-rgb), 0.28);'
      + '  border-radius: 999px;'
      + '}'
      + '#sidebar .sidebar-body::-webkit-scrollbar-thumb:hover {'
      + '  background: rgba(var(--sb-accent-rgb), 0.55);'
      + '}'
      /* Collapsible Category Groups */
      + '#sidebar .navgroup { margin-bottom: 11px !important; }'
      + '#sidebar .navgroup-toggle {'
      + '  width: 100%;'
      + '  display: flex;'
      + '  align-items: center;'
      + '  justify-content: space-between;'
      + '  padding: 5px 8px;'
      + '  margin-bottom: 3px;'
      + '  background: transparent;'
      + '  border: none;'
      + '  color: var(--sb-accent);'
      + '  font-size: 10.5px;'
      + '  font-weight: 800;'
      + '  letter-spacing: 0.09em;'
      + '  text-transform: uppercase;'
      + '  cursor: pointer;'
      + '  opacity: 0.92;'
      + '  transition: opacity .18s ease;'
      + '}'
      + '#sidebar .navgroup-toggle:hover { opacity: 1; }'
      + '#sidebar .navgroup-label {'
      + '  display: flex;'
      + '  align-items: center;'
      + '  gap: 7px;'
      + '}'
      + '#sidebar .navgroup-label::before {'
      + '  content: "";'
      + '  width: 9px;'
      + '  height: 2px;'
      + '  border-radius: 2px;'
      + '  background: var(--sb-accent);'
      + '}'
      + '#sidebar .navgroup-chev {'
      + '  width: 12px;'
      + '  height: 12px;'
      + '  opacity: 0.7;'
      + '  transition: transform .2s ease;'
      + '}'
      + '#sidebar .navgroup.is-collapsed .navgroup-chev { transform: rotate(-90deg); }'
      + '#sidebar .navgroup.is-collapsed .navgroup-items { display: none; }'
      + '#sidebar .navgroup-items {'
      + '  display: flex;'
      + '  flex-direction: column;'
      + '  gap: 2px;'
      + '}'
      /* Modern Pill Links + Icon Badges */
      + '#sidebar .navlink {'
      + '  position: relative;'
      + '  display: flex !important;'
      + '  align-items: center;'
      + '  gap: 10px;'
      + '  padding: 7px 10px !important;'
      + '  border-radius: 11px !important;'
      + '  color: var(--sb-text) !important;'
      + '  font-size: 13.5px;'
      + '  font-weight: 600;'
      + '  border: 1px solid transparent;'
      + '  transition: background .18s ease, color .18s ease, transform .18s ease, border-color .18s ease !important;'
      + '}'
      + '#sidebar .navlink:hover, #sidebar .navlink.is-kbd-focus {'
      + '  background: rgba(var(--sb-accent-rgb), 0.1) !important;'
      + '  border-color: rgba(var(--sb-accent-rgb), 0.24) !important;'
      + '  color: var(--sb-text-hi) !important;'
      + '  transform: translateX(3px);'
      + '}'
      + '#sidebar .mk-nav-ico {'
      + '  width: 26px;'
      + '  height: 26px;'
      + '  border-radius: 8px;'
      + '  display: grid;'
      + '  place-items: center;'
      + '  background: var(--sb-card);'
      + '  color: var(--sb-muted);'
      + '  flex-shrink: 0;'
      + '  transition: background .18s ease, color .18s ease, box-shadow .18s ease;'
      + '}'
      + '#sidebar .mk-nav-ico svg {'
      + '  width: 14px !important;'
      + '  height: 14px !important;'
      + '}'
      + '#sidebar .navlink:hover .mk-nav-ico, #sidebar .navlink.is-kbd-focus .mk-nav-ico {'
      + '  background: rgba(var(--sb-accent-rgb), 0.16);'
      + '  color: var(--sb-accent);'
      + '}'
      /* Active Page Glow Pill */
      + '#sidebar .navlink.active, #sidebar .navlink[aria-current="page"] {'
      + '  background: linear-gradient(90deg, rgba(var(--sb-accent-rgb), 0.22) 0%, rgba(var(--sb-accent-rgb), 0.05) 100%) !important;'
      + '  border-color: rgba(var(--sb-accent-rgb), 0.36) !important;'
      + '  color: var(--sb-text-hi) !important;'
      + '  font-weight: 700;'
      + '}'
      + '#sidebar .navlink.active::before, #sidebar .navlink[aria-current="page"]::before {'
      + '  content: "";'
      + '  position: absolute;'
      + '  left: 0;'
      + '  top: 7px;'
      + '  bottom: 7px;'
      + '  width: 3px;'
      + '  border-radius: 0 4px 4px 0;'
      + '  background: var(--sb-accent);'
      + '  box-shadow: 0 0 10px var(--sb-accent);'
      + '}'
      + '#sidebar .navlink.active .mk-nav-ico, #sidebar .navlink[aria-current="page"] .mk-nav-ico {'
      + '  background: var(--sb-accent);'
      + '  color: #140d0a;'
      + '  box-shadow: 0 0 12px rgba(var(--sb-accent-rgb), 0.45);'
      + '}'
      /* LIVE & Soon Badges */
      + '#sidebar .live-badge {'
      + '  margin-left: auto;'
      + '  display: inline-flex;'
      + '  align-items: center;'
      + '  gap: 4px;'
      + '  font-size: 9.5px;'
      + '  font-weight: 800;'
      + '  letter-spacing: 0.06em;'
      + '  text-transform: uppercase;'
      + '  padding: 2px 6px;'
      + '  border-radius: 6px;'
      + '  background: rgba(var(--sb-live-rgb), 0.16);'
      + '  color: var(--sb-live);'
      + '  border: 1px solid rgba(var(--sb-live-rgb), 0.35);'
      + '}'
      + '#sidebar .live-badge::before {'
      + '  content: "";'
      + '  width: 5px;'
      + '  height: 5px;'
      + '  border-radius: 50%;'
      + '  background: var(--sb-live);'
      + '  box-shadow: 0 0 6px var(--sb-live);'
      + '}'
      + '#sidebar .soon-badge {'
      + '  margin-left: auto;'
      + '  font-size: 9.5px;'
      + '  font-weight: 800;'
      + '  letter-spacing: 0.05em;'
      + '  text-transform: uppercase;'
      + '  padding: 2px 6px;'
      + '  border-radius: 6px;'
      + '  background: rgba(var(--sb-accent-rgb), 0.15);'
      + '  color: var(--sb-accent);'
      + '  border: 1px solid rgba(var(--sb-accent-rgb), 0.3);'
      + '}'
      + '#sidebar .mk-sb-empty {'
      + '  display: none;'
      + '  text-align: center;'
      + '  font-size: 12.5px;'
      + '  color: var(--sb-muted);'
      + '  padding: 18px 8px;'
      + '}'
      /* Thumb-Friendly Footer Row (Discord + Vote) */
      + '#sidebar .sidebar-foot {'
      + '  margin: 8px 10px 10px !important;'
      + '  padding: 11px !important;'
      + '  border-radius: 14px;'
      + '  background: linear-gradient(145deg, rgba(88, 101, 242, 0.14), rgba(var(--sb-accent-rgb), 0.06)) !important;'
      + '  border: 1px solid rgba(var(--sb-accent-rgb), 0.18) !important;'
      + '}'
      + '#sidebar .mk-foot-actions {'
      + '  display: flex;'
      + '  align-items: center;'
      + '  gap: 7px;'
      + '}'
      + '#sidebar .sidebar-discord-link {'
      + '  flex: 1;'
      + '  justify-content: center;'
      + '  border-radius: 10px !important;'
      + '  padding: 8px 10px !important;'
      + '  font-size: 12.5px !important;'
      + '  transition: transform .18s ease, box-shadow .18s ease !important;'
      + '}'
      + '#sidebar .sidebar-discord-link:hover {'
      + '  transform: translateY(-1px);'
      + '  box-shadow: 0 6px 16px rgba(88, 101, 242, 0.32);'
      + '}'
      + '#sidebar .mk-vote-link {'
      + '  display: inline-flex;'
      + '  align-items: center;'
      + '  justify-content: center;'
      + '  gap: 5px;'
      + '  padding: 8px 11px;'
      + '  border-radius: 10px;'
      + '  background: rgba(var(--sb-accent-rgb), 0.16);'
      + '  border: 1px solid rgba(var(--sb-accent-rgb), 0.34);'
      + '  color: var(--sb-accent);'
      + '  font-size: 12.5px;'
      + '  font-weight: 700;'
      + '  text-decoration: none;'
      + '  white-space: nowrap;'
      + '  transition: background .18s ease, transform .18s ease;'
      + '}'
      + '#sidebar .mk-vote-link:hover {'
      + '  background: rgba(var(--sb-accent-rgb), 0.25);'
      + '  transform: translateY(-1px);'
      + '}'
      /* Mobile Touch Target Sizing (44px rows) */
      + '@media (max-width: 960px), (hover: none) {'
      + '  #sidebar .mk-sb-kbd { display: none !important; }'
      + '  #sidebar .navlink { min-height: 44px; padding-top: 9px !important; padding-bottom: 9px !important; }'
      + '  #sidebar .navgroup-toggle { min-height: 36px; }'
      + '  #sidebar .mk-sb-ip, #sidebar .mk-sb-port { min-height: 38px; }'
      + '}'
      /* Desktop Collapsible Icon-Rail Mode */
      + '@media (min-width: 961px) {'
      + '  #sidebar .mk-rail-toggle { display: inline-flex; }'
      + '  html.mk-rail-collapsed .shell {'
      + '    --sidebar-w: 68px;'
      + '    grid-template-columns: 68px minmax(0, 1fr) !important;'
      + '  }'
      + '  html.mk-rail-collapsed #sidebar {'
      + '    width: 68px !important;'
      + '    min-width: 68px !important;'
      + '    flex-basis: 68px !important;'
      + '    overflow: visible;'
      + '  }'
      + '  html.mk-rail-collapsed #sidebar .sidebar-head {'
      + '    justify-content: center !important;'
      + '    padding-left: 8px !important;'
      + '    padding-right: 8px !important;'
      + '  }'
      + '  html.mk-rail-collapsed #sidebar .sidebar-brand,'
      + '  html.mk-rail-collapsed #sidebar .mk-sb-ip-host,'
      + '  html.mk-rail-collapsed #sidebar .mk-sb-players,'
      + '  html.mk-rail-collapsed #sidebar .mk-sb-port,'
      + '  html.mk-rail-collapsed #sidebar .mk-sb-search input,'
      + '  html.mk-rail-collapsed #sidebar .mk-sb-kbd,'
      + '  html.mk-rail-collapsed #sidebar .mk-sb-clear,'
      + '  html.mk-rail-collapsed #sidebar .navgroup-toggle,'
      + '  html.mk-rail-collapsed #sidebar .navlink > span:not(.mk-nav-ico),'
      + '  html.mk-rail-collapsed #sidebar .sidebar-foot .navgroup-title,'
      + '  html.mk-rail-collapsed #sidebar .sidebar-foot p,'
      + '  html.mk-rail-collapsed #sidebar .sidebar-discord-link span,'
      + '  html.mk-rail-collapsed #sidebar .mk-vote-link { display: none !important; }'
      + '  html.mk-rail-collapsed #sidebar .mk-rail-toggle svg { transform: rotate(180deg); }'
      + '  html.mk-rail-collapsed #sidebar .mk-sb-tools { padding: 8px; align-items: center; }'
      + '  html.mk-rail-collapsed #sidebar .mk-sb-ip {'
      + '    width: 38px; height: 36px; padding: 0; justify-content: center;'
      + '  }'
      + '  html.mk-rail-collapsed #sidebar .mk-sb-ip-left { gap: 0; }'
      + '  html.mk-rail-collapsed #sidebar .mk-sb-search {'
      + '    width: 38px; height: 36px; border-radius: 10px;'
      + '    background: var(--sb-card); border: 1px solid rgba(var(--sb-accent-rgb), 0.2);'
      + '    display: grid; place-items: center; cursor: pointer;'
      + '  }'
      + '  html.mk-rail-collapsed #sidebar .mk-sb-search svg {'
      + '    position: static; transform: none; width: 15px; height: 15px; color: var(--sb-text);'
      + '  }'
      + '  html.mk-rail-collapsed #sidebar .navgroup { margin-bottom: 6px !important; }'
      + '  html.mk-rail-collapsed #sidebar .navgroup.is-collapsed .navgroup-items { display: flex !important; }'
      + '  html.mk-rail-collapsed #sidebar .navlink {'
      + '    justify-content: center; padding: 6px !important;'
      + '  }'
      + '  html.mk-rail-collapsed #sidebar .navlink:hover { transform: none; }'
      + '  html.mk-rail-collapsed #sidebar .mk-nav-ico { width: 34px; height: 34px; }'
      + '  html.mk-rail-collapsed #sidebar .navlink:hover::after {'
      + '    content: attr(data-tooltip);'
      + '    position: absolute;'
      + '    left: calc(100% + 10px);'
      + '    top: 50%;'
      + '    transform: translateY(-50%);'
      + '    padding: 5px 10px;'
      + '    border-radius: 8px;'
      + '    background: #1a110d;'
      + '    color: #fff4e2;'
      + '    border: 1px solid rgba(var(--sb-accent-rgb), 0.35);'
      + '    font-size: 12px;'
      + '    font-weight: 700;'
      + '    white-space: nowrap;'
      + '    box-shadow: 0 8px 20px rgba(0,0,0,0.45);'
      + '    z-index: 1000;'
      + '    pointer-events: none;'
      + '  }'
      + '  html.mk-rail-collapsed #sidebar .sidebar-foot { margin: 6px 8px !important; padding: 6px !important; }'
      + '  html.mk-rail-collapsed #sidebar .sidebar-discord-link { padding: 8px 0 !important; }'
      + '}';
    document.head.appendChild(sbStyle);
  }

  function icon(d){
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+d+'</svg>';
  }

  var TOPBAR_HTML = ''
    + '<header class="topbar" role="banner">'
    + '  <button class="icon-btn menu-btn" id="menuBtn" type="button" aria-label="Open navigation" aria-controls="sidebar" aria-expanded="false">'
    + '    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line class="ham-line l1" x1="3" y1="6" x2="21" y2="6"/><line class="ham-line l2" x1="3" y1="12" x2="21" y2="12"/><line class="ham-line l3" x1="3" y1="18" x2="21" y2="18"/></svg>'
    + '  </button>'
    + '  <a class="brand" href="' + ROOT + '">'
    + '    <span class="brand-name"><span class="brand-hl">Mokoko!</span> Community</span>'
    + '  </a>'
    + '  <nav class="home-nav" aria-label="Main sections">'
    + '    <a href="#explore">Explore</a>'
    + '    <a href="' + ROOT + 'getting-started/joining">Join</a>'
    + '    <a href="' + ROOT + 'gameplay/survival">Gameplay</a>'
    + '    <a href="' + ROOT + 'fishing">Fishing</a>'
    + '    <a href="' + ROOT + 'community/ranks">Ranks</a>'
    + '  </nav>'
    + '  <div class="section-nav-slot" id="sectionNavSlot"></div>'
    + '  <div class="topbar-right">'
    + '    <button class="icon-btn global-snow-toggle" id="globalSnowToggle" type="button" aria-pressed="false" aria-label="Turn snowfall on" title="Snowfall: off" hidden>'
    + '      ' + icon('<path d="M12 2v20M4.93 4.93l14.14 14.14M2 12h20M4.93 19.07 19.07 4.93"/><path d="m8 4 4 2 4-2M8 20l4-2 4 2M4 8l2 4-2 4M20 8l-2 4 2 4"/>')
    + '      <span class="global-snow-label">Snow: Off</span>'
    + '    </button>'
    + '    <button class="icon-btn theme-toggle" id="themeToggle" type="button" aria-pressed="' + (currentTheme === 'frost' ? 'true' : 'false') + '" aria-label="Toggle color theme" title="Toggle color theme">'
    + '      <span class="theme-swatch theme-swatch-' + currentTheme + '" aria-hidden="true"></span>'
    + '    </button>'
    + '    <div class="menu-wrap">'
    + '      <button class="icon-btn menu-toggle" id="linksBtn" aria-label="More links" aria-haspopup="true" aria-expanded="false">'
    + '        ' + icon('<path d="M6 9l6 6 6-6"/>')
    + '      </button>'
    + '      <div class="dropdown" id="linksDropdown">'
    +          DROPDOWN_LINKS.map(function(l){
                 return '<a href="'+l.href+'" target="_blank" rel="noopener">'+l.label+'</a>';
               }).join('')
    + '      </div>'
    + '    </div>'
    + '  </div>'
    + '</header>';

  function sidebarTools(){
    return '<div class="mk-sb-tools">'
      + '  <div class="mk-sb-ip-row">'
      + '    <button type="button" class="mk-sb-ip" id="mkSbCopyIp" title="Copy Java & Bedrock IP: play.mokoko.org">'
      + '      <span class="mk-sb-ip-left">'
      + '        <span class="mk-sb-dot" aria-hidden="true"></span>'
      + '        <span class="mk-sb-ip-host" id="mkSbIpHost">play.mokoko.org</span>'
      + '      </span>'
      + '      <span class="mk-sb-players" id="mkSbPlayers" data-player-count="ratio"></span>'
      + '    </button>'
      + '    <button type="button" class="mk-sb-port" id="mkSbCopyPort" title="Copy Bedrock Port: 18475">:18475</button>'
      + '  </div>'
      + '  <div class="mk-sb-search" id="mkSbSearchWrap">'
      + '    ' + icon('<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>')
      + '    <input type="text" id="mkSbSearchInput" placeholder="Filter wiki pages..." aria-label="Filter wiki pages" autocomplete="off">'
      + '    <span class="mk-sb-kbd" aria-hidden="true">/</span>'
      + '    <button type="button" class="mk-sb-clear" id="mkSbClearBtn" aria-label="Clear filter">×</button>'
      + '  </div>'
      + '</div>';
  }

  function sidebarInner(){
    var chev = '<svg class="navgroup-chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>';
    var currentPath = window.location.pathname.replace(/\/index\.html$/, '').replace(/\/$/, '') || '/';
    return NAV.map(function(g){
      var hasActiveItem = false;
      var items = g.items.map(function(it){
        var clean = it.href.replace(/^\//, '');
        var href = ROOT + clean;
        var itemPath = new URL(href, window.location.origin).pathname.replace(/\/index\.html$/, '').replace(/\/$/, '') || '/';
        var isCurrent = itemPath === currentPath;
        if (isCurrent) hasActiveItem = true;
        var badge = it.live
          ? '<span class="live-badge">Live</span>'
          : (it.soon ? '<span class="soon-badge">Soon</span>' : '');
        return '<a class="navlink' + (isCurrent ? ' active' : '') + '" href="'+href+'" data-tooltip="'+it.label+'"' + (isCurrent ? ' aria-current="page"' : '') + '>'
          + '<span class="mk-nav-ico">'+icon(it.icon)+'</span>'
          + '<span>'+it.label+'</span>'
          + badge
          + '</a>';
      }).join('');
      var collapsed = !hasActiveItem && !!savedGroups[g.group];
      return '<div class="navgroup' + (collapsed ? ' is-collapsed' : '') + '" data-group="'+g.group+'">'
        + '<button type="button" class="navgroup-toggle" aria-expanded="' + (collapsed ? 'false' : 'true') + '">'
        + '  <span class="navgroup-label">'+g.group+'</span>' + chev
        + '</button>'
        + '<div class="navgroup-items">'+items+'</div>'
        + '</div>';
    }).join('')
    + '<div class="mk-sb-empty" id="mkSbEmpty">No matching pages found.</div>';
  }

  function sidebarFooter(){
    return '<div class="sidebar-foot">'
      + '  <div class="navgroup-title">Need a hand?</div>'
      + '  <p>Ask the community, share builds and hear about updates.</p>'
      + '  <div class="mk-foot-actions">'
      + '    <a class="sidebar-discord-link" href="' + DISCORD_URL + '" target="_blank" rel="noopener">' + DISCORD_ICON + '<span>Discord</span></a>'
      + '    <a class="mk-vote-link" href="' + VOTE_URL + '" target="_blank" rel="noopener">Vote ↗</a>'
      + '  </div>'
      + '</div>';
  }

  var SIDEBAR_HTML = ''
    + '<nav class="sidebar" id="sidebar" aria-label="Wiki navigation" aria-hidden="false">'
    + '  <div class="sidebar-head">'
    + '    <a class="sidebar-brand" href="' + ROOT + '">'
    + '      <span class="sidebar-brand-text">'
    + '        <span class="sidebar-brand-name"><span class="brand-hl">Mokoko!</span> Community</span>'
    + '        <span class="sidebar-brand-sub">A quieter kind of Minecraft</span>'
    + '      </span>'
    + '    </a>'
    + '    <button class="mk-rail-toggle" id="mkRailToggle" type="button" aria-label="Collapse sidebar" title="Collapse sidebar">'
    + '      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"/></svg>'
    + '    </button>'
    + '    <button class="sidebar-close" id="sidebarClose" type="button" aria-label="Close navigation">'
    + '      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>'
    + '    </button>'
    + '  </div>'
    +      sidebarTools()
    + '  <div class="sidebar-body" id="mkSidebarBody">' + sidebarInner() + '</div>'
    +      sidebarFooter()
    + '</nav>';
  var BACKDROP_HTML = '<div class="sidebar-backdrop" id="sidebarBackdrop"></div>';

  var topbarSlot = document.getElementById('topbarSlot');
  var sidebarSlot = document.getElementById('sidebarSlot');
  var backdropSlot = document.getElementById('backdropSlot');
  var shell = document.querySelector('.shell');
  if(topbarSlot) topbarSlot.outerHTML = TOPBAR_HTML;
  if(sidebarSlot) sidebarSlot.outerHTML = SIDEBAR_HTML;
  if(backdropSlot) backdropSlot.remove();

  // ---- Copy IP & Bedrock Port Helpers ----
  function copyToClipboard(text, onDone){
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(onDone);
    } else {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.style.cssText = 'position:fixed;opacity:0';
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); onDone(); } catch (e) {}
      ta.remove();
    }
  }

  var copyIpBtn = document.getElementById('mkSbCopyIp');
  var copyIpHost = document.getElementById('mkSbIpHost');
  if (copyIpBtn && copyIpHost) {
    copyIpBtn.addEventListener('click', function(){
      copyToClipboard('play.mokoko.org', function(){
        copyIpHost.textContent = 'Copied IP!';
        setTimeout(function(){ copyIpHost.textContent = 'play.mokoko.org'; }, 1600);
      });
    });
  }

  var copyPortBtn = document.getElementById('mkSbCopyPort');
  if (copyPortBtn) {
    copyPortBtn.addEventListener('click', function(){
      copyToClipboard('18475', function(){
        copyPortBtn.textContent = 'Copied!';
        setTimeout(function(){ copyPortBtn.textContent = ':18475'; }, 1600);
      });
    });
  }

  // Hide placeholder "--/--" until assets/app.js fills live player counts
  var sbPlayers = document.getElementById('mkSbPlayers');
  if (sbPlayers) {
    new MutationObserver(function(){
      if (sbPlayers.textContent.indexOf('--') !== -1) sbPlayers.textContent = '';
    }).observe(sbPlayers, { childList: true, characterData: true, subtree: true });
  }

  // ---- Desktop Icon-Rail Collapse Toggle ----
  var railToggle = document.getElementById('mkRailToggle');
  function setRailCollapsed(collapsed){
    document.documentElement.classList.toggle('mk-rail-collapsed', collapsed);
    if (railToggle) {
      railToggle.setAttribute('aria-label', collapsed ? 'Expand sidebar' : 'Collapse sidebar');
      railToggle.title = collapsed ? 'Expand sidebar' : 'Collapse sidebar';
    }
    try { window.localStorage.setItem('mokoko-sidebar-rail', collapsed ? '1' : '0'); } catch (e) {}
  }
  if (railToggle) {
    railToggle.addEventListener('click', function(){
      setRailCollapsed(!document.documentElement.classList.contains('mk-rail-collapsed'));
    });
  }

  // ---- Persistent Collapsible Category Headers ----
  var toggles = document.querySelectorAll('#sidebar .navgroup-toggle');
  Array.prototype.forEach.call(toggles, function(btn){
    btn.addEventListener('click', function(){
      var group = btn.parentElement;
      var groupName = group.getAttribute('data-group');
      var closed = group.classList.toggle('is-collapsed');
      btn.setAttribute('aria-expanded', closed ? 'false' : 'true');
      if (groupName) {
        savedGroups[groupName] = closed;
        try { window.localStorage.setItem('mokoko-sidebar-groups', JSON.stringify(savedGroups)); } catch (e) {}
      }
    });
  });

  // ---- Instant Search Filter + Keyboard Shortcuts (/, Ctrl+K, Arrows, Enter, Esc) ----
  var searchWrap = document.getElementById('mkSbSearchWrap');
  var searchInput = document.getElementById('mkSbSearchInput');
  var clearBtn = document.getElementById('mkSbClearBtn');
  var emptyNotice = document.getElementById('mkSbEmpty');
  var kbdIndex = -1;

  function getVisibleLinks(){
    return Array.prototype.slice.call(document.querySelectorAll('#sidebar .navlink')).filter(function(a){
      return a.style.display !== 'none';
    });
  }

  function updateKbdHighlight(links){
    Array.prototype.forEach.call(document.querySelectorAll('#sidebar .navlink.is-kbd-focus'), function(el){
      el.classList.remove('is-kbd-focus');
    });
    if (kbdIndex >= 0 && links[kbdIndex]) {
      links[kbdIndex].classList.add('is-kbd-focus');
      links[kbdIndex].scrollIntoView({ block: 'nearest' });
    }
  }

  function filterSidebar(rawQuery){
    var q = (rawQuery || '').toLowerCase().trim();
    kbdIndex = -1;
    updateKbdHighlight([]);
    if (clearBtn) clearBtn.style.display = q ? 'block' : 'none';
    var anyVisible = false;
    var groups = document.querySelectorAll('#sidebar .navgroup');
    Array.prototype.forEach.call(groups, function(grp){
      var links = grp.querySelectorAll('.navlink');
      var grpMatch = false;
      Array.prototype.forEach.call(links, function(a){
        var match = a.textContent.toLowerCase().indexOf(q) !== -1;
        a.style.setProperty('display', match ? 'flex' : 'none', 'important');
        if (match) grpMatch = true;
      });
      grp.style.display = grpMatch ? '' : 'none';
      if (q && grpMatch) {
        grp.classList.remove('is-collapsed');
        var t = grp.querySelector('.navgroup-toggle');
        if (t) t.setAttribute('aria-expanded', 'true');
      }
      if (grpMatch) anyVisible = true;
    });
    if (emptyNotice) emptyNotice.style.display = anyVisible ? 'none' : 'block';
  }

  if (searchWrap && searchInput) {
    searchWrap.addEventListener('click', function(){
      if (document.documentElement.classList.contains('mk-rail-collapsed') && window.innerWidth >= 961) {
        setRailCollapsed(false);
      }
      searchInput.focus();
    });
    searchInput.addEventListener('input', function(e){ filterSidebar(e.target.value); });
    searchInput.addEventListener('keydown', function(e){
      var links = getVisibleLinks();
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        if (!links.length) return;
        kbdIndex = (kbdIndex + 1) % links.length;
        updateKbdHighlight(links);
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        if (!links.length) return;
        kbdIndex = (kbdIndex - 1 + links.length) % links.length;
        updateKbdHighlight(links);
      } else if (e.key === 'Enter') {
        var target = (kbdIndex >= 0 && links[kbdIndex]) ? links[kbdIndex] : links[0];
        if (target) {
          e.preventDefault();
          window.location.href = target.href;
        }
      } else if (e.key === 'Escape') {
        if (searchInput.value) {
          searchInput.value = '';
          filterSidebar('');
        } else {
          searchInput.blur();
        }
      }
    });
  }

  if (clearBtn && searchInput) {
    clearBtn.addEventListener('click', function(e){
      e.stopPropagation();
      searchInput.value = '';
      filterSidebar('');
      searchInput.focus();
    });
  }

  document.addEventListener('keydown', function(e){
    var tag = (e.target && e.target.tagName) || '';
    var isTyping = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || (e.target && e.target.isContentEditable);
    if ((e.key === '/' && !isTyping) || ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k')) {
      e.preventDefault();
      if (window.innerWidth >= 961 && document.documentElement.classList.contains('mk-rail-collapsed')) {
        setRailCollapsed(false);
      } else if (window.innerWidth < 961) {
        var menuBtn = document.getElementById('menuBtn');
        var sb = document.getElementById('sidebar');
        if (menuBtn && sb && sb.getAttribute('aria-hidden') === 'true') menuBtn.click();
      }
      if (searchInput) {
        searchInput.focus();
        searchInput.select();
      }
    }
  });

  // ---- Mobile Swipe-to-Close, Scroll Lock & Auto-Center Active Page ----
  var sidebarEl = document.getElementById('sidebar');
  var sidebarBody = document.getElementById('mkSidebarBody');

  function centerActiveLink(){
    if (!sidebarBody) return;
    var active = sidebarBody.querySelector('.navlink.active, .navlink[aria-current="page"]');
    if (!active) return;
    var offset = active.offsetTop - (sidebarBody.clientHeight / 2) + (active.offsetHeight / 2);
    sidebarBody.scrollTop = Math.max(0, offset);
  }
  setTimeout(centerActiveLink, 80);

  if (sidebarEl) {
    var touchStartX = 0;
    var touchStartY = 0;
    sidebarEl.addEventListener('touchstart', function(e){
      if (e.touches.length !== 1) return;
      touchStartX = e.touches[0].clientX;
      touchStartY = e.touches[0].clientY;
    }, { passive: true });

    sidebarEl.addEventListener('touchend', function(e){
      if (window.innerWidth >= 961 || !e.changedTouches.length) return;
      var dx = e.changedTouches[0].clientX - touchStartX;
      var dy = e.changedTouches[0].clientY - touchStartY;
      if (dx < -55 && Math.abs(dx) > Math.abs(dy) * 1.3) {
        var closeBtn = document.getElementById('sidebarClose');
        if (closeBtn) closeBtn.click();
      }
    }, { passive: true });

    // Lock background scroll & center active item when mobile drawer opens
    var syncMobileDrawerState = function(){
      if (window.innerWidth >= 961) {
        document.documentElement.style.overflow = '';
        return;
      }
      var isOpen = sidebarEl.classList.contains('open') ||
        document.body.classList.contains('sidebar-open') ||
        sidebarEl.getAttribute('aria-hidden') === 'false';
      document.documentElement.style.overflow = isOpen ? 'hidden' : '';
      if (isOpen) setTimeout(centerActiveLink, 40);
    };
    new MutationObserver(syncMobileDrawerState).observe(sidebarEl, { attributes: true, attributeFilter: ['class', 'aria-hidden'] });
    new MutationObserver(syncMobileDrawerState).observe(document.body, { attributes: true, attributeFilter: ['class'] });
  }

  var topbar = document.querySelector('.topbar');
  var sectionNavSlot = document.getElementById('sectionNavSlot');
  var jumpbar = document.querySelector('main .mk-jumpbar');
  if(topbar && sectionNavSlot && jumpbar){
    // Keep page-local controls out of the shared section bar; snowfall stays.
    var pageButtons = Array.prototype.slice.call(jumpbar.querySelectorAll('button:not(#snow-toggle)'));
    pageButtons.forEach(function(button){
      if(!jumpbar.contains(button)) return;
      var wrapper = button.closest('.relative');
      if(wrapper && jumpbar.contains(wrapper) && !wrapper.querySelector('#snow-toggle')){
        wrapper.remove();
      }else{
        button.remove();
      }
    });

    var pageSnowToggle = jumpbar.querySelector('#snow-toggle');
    if(pageSnowToggle && !document.body.classList.contains('home')){
      var snowWrapper = pageSnowToggle.parentElement;
      var topbarRight = topbar.querySelector('.topbar-right');
      var themeToggle = topbar.querySelector('#themeToggle');
      if(topbarRight) topbarRight.insertBefore(pageSnowToggle, themeToggle);
      if(snowWrapper && snowWrapper !== jumpbar && !snowWrapper.children.length){
        snowWrapper.remove();
      }
    }

    var sectionNav = jumpbar.querySelector('nav');
    if(sectionNav){
      Array.prototype.slice.call(jumpbar.children).forEach(function(child){
        if(!child.contains(sectionNav) &&
            !(document.body.classList.contains('home') && pageSnowToggle && child.contains(pageSnowToggle))){
          child.remove();
        }
      });
    }

    var scope = jumpbar.parentElement;
    var pageMain = document.querySelector('main');
    while(scope && scope !== document.body){
      Array.prototype.forEach.call(scope.classList || [], function(className){
        if(/^mk-[a-z]+$/.test(className) && className !== 'mk-jumpbar'){
          jumpbar.classList.add(className);
        }
      });
      if(scope === pageMain) break;
      scope = scope.parentElement;
    }
    sectionNavSlot.appendChild(jumpbar);
    document.body.classList.add('has-section-nav');
  }
  var globalSnowToggle = document.getElementById('globalSnowToggle');
  if(globalSnowToggle){
    globalSnowToggle.hidden = !!document.getElementById('snow-toggle') &&
      !document.body.classList.contains('home');
  }

  // The backdrop must live inside .shell's stacking context, otherwise it
  // paints above the mobile drawer and blurs the navigation itself.
  if(shell) shell.insertAdjacentHTML('afterbegin', BACKDROP_HTML);
  else document.body.insertAdjacentHTML('beforeend', BACKDROP_HTML);

  var themeToggle = document.getElementById('themeToggle');
  if(themeToggle){
    themeToggle.addEventListener('click', function(){
      currentTheme = currentTheme === 'frost' ? 'warm' : 'frost';
      document.documentElement.dataset.theme = currentTheme;
      themeToggle.setAttribute('aria-pressed', currentTheme === 'frost' ? 'true' : 'false');
      var swatch = themeToggle.querySelector('.theme-swatch');
      if(swatch) swatch.className = 'theme-swatch theme-swatch-' + currentTheme;
      var themeColor = document.getElementById('themeColorMeta');
      if(themeColor) themeColor.content = currentTheme === 'frost' ? '#08131d' : '#140d0a';
      try{
        window.localStorage.setItem('mokoko-theme', currentTheme);
      }catch(error){
        console.warn('Theme preference could not be saved.', error);
      }
    });
  }
})();
