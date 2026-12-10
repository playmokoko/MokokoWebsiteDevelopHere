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
  var STORE_URL = "http://store.mokoko.org/";
  var VOTE_URL = "https://minecraftservers.org/vote/692405";
  var DISCORD_ICON = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.317 4.37a19.79 19.79 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.865-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.618-1.25.077.077 0 0 0-.078-.037 19.736 19.736 0 0 0-4.885 1.515.07.07 0 0 0-.032.028C.533 9.046-.319 13.58.099 18.058a.082.082 0 0 0 .031.056 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.873-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128c.126-.094.252-.192.372-.291a.074.074 0 0 1 .078-.011c3.928 1.793 8.18 1.793 12.061 0a.074.074 0 0 1 .079.01c.12.099.246.198.373.292a.077.077 0 0 1-.007.128 12.3 12.3 0 0 1-1.873.891.077.077 0 0 0-.04.107c.36.698.772 1.363 1.225 1.993a.076.076 0 0 0 .084.029 19.84 19.84 0 0 0 6.002-3.03.077.077 0 0 0 .032-.056c.501-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.029ZM8.02 15.331c-1.183 0-2.157-1.086-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.211 0 2.176 1.096 2.157 2.419 0 1.333-.956 2.419-2.157 2.419Zm7.975 0c-1.183 0-2.157-1.086-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.211 0 2.176 1.096 2.157 2.419 0 1.333-.946 2.419-2.157 2.419Z"/></svg>';

  var stylesheet = document.querySelector('link[rel="stylesheet"][href*="style.css"]');
  var ROOT = stylesheet ? new URL('../', stylesheet.href).pathname : "../";
  var currentTheme = document.documentElement.dataset.theme === 'frost' ? 'frost' : 'warm';

  var isRailCollapsed = false;
  var savedGroups = {};
  try {
    isRailCollapsed = window.localStorage.getItem('mokoko-sidebar-rail') === '1';
    savedGroups = JSON.parse(window.localStorage.getItem('mokoko-sidebar-groups') || '{}') || {};
  } catch (e) {}

  if (isRailCollapsed && window.innerWidth >= 961) {
    document.documentElement.classList.add('mk-rail-collapsed');
  }

  // ---- Cool Bento Glass & Lantern Sidebar Styles ----
  if (!document.getElementById('mk-sidebar-upgrade-css')) {
    var sbStyle = document.createElement('style');
    sbStyle.id = 'mk-sidebar-upgrade-css';
    sbStyle.textContent = ''
      + '#sidebar {'
      + '  --sb-accent: #f2b857;'
      + '  --sb-accent-2: #e0636b;'
      + '  --sb-accent-rgb: 242, 184, 87;'
      + '  --sb-live: #7dbf8a;'
      + '  --sb-live-rgb: 125, 191, 138;'
      + '  --sb-bg: radial-gradient(140% 55% at 0% 0%, rgba(242, 184, 87, 0.13) 0%, transparent 55%),'
      + '           radial-gradient(120% 50% at 100% 100%, rgba(224, 99, 107, 0.09) 0%, transparent 55%),'
      + '           linear-gradient(180deg, #1b110d 0%, #120b09 100%);'
      + '  --sb-card: rgba(44, 30, 23, 0.62);'
      + '  --sb-card-hi: rgba(58, 40, 31, 0.85);'
      + '  --sb-text: #dfceb6;'
      + '  --sb-text-hi: #fff6e8;'
      + '  --sb-muted: #9b8670;'
      + '  background: var(--sb-bg) !important;'
      + '  border-right: 1px solid rgba(var(--sb-accent-rgb), 0.2) !important;'
      + '  box-shadow: 10px 0 36px rgba(0, 0, 0, 0.55) !important;'
      + '  padding-bottom: env(safe-area-inset-bottom, 0px);'
      + '  transition: width .22s ease, transform .26s cubic-bezier(.22,1,.36,1) !important;'
      + '}'
      + '[data-theme="frost"] #sidebar {'
      + '  --sb-accent: #7dd3fc;'
      + '  --sb-accent-2: #38bdf8;'
      + '  --sb-accent-rgb: 125, 211, 252;'
      + '  --sb-live: #34d399;'
      + '  --sb-live-rgb: 52, 211, 153;'
      + '  --sb-bg: radial-gradient(140% 55% at 0% 0%, rgba(56, 189, 248, 0.14) 0%, transparent 55%),'
      + '           radial-gradient(120% 50% at 100% 100%, rgba(129, 140, 248, 0.09) 0%, transparent 55%),'
      + '           linear-gradient(180deg, #0b1826 0%, #071019 100%);'
      + '  --sb-card: rgba(17, 36, 56, 0.62);'
      + '  --sb-card-hi: rgba(24, 49, 75, 0.85);'
      + '  --sb-text: #cbd5e1;'
      + '  --sb-text-hi: #f8fafc;'
      + '  --sb-muted: #7ea6c4;'
      + '}'
      + '[data-theme="light"] #sidebar {'
      + '  --sb-accent: #b56c12;'
      + '  --sb-accent-2: #a8323e;'
      + '  --sb-accent-rgb: 181, 108, 18;'
      + '  --sb-live: #2b6a3d;'
      + '  --sb-live-rgb: 43, 106, 61;'
      + '  --sb-bg: linear-gradient(180deg, #fcf6ec 0%, #f3e8d6 100%);'
      + '  --sb-card: rgba(255, 250, 242, 0.88);'
      + '  --sb-card-hi: #ffffff;'
      + '  --sb-text: #4a3525;'
      + '  --sb-text-hi: #1f140d;'
      + '  --sb-muted: #7a5f49;'
      + '  box-shadow: 6px 0 24px rgba(60, 40, 20, 0.1) !important;'
      + '}'
      /* Brand Header */
      + '#sidebar .sidebar-head {'
      + '  padding: 14px 14px 10px !important;'
      + '  border-bottom: none !important;'
      + '  display: flex !important;'
      + '  align-items: center !important;'
      + '  justify-content: space-between !important;'
      + '  gap: 8px;'
      + '}'
      + '#sidebar .mk-brand-lockup {'
      + '  display: flex;'
      + '  align-items: center;'
      + '  gap: 10px;'
      + '  text-decoration: none;'
      + '  min-width: 0;'
      + '}'
      + '#sidebar .mk-brand-emblem {'
      + '  width: 34px;'
      + '  height: 34px;'
      + '  border-radius: 11px;'
      + '  background: linear-gradient(135deg, var(--sb-accent) 0%, var(--sb-accent-2) 100%);'
      + '  color: #140d0a;'
      + '  display: grid;'
      + '  place-items: center;'
      + '  font-family: "Fraunces", Georgia, serif;'
      + '  font-weight: 800;'
      + '  font-size: 17px;'
      + '  flex-shrink: 0;'
      + '  box-shadow: 0 4px 14px rgba(var(--sb-accent-rgb), 0.35), inset 0 1px 0 rgba(255,255,255,0.45);'
      + '}'
      + '#sidebar .mk-brand-meta {'
      + '  display: flex;'
      + '  flex-direction: column;'
      + '  min-width: 0;'
      + '}'
      + '#sidebar .mk-brand-title {'
      + '  font-family: "Fraunces", Georgia, serif;'
      + '  font-size: 15.5px;'
      + '  font-weight: 800;'
      + '  color: var(--sb-text-hi);'
      + '  line-height: 1.15;'
      + '  white-space: nowrap;'
      + '}'
      + '#sidebar .mk-brand-title span { color: var(--sb-accent); }'
      + '#sidebar .mk-brand-sub {'
      + '  font-size: 11px;'
      + '  color: var(--sb-muted);'
      + '  white-space: nowrap;'
      + '  overflow: hidden;'
      + '  text-overflow: ellipsis;'
      + '}'
      /* Desktop Rail Collapse Button */
      + '#sidebar .mk-rail-toggle {'
      + '  display: none;'
      + '  width: 28px;'
      + '  height: 28px;'
      + '  border-radius: 9px;'
      + '  border: 1px solid rgba(var(--sb-accent-rgb), 0.24);'
      + '  background: var(--sb-card);'
      + '  color: var(--sb-text);'
      + '  align-items: center;'
      + '  justify-content: center;'
      + '  cursor: pointer;'
      + '  flex-shrink: 0;'
      + '  transition: background .18s ease, color .18s ease, border-color .18s ease;'
      + '}'
      + '#sidebar .mk-rail-toggle:hover {'
      + '  background: rgba(var(--sb-accent-rgb), 0.16);'
      + '  border-color: rgba(var(--sb-accent-rgb), 0.5);'
      + '  color: var(--sb-accent);'
      + '}'
      + '#sidebar .mk-rail-toggle svg { width: 14px; height: 14px; transition: transform .22s ease; }'
      /* Server Card + 3 Quick-Action Bento Tiles */
      + '#sidebar .mk-sb-hub {'
      + '  padding: 0 12px 12px;'
      + '  display: flex;'
      + '  flex-direction: column;'
      + '  gap: 8px;'
      + '}'
      + '#sidebar .mk-server-card {'
      + '  padding: 9px 10px;'
      + '  border-radius: 14px;'
      + '  background: var(--sb-card);'
      + '  border: 1px solid rgba(var(--sb-accent-rgb), 0.22);'
      + '  box-shadow: inset 0 1px 0 rgba(255, 244, 226, 0.06);'
      + '  display: flex;'
      + '  flex-direction: column;'
      + '  gap: 7px;'
      + '}'
      + '#sidebar .mk-server-top {'
      + '  display: flex;'
      + '  align-items: center;'
      + '  justify-content: space-between;'
      + '  font-size: 10.5px;'
      + '  font-weight: 700;'
      + '  letter-spacing: 0.04em;'
      + '  text-transform: uppercase;'
      + '  color: var(--sb-muted);'
      + '}'
      + '#sidebar .mk-live-pill {'
      + '  display: inline-flex;'
      + '  align-items: center;'
      + '  gap: 6px;'
      + '  color: var(--sb-live);'
      + '}'
      + '#sidebar .mk-live-dot {'
      + '  width: 7px;'
      + '  height: 7px;'
      + '  border-radius: 50%;'
      + '  background: var(--sb-live);'
      + '  box-shadow: 0 0 8px var(--sb-live);'
      + '}'
      + '#sidebar .mk-copy-row {'
      + '  display: flex;'
      + '  gap: 6px;'
      + '}'
      + '#sidebar .mk-copy-btn {'
      + '  display: flex;'
      + '  align-items: center;'
      + '  justify-content: space-between;'
      + '  padding: 6px 9px;'
      + '  border-radius: 9px;'
      + '  background: rgba(0, 0, 0, 0.25);'
      + '  border: 1px solid rgba(var(--sb-accent-rgb), 0.18);'
      + '  color: var(--sb-text-hi);'
      + '  font-family: "JetBrains Mono", ui-monospace, monospace;'
      + '  font-size: 11.5px;'
      + '  font-weight: 600;'
      + '  cursor: pointer;'
      + '  transition: background .18s ease, border-color .18s ease, transform .15s ease;'
      + '}'
      + '[data-theme="light"] #sidebar .mk-copy-btn { background: rgba(255, 255, 255, 0.75); }'
      + '#sidebar .mk-copy-btn:hover {'
      + '  background: rgba(var(--sb-accent-rgb), 0.15);'
      + '  border-color: rgba(var(--sb-accent-rgb), 0.48);'
      + '}'
      + '#sidebar .mk-copy-ip { flex: 1; min-width: 0; }'
      + '#sidebar .mk-copy-ip span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }'
      + '#sidebar .mk-copy-port { flex-shrink: 0; color: var(--sb-accent); }'
      + '#sidebar .mk-quick-dock {'
      + '  display: grid;'
      + '  grid-template-columns: repeat(3, 1fr);'
      + '  gap: 6px;'
      + '}'
      + '#sidebar .mk-dock-tile {'
      + '  display: flex;'
      + '  flex-direction: column;'
      + '  align-items: center;'
      + '  justify-content: center;'
      + '  gap: 4px;'
      + '  padding: 8px 4px;'
      + '  border-radius: 12px;'
      + '  background: var(--sb-card);'
      + '  border: 1px solid rgba(var(--sb-accent-rgb), 0.16);'
      + '  color: var(--sb-text);'
      + '  text-decoration: none;'
      + '  font-size: 11px;'
      + '  font-weight: 700;'
      + '  transition: transform .18s ease, background .18s ease, border-color .18s ease, color .18s ease;'
      + '}'
      + '#sidebar .mk-dock-tile svg { width: 15px; height: 15px; color: var(--sb-accent); }'
      + '#sidebar .mk-dock-tile:hover {'
      + '  transform: translateY(-2px);'
      + '  background: var(--sb-card-hi);'
      + '  border-color: rgba(var(--sb-accent-rgb), 0.42);'
      + '  color: var(--sb-text-hi);'
      + '}'
      /* Scrollable Bento Categories */
      + '#sidebar .sidebar-body {'
      + '  padding: 4px 12px 16px !important;'
      + '  display: flex;'
      + '  flex-direction: column;'
      + '  gap: 10px;'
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
      + '#sidebar .navgroup {'
      + '  margin: 0 !important;'
      + '  padding: 7px;'
      + '  border-radius: 15px;'
      + '  background: var(--sb-card);'
      + '  border: 1px solid rgba(var(--sb-accent-rgb), 0.14);'
      + '  box-shadow: inset 0 1px 0 rgba(255, 244, 226, 0.04);'
      + '}'
      + '#sidebar .navgroup-toggle {'
      + '  width: 100%;'
      + '  display: flex;'
      + '  align-items: center;'
      + '  justify-content: space-between;'
      + '  padding: 4px 6px 6px;'
      + '  background: transparent;'
      + '  border: none;'
      + '  color: var(--sb-accent);'
      + '  font-size: 10.5px;'
      + '  font-weight: 800;'
      + '  letter-spacing: 0.09em;'
      + '  text-transform: uppercase;'
      + '  cursor: pointer;'
      + '}'
      + '#sidebar .navgroup-left {'
      + '  display: flex;'
      + '  align-items: center;'
      + '  gap: 6px;'
      + '}'
      + '#sidebar .navgroup-count {'
      + '  font-family: "JetBrains Mono", ui-monospace, monospace;'
      + '  font-size: 9.5px;'
      + '  font-weight: 700;'
      + '  padding: 1px 5px;'
      + '  border-radius: 999px;'
      + '  background: rgba(var(--sb-accent-rgb), 0.14);'
      + '  color: var(--sb-accent);'
      + '}'
      + '#sidebar .navgroup-chev {'
      + '  width: 12px;'
      + '  height: 12px;'
      + '  opacity: 0.75;'
      + '  transition: transform .2s ease;'
      + '}'
      + '#sidebar .navgroup.is-collapsed .navgroup-toggle { padding-bottom: 4px; }'
      + '#sidebar .navgroup.is-collapsed .navgroup-chev { transform: rotate(-90deg); }'
      + '#sidebar .navgroup.is-collapsed .navgroup-items { display: none; }'
      + '#sidebar .navgroup-items {'
      + '  display: flex;'
      + '  flex-direction: column;'
      + '  gap: 3px;'
      + '}'
      /* Guide Links & Icon Medallions */
      + '#sidebar .navlink {'
      + '  position: relative;'
      + '  display: flex !important;'
      + '  align-items: center;'
      + '  gap: 10px;'
      + '  padding: 6px 8px !important;'
      + '  border-radius: 11px !important;'
      + '  color: var(--sb-text) !important;'
      + '  font-size: 13.5px;'
      + '  font-weight: 600;'
      + '  border: 1px solid transparent;'
      + '  transition: background .18s ease, color .18s ease, transform .18s ease, border-color .18s ease !important;'
      + '}'
      + '#sidebar .navlink:hover {'
      + '  background: rgba(var(--sb-accent-rgb), 0.1) !important;'
      + '  border-color: rgba(var(--sb-accent-rgb), 0.22) !important;'
      + '  color: var(--sb-text-hi) !important;'
      + '  transform: translateX(3px);'
      + '}'
      + '#sidebar .mk-nav-ico {'
      + '  width: 28px;'
      + '  height: 28px;'
      + '  border-radius: 9px;'
      + '  display: grid;'
      + '  place-items: center;'
      + '  background: rgba(0, 0, 0, 0.24);'
      + '  border: 1px solid rgba(var(--sb-accent-rgb), 0.14);'
      + '  color: var(--sb-muted);'
      + '  flex-shrink: 0;'
      + '  transition: all .18s ease;'
      + '}'
      + '[data-theme="light"] #sidebar .mk-nav-ico { background: rgba(166, 114, 28, 0.08); }'
      + '#sidebar .mk-nav-ico svg { width: 14px !important; height: 14px !important; }'
      + '#sidebar .navlink:hover .mk-nav-ico {'
      + '  background: rgba(var(--sb-accent-rgb), 0.18);'
      + '  border-color: rgba(var(--sb-accent-rgb), 0.35);'
      + '  color: var(--sb-accent);'
      + '}'
      /* Active Page Lantern Highlight */
      + '#sidebar .navlink.active, #sidebar .navlink[aria-current="page"] {'
      + '  background: linear-gradient(90deg, rgba(var(--sb-accent-rgb), 0.24) 0%, rgba(var(--sb-accent-rgb), 0.06) 100%) !important;'
      + '  border-color: rgba(var(--sb-accent-rgb), 0.38) !important;'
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
      + '  background: linear-gradient(135deg, var(--sb-accent) 0%, var(--sb-accent-2) 100%);'
      + '  border-color: transparent;'
      + '  color: #140d0a;'
      + '  box-shadow: 0 0 14px rgba(var(--sb-accent-rgb), 0.45);'
      + '}'
      /* LIVE & Soon Pills */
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
      + '  border-radius: 999px;'
      + '  background: rgba(var(--sb-live-rgb), 0.16);'
      + '  color: var(--sb-live);'
      + '  border: 1px solid rgba(var(--sb-live-rgb), 0.38);'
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
      + '  border-radius: 999px;'
      + '  background: rgba(var(--sb-accent-rgb), 0.15);'
      + '  color: var(--sb-accent);'
      + '  border: 1px solid rgba(var(--sb-accent-rgb), 0.3);'
      + '}'
      /* Thumb-Zone Footer */
      + '#sidebar .sidebar-foot {'
      + '  margin: 4px 12px 12px !important;'
      + '  padding: 10px !important;'
      + '  border-radius: 15px;'
      + '  background: linear-gradient(145deg, rgba(88, 101, 242, 0.16), rgba(var(--sb-accent-rgb), 0.08)) !important;'
      + '  border: 1px solid rgba(var(--sb-accent-rgb), 0.22) !important;'
      + '}'
      + '#sidebar .mk-foot-row {'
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
      + '  box-shadow: 0 6px 16px rgba(88, 101, 242, 0.35);'
      + '}'
      + '#sidebar .mk-store-link {'
      + '  display: inline-flex;'
      + '  align-items: center;'
      + '  justify-content: center;'
      + '  padding: 8px 11px;'
      + '  border-radius: 10px;'
      + '  background: rgba(var(--sb-accent-rgb), 0.16);'
      + '  border: 1px solid rgba(var(--sb-accent-rgb), 0.35);'
      + '  color: var(--sb-accent);'
      + '  font-size: 12.5px;'
      + '  font-weight: 700;'
      + '  text-decoration: none;'
      + '  white-space: nowrap;'
      + '  transition: background .18s ease, transform .18s ease;'
      + '}'
      + '#sidebar .mk-store-link:hover {'
      + '  background: rgba(var(--sb-accent-rgb), 0.26);'
      + '  transform: translateY(-1px);'
      + '}'
      /* Mobile Touch Targets */
      + '@media (max-width: 960px), (hover: none) {'
      + '  #sidebar .navlink { min-height: 44px; padding-top: 8px !important; padding-bottom: 8px !important; }'
      + '  #sidebar .navgroup-toggle { min-height: 36px; }'
      + '  #sidebar .mk-copy-btn { min-height: 38px; }'
      + '}'
      /* Desktop Icon-Rail Collapse Mode */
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
      + '    padding: 12px 8px !important;'
      + '  }'
      + '  html.mk-rail-collapsed #sidebar .mk-brand-lockup,'
      + '  html.mk-rail-collapsed #sidebar .mk-sb-hub,'
      + '  html.mk-rail-collapsed #sidebar .navgroup-toggle,'
      + '  html.mk-rail-collapsed #sidebar .navlink > span:not(.mk-nav-ico),'
      + '  html.mk-rail-collapsed #sidebar .sidebar-foot .navgroup-title,'
      + '  html.mk-rail-collapsed #sidebar .sidebar-foot p,'
      + '  html.mk-rail-collapsed #sidebar .sidebar-discord-link span,'
      + '  html.mk-rail-collapsed #sidebar .mk-store-link { display: none !important; }'
      + '  html.mk-rail-collapsed #sidebar .mk-rail-toggle svg { transform: rotate(180deg); }'
      + '  html.mk-rail-collapsed #sidebar .sidebar-body { padding: 4px 8px 12px !important; gap: 6px; }'
      + '  html.mk-rail-collapsed #sidebar .navgroup { padding: 4px; background: transparent; border-color: transparent; }'
      + '  html.mk-rail-collapsed #sidebar .navgroup.is-collapsed .navgroup-items { display: flex !important; }'
      + '  html.mk-rail-collapsed #sidebar .navlink { justify-content: center; padding: 4px !important; }'
      + '  html.mk-rail-collapsed #sidebar .navlink:hover { transform: none; }'
      + '  html.mk-rail-collapsed #sidebar .mk-nav-ico { width: 36px; height: 36px; }'
      + '  html.mk-rail-collapsed #sidebar .navlink:hover::after {'
      + '    content: attr(data-tooltip);'
      + '    position: absolute;'
      + '    left: calc(100% + 10px);'
      + '    top: 50%;'
      + '    transform: translateY(-50%);'
      + '    padding: 5px 10px;'
      + '    border-radius: 9px;'
      + '    background: #1b110d;'
      + '    color: #fff6e8;'
      + '    border: 1px solid rgba(var(--sb-accent-rgb), 0.38);'
      + '    font-size: 12px;'
      + '    font-weight: 700;'
      + '    white-space: nowrap;'
      + '    box-shadow: 0 8px 20px rgba(0,0,0,0.48);'
      + '    z-index: 1000;'
      + '    pointer-events: none;'
      + '  }'
      + '  html.mk-rail-collapsed #sidebar .sidebar-foot { margin: 4px 8px 10px !important; padding: 6px !important; }'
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

  function sidebarHub(){
    return '<div class="mk-sb-hub">'
      + '  <div class="mk-server-card">'
      + '    <div class="mk-server-top">'
      + '      <span class="mk-live-pill"><span class="mk-live-dot" aria-hidden="true"></span>Java & Bedrock</span>'
      + '      <span data-player-count="ratio" id="mkSbPlayers"></span>'
      + '    </div>'
      + '    <div class="mk-copy-row">'
      + '      <button type="button" class="mk-copy-btn mk-copy-ip" id="mkSbCopyIp" title="Copy server address: play.mokoko.org">'
      + '        <span id="mkSbIpText">play.mokoko.org</span>'
      + '      </button>'
      + '      <button type="button" class="mk-copy-btn mk-copy-port" id="mkSbCopyPort" title="Copy Bedrock port: 18475">:18475</button>'
      + '    </div>'
      + '  </div>'
      + '  <div class="mk-quick-dock">'
      + '    <a class="mk-dock-tile" href="' + ROOT + 'getting-started/joining">' + icon('<path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/><path d="M10 17l5-5-5-5"/><path d="M15 12H3"/>') + '<span>Join</span></a>'
      + '    <a class="mk-dock-tile" href="' + ROOT + 'community/ranks">' + icon('<path d="M12 2l3 6.5 7 .8-5 5 1.3 7-6.3-3.4L6.7 21.3 8 14.3l-5-5 7-.8L12 2z"/>') + '<span>Ranks</span></a>'
      + '    <a class="mk-dock-tile" href="' + VOTE_URL + '" target="_blank" rel="noopener">' + icon('<path d="M9 12l2 2 4-4"/><rect x="3" y="4" width="18" height="16" rx="2"/>') + '<span>Vote</span></a>'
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
        + '  <span class="navgroup-left"><span>'+g.group+'</span><span class="navgroup-count">'+g.items.length+'</span></span>'
        +    chev
        + '</button>'
        + '<div class="navgroup-items">'+items+'</div>'
        + '</div>';
    }).join('');
  }

  function sidebarFooter(){
    return '<div class="sidebar-foot">'
      + '  <div class="navgroup-title">Need a hand?</div>'
      + '  <p>Ask the community, share builds and hear about updates.</p>'
      + '  <div class="mk-foot-row">'
      + '    <a class="sidebar-discord-link" href="' + DISCORD_URL + '" target="_blank" rel="noopener">' + DISCORD_ICON + '<span>Discord</span></a>'
      + '    <a class="mk-store-link" href="' + STORE_URL + '" target="_blank" rel="noopener">Store ↗</a>'
      + '  </div>'
      + '</div>';
  }

  var SIDEBAR_HTML = ''
    + '<nav class="sidebar" id="sidebar" aria-label="Wiki navigation" aria-hidden="false">'
    + '  <div class="sidebar-head">'
    + '    <a class="mk-brand-lockup" href="' + ROOT + '">'
    + '      <span class="mk-brand-emblem">M</span>'
    + '      <span class="mk-brand-meta">'
    + '        <span class="mk-brand-title"><span>Mokoko!</span> Wiki</span>'
    + '        <span class="mk-brand-sub">Chill survival at your pace</span>'
    + '      </span>'
    + '    </a>'
    + '    <button class="mk-rail-toggle" id="mkRailToggle" type="button" aria-label="Collapse sidebar" title="Collapse sidebar">'
    + '      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"/></svg>'
    + '    </button>'
    + '    <button class="sidebar-close" id="sidebarClose" type="button" aria-label="Close navigation">'
    + '      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>'
    + '    </button>'
    + '  </div>'
    +      sidebarHub()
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
  var copyIpText = document.getElementById('mkSbIpText');
  if (copyIpBtn && copyIpText) {
    copyIpBtn.addEventListener('click', function(){
      copyToClipboard('play.mokoko.org', function(){
        copyIpText.textContent = 'Copied IP!';
        setTimeout(function(){ copyIpText.textContent = 'play.mokoko.org'; }, 1600);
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

  var sbPlayers = document.getElementById('mkSbPlayers');
  if (sbPlayers) {
    new MutationObserver(function(){
      if (sbPlayers.textContent.indexOf('--') !== -1) sbPlayers.textContent = '';
    }).observe(sbPlayers, { childList: true, characterData: true, subtree: true });
  }

  // ---- Desktop Icon-Rail Collapse Toggle ----
  var railToggle = document.getElementById('mkRailToggle');
  if (railToggle) {
    railToggle.addEventListener('click', function(){
      var collapsed = !document.documentElement.classList.contains('mk-rail-collapsed');
      document.documentElement.classList.toggle('mk-rail-collapsed', collapsed);
      railToggle.setAttribute('aria-label', collapsed ? 'Expand sidebar' : 'Collapse sidebar');
      railToggle.title = collapsed ? 'Expand sidebar' : 'Collapse sidebar';
      try { window.localStorage.setItem('mokoko-sidebar-rail', collapsed ? '1' : '0'); } catch (e) {}
    });
  }

  // ---- Persistent Collapsible Bento Cards ----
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
