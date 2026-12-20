/* =====================================================================
   Job Application Tracker — Dual-Mode Frontend (Spring Boot + Demo Mode)
   Zero-dependency ES6+ app that connects to /api/applications when served
   by Spring Boot and seamlessly uses localStorage on GitHub Pages.
   ===================================================================== */

(() => {
  'use strict';

  const STORAGE_KEY_DATA = 'jobtracker.applications.v1';
  const STORAGE_KEY_SETTINGS = 'jobtracker.settings.v1';
  const STORAGE_KEY_THEME = 'jobtracker.theme.v1';
  const STORAGE_KEY_BANNER_DISMISSED = 'jobtracker.bannerDismissed.v1';

  const STATUSES = ['APPLIED', 'INTERVIEW', 'OFFER', 'REJECTED'];
  const STATUS_META = {
    APPLIED:   { label: 'Applied',   badge: 'badge-applied',   dot: 'var(--applied-dot)',   color: '#3b82f6' },
    INTERVIEW: { label: 'Interview', badge: 'badge-interview', dot: 'var(--interview-dot)', color: '#f59e0b' },
    OFFER:     { label: 'Offer',     badge: 'badge-offer',     dot: 'var(--offer-dot)',     color: '#10b981' },
    REJECTED:  { label: 'Rejected',  badge: 'badge-rejected',  dot: 'var(--rejected-dot)',  color: '#f43f5e' },
  };

  const VIEW_META = {
    dashboard:    { title: 'Dashboard',      subtitle: 'Overview of your active job search pipeline' },
    applications: { title: 'Applications',   subtitle: 'Search, filter, update, and export all tracked roles' },
    board:        { title: 'Kanban Board',   subtitle: 'Drag and drop applications across interview stages' },
    analytics:    { title: 'Analytics',      subtitle: 'Pipeline conversion metrics, locations, and velocity' },
    settings:     { title: 'Settings & API', subtitle: 'Configure Spring Boot API, backups, and GitHub Pages' },
  };

  const AVATAR_GRADIENTS = [
    ['#4f46e5', '#6366f1'],
    ['#0284c7', '#0ea5e9'],
    ['#059669', '#10b981'],
    ['#d97706', '#f59e0b'],
    ['#dc2626', '#f43f5e'],
    ['#7c3aed', '#a855f7'],
    ['#0d9488', '#14b8a6'],
    ['#475569', '#64748b'],
  ];

  // Seed data relative to current date so charts & follow-ups stay realistic
  function daysAgoIso(days) {
    const d = new Date();
    d.setHours(12, 0, 0, 0);
    d.setDate(d.getDate() - days);
    return d.toISOString().slice(0, 10);
  }

  function createSeedApplications() {
    return [
      {
        id: 1,
        companyName: 'Google',
        jobRole: 'Java Software Engineer',
        jobLocation: 'Hyderabad',
        appliedDate: daysAgoIso(3),
        status: 'INTERVIEW',
        jobLink: 'https://careers.google.com/',
        notes: 'Technical phone screen scheduled for next week. Revise DSA trees, graphs, and Spring Boot concurrency basics.',
      },
      {
        id: 2,
        companyName: 'Microsoft',
        jobRole: 'Backend Developer (Java)',
        jobLocation: 'Bengaluru',
        appliedDate: daysAgoIso(6),
        status: 'OFFER',
        jobLink: 'https://careers.microsoft.com/',
        notes: 'Final HR round completed. Verbal offer received — reviewing compensation breakdown and joining timeline.',
      },
      {
        id: 3,
        companyName: 'Amazon',
        jobRole: 'SDE I - Platform Services',
        jobLocation: 'Hyderabad',
        appliedDate: daysAgoIso(11),
        status: 'APPLIED',
        jobLink: 'https://www.amazon.jobs/',
        notes: 'Applied with employee referral. Follow up with recruiter if no OA link arrives within two weeks.',
      },
      {
        id: 4,
        companyName: 'Atlassian',
        jobRole: 'Graduate Software Engineer',
        jobLocation: 'Remote',
        appliedDate: daysAgoIso(15),
        status: 'INTERVIEW',
        jobLink: 'https://www.atlassian.com/company/careers',
        notes: 'Passed coding assessment (3/3). System design + values interview coming up.',
      },
      {
        id: 5,
        companyName: 'Razorpay',
        jobRole: 'Software Engineer - Payments',
        jobLocation: 'Bengaluru',
        appliedDate: daysAgoIso(22),
        status: 'APPLIED',
        jobLink: 'https://razorpay.com/jobs/',
        notes: 'Highlighted REST API validation and Spring Data JPA project work in resume.',
      },
      {
        id: 6,
        companyName: 'Stripe',
        jobRole: 'Backend Engineer',
        jobLocation: 'Remote',
        appliedDate: daysAgoIso(34),
        status: 'REJECTED',
        jobLink: 'https://stripe.com/jobs',
        notes: 'Automated rejection after initial screen. Revisit in 6 months with production API experience.',
      },
      {
        id: 7,
        companyName: 'Flipkart',
        jobRole: 'Java Developer',
        jobLocation: 'Bengaluru',
        appliedDate: daysAgoIso(40),
        status: 'INTERVIEW',
        jobLink: 'https://www.flipkartcareers.com/',
        notes: 'Machine coding round complete; hiring manager discussion pending slot confirmation.',
      },
      {
        id: 8,
        companyName: 'Infosys',
        jobRole: 'Specialist Programmer',
        jobLocation: 'Pune',
        appliedDate: daysAgoIso(49),
        status: 'OFFER',
        jobLink: 'https://www.infosys.com/careers/',
        notes: 'Offer letter received. Valid for acceptance until end of month.',
      },
      {
        id: 9,
        companyName: 'Zoho',
        jobRole: 'Member Technical Staff',
        jobLocation: 'Chennai',
        appliedDate: daysAgoIso(62),
        status: 'APPLIED',
        jobLink: 'https://www.zoho.com/careers/',
        notes: 'Applied directly on careers portal. Preparing core Java OOP & SQL queries.',
      },
      {
        id: 10,
        companyName: 'Oracle',
        jobRole: 'Applications Developer',
        jobLocation: 'Hyderabad',
        appliedDate: daysAgoIso(74),
        status: 'REJECTED',
        jobLink: 'https://www.oracle.com/careers/',
        notes: 'Position closed internally after round 2.',
      },
      {
        id: 11,
        companyName: 'Swiggy',
        jobRole: 'SDE - Backend',
        jobLocation: 'Bengaluru',
        appliedDate: daysAgoIso(9),
        status: 'APPLIED',
        jobLink: 'https://careers.swiggy.com/',
        notes: 'Submitted via LinkedIn Easy Apply and messaged the engineering manager.',
      },
      {
        id: 12,
        companyName: 'TCS',
        jobRole: 'Java Spring Boot Developer',
        jobLocation: 'Chennai',
        appliedDate: daysAgoIso(92),
        status: 'APPLIED',
        jobLink: 'https://www.tcs.com/careers',
        notes: 'Profile shortlisted in portal; waiting for technical slot email.',
      },
    ];
  }

  // Application State
  const state = {
    applications: [],
    mode: 'demo', // 'api' | 'demo'
    activeView: 'dashboard',
    searchQuery: '',
    statusFilter: 'ALL',
    locationFilter: '',
    boardLocationFilter: '',
    sortBy: 'date-desc',
    selectedAppId: null,
    editingAppId: null,
    pendingConfirm: null,
    settings: loadSettings(),
    lastDeleted: null,
    draggedId: null,
  };

  // DOM Cache helper
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  // Utility helpers
  function escapeHtml(value) {
    return String(value ?? '')
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;')
      .replaceAll("'", '&#39;');
  }

  function safeHttpUrl(raw) {
    if (!raw || !String(raw).trim()) return '';
    try {
      const parsed = new URL(String(raw).trim());
      return parsed.protocol === 'http:' || parsed.protocol === 'https:' ? parsed.href : '';
    } catch {
      return '';
    }
  }

  function getInitials(name) {
    const clean = String(name || '?').trim();
    const parts = clean.split(/\s+/).filter(Boolean);
    if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
    return clean.slice(0, 2).toUpperCase();
  }

  function getAvatarStyle(name) {
    const str = String(name || '');
    let hash = 0;
    for (let i = 0; i < str.length; i++) hash = (hash * 31 + str.charCodeAt(i)) >>> 0;
    const [a, b] = AVATAR_GRADIENTS[hash % AVATAR_GRADIENTS.length];
    return `background: linear-gradient(135deg, ${a}, ${b});`;
  }

  function formatDate(iso) {
    if (!iso) return '—';
    const parts = String(iso).split('-').map(Number);
    if (parts.length !== 3) return iso;
    const d = new Date(parts[0], parts[1] - 1, parts[2]);
    if (Number.isNaN(d.getTime())) return iso;
    return d.toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' });
  }

  function getDaysAgo(iso) {
    if (!iso) return null;
    const parts = String(iso).split('-').map(Number);
    if (parts.length !== 3) return null;
    const applied = new Date(parts[0], parts[1] - 1, parts[2]);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const diff = Math.round((today - applied) / 86400000);
    return Number.isNaN(diff) ? null : diff;
  }

  function formatRelativeDays(iso) {
    const diff = getDaysAgo(iso);
    if (diff === null) return '';
    if (diff === 0) return 'Today';
    if (diff === 1) return 'Yesterday';
    if (diff < 0) return `In ${Math.abs(diff)}d`;
    return `${diff}d ago`;
  }

  function statusBadgeHtml(status) {
    const meta = STATUS_META[status] || STATUS_META.APPLIED;
    return `<span class="badge ${meta.badge}">${escapeHtml(meta.label)}</span>`;
  }

  function normalizeBaseUrl(url) {
    return String(url || '').trim().replace(/\/+$/, '');
  }

  function apiEndpoint(path = '') {
    const base = normalizeBaseUrl(state.settings.apiBaseUrl);
    return `${base}/api/applications${path}`;
  }

  // Settings & LocalStorage
  function loadSettings() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY_SETTINGS) || '{}');
      return {
        storageMode: ['auto', 'api', 'local'].includes(saved.storageMode) ? saved.storageMode : 'auto',
        apiBaseUrl: typeof saved.apiBaseUrl === 'string' ? saved.apiBaseUrl : '',
      };
    } catch {
      return { storageMode: 'auto', apiBaseUrl: '' };
    }
  }

  function saveSettings() {
    try {
      localStorage.setItem(STORAGE_KEY_SETTINGS, JSON.stringify(state.settings));
    } catch {
      // ignore quota errors
    }
  }

  function readLocalApplications() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY_DATA);
      if (!raw) {
        const seed = createSeedApplications();
        localStorage.setItem(STORAGE_KEY_DATA, JSON.stringify(seed));
        return seed;
      }
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return createSeedApplications();
    }
  }

  function writeLocalApplications(list) {
    localStorage.setItem(STORAGE_KEY_DATA, JSON.stringify(list));
  }

  function nextLocalId(list) {
    const max = list.reduce((acc, item) => Math.max(acc, Number(item.id) || 0), 0);
    return max + 1;
  }

  // Network helper with timeout
  async function fetchJson(url, options = {}, timeoutMs = 3000) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    try {
      const res = await fetch(url, {
        ...options,
        signal: controller.signal,
        headers: {
          Accept: 'application/json',
          ...(options.body ? { 'Content-Type': 'application/json' } : {}),
          ...(options.headers || {}),
        },
      });
      const text = await res.text();
      let data = null;
      if (text) {
        try {
          data = JSON.parse(text);
        } catch {
          data = null;
        }
      }
      if (!res.ok) {
        const err = new Error(data?.message || `HTTP ${res.status}`);
        err.status = res.status;
        err.fieldErrors = data?.errors || null;
        throw err;
      }
      return data;
    } finally {
      clearTimeout(timer);
    }
  }

  function isLikelyStaticHost() {
    if (window.location.protocol === 'file:') return true;
    const host = window.location.hostname || '';
    return host.endsWith('github.io') || host.endsWith('githubusercontent.com');
  }

  // Data Service (Dual-Mode Adapter)
  async function connectAndLoad() {
    const pref = state.settings.storageMode;
    const hasCustomUrl = Boolean(normalizeBaseUrl(state.settings.apiBaseUrl));

    if (pref === 'local') {
      state.mode = 'demo';
      state.applications = readLocalApplications();
      updateModeUi();
      renderAll();
      return;
    }

    const shouldProbeApi = pref === 'api' || hasCustomUrl || !isLikelyStaticHost();
    if (shouldProbeApi) {
      try {
        const data = await fetchJson(apiEndpoint(), {}, 2600);
        if (Array.isArray(data)) {
          state.mode = 'api';
          state.applications = data;
          updateModeUi();
          renderAll();
          return;
        }
      } catch (err) {
        if (pref === 'api') {
          showToast(`API unreachable (${err.message}). Showing local browser data.`, 'error');
        }
      }
    }

    state.mode = 'demo';
    state.applications = readLocalApplications();
    updateModeUi();
    renderAll();
  }

  async function createApplication(payload) {
    if (state.mode === 'api') {
      const created = await fetchJson(apiEndpoint(), {
        method: 'POST',
        body: JSON.stringify(payload),
      }, 6000);
      state.applications.unshift(created);
      return created;
    }
    const created = { ...payload, id: nextLocalId(state.applications) };
    state.applications.unshift(created);
    writeLocalApplications(state.applications);
    return created;
  }

  async function updateApplication(id, payload) {
    if (state.mode === 'api') {
      const updated = await fetchJson(apiEndpoint(`/${encodeURIComponent(id)}`), {
        method: 'PUT',
        body: JSON.stringify(payload),
      }, 6000);
      state.applications = state.applications.map((a) => (String(a.id) === String(id) ? updated : a));
      return updated;
    }
    const updated = { ...payload, id: Number(id) || id };
    state.applications = state.applications.map((a) => (String(a.id) === String(id) ? updated : a));
    writeLocalApplications(state.applications);
    return updated;
  }

  async function deleteApplication(id) {
    const existing = state.applications.find((a) => String(a.id) === String(id));
    if (!existing) return null;
    if (state.mode === 'api') {
      await fetchJson(apiEndpoint(`/${encodeURIComponent(id)}`), { method: 'DELETE' }, 6000);
    }
    state.applications = state.applications.filter((a) => String(a.id) !== String(id));
    if (state.mode === 'demo') writeLocalApplications(state.applications);
    return existing;
  }

  // Filtering & Sorting
  function getFilteredApplications({ includeStatus = true, locationOverride = null } = {}) {
    const q = state.searchQuery.trim().toLowerCase();
    const locFilter = locationOverride !== null ? locationOverride : state.locationFilter;

    let list = state.applications.filter((app) => {
      if (includeStatus && state.statusFilter !== 'ALL' && app.status !== state.statusFilter) return false;
      if (locFilter && (app.jobLocation || '').trim().toLowerCase() !== locFilter.toLowerCase()) return false;
      if (q) {
        const haystack = [
          app.companyName,
          app.jobRole,
          app.jobLocation,
          app.status,
          app.notes,
        ].join(' ').toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });

    const order = { APPLIED: 0, INTERVIEW: 1, OFFER: 2, REJECTED: 3 };
    list = [...list].sort((a, b) => {
      switch (state.sortBy) {
        case 'date-asc':
          return String(a.appliedDate || '').localeCompare(String(b.appliedDate || ''));
        case 'company-asc':
          return String(a.companyName || '').localeCompare(String(b.companyName || ''));
        case 'company-desc':
          return String(b.companyName || '').localeCompare(String(a.companyName || ''));
        case 'status':
          return (order[a.status] ?? 9) - (order[b.status] ?? 9)
            || String(b.appliedDate || '').localeCompare(String(a.appliedDate || ''));
        case 'date-desc':
        default:
          return String(b.appliedDate || '').localeCompare(String(a.appliedDate || ''))
            || (Number(b.id) || 0) - (Number(a.id) || 0);
      }
    });
    return list;
  }

  function getStatusCounts(list = state.applications) {
    const counts = { ALL: list.length, APPLIED: 0, INTERVIEW: 0, OFFER: 0, REJECTED: 0 };
    for (const app of list) {
      if (counts[app.status] !== undefined) counts[app.status] += 1;
    }
    return counts;
  }

  function getUniqueLocations() {
    const set = new Map();
    for (const app of state.applications) {
      const loc = (app.jobLocation || '').trim();
      if (loc && !set.has(loc.toLowerCase())) set.set(loc.toLowerCase(), loc);
    }
    return Array.from(set.values()).sort((a, b) => a.localeCompare(b));
  }

  // Theme
  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    $('#themeLabel').textContent = theme === 'dark' ? 'Light' : 'Dark';
    try {
      localStorage.setItem(STORAGE_KEY_THEME, theme);
    } catch {
      // ignore
    }
  }

  function initTheme() {
    const saved = localStorage.getItem(STORAGE_KEY_THEME);
    if (saved === 'dark' || saved === 'light') {
      applyTheme(saved);
    } else {
      const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
      applyTheme(prefersDark ? 'dark' : 'light');
    }
  }

  // Navigation
  function navigateTo(view) {
    const target = VIEW_META[view] ? view : 'dashboard';
    state.activeView = target;

    $$('.view').forEach((el) => el.classList.toggle('active', el.id === `view-${target}`));
    $$('.nav-item[data-nav]').forEach((el) => el.classList.toggle('active', el.dataset.nav === target));

    $('#pageTitle').textContent = VIEW_META[target].title;
    $('#pageSubtitle').textContent = VIEW_META[target].subtitle;

    closeMobileSidebar();
    if (window.location.hash !== `#${target}`) {
      history.replaceState(null, '', `#${target}`);
    }
    renderAll();
  }

  function openMobileSidebar() {
    $('#sidebar').classList.add('open');
    $('#sidebarBackdrop').classList.add('open');
  }

  function closeMobileSidebar() {
    $('#sidebar').classList.remove('open');
    $('#sidebarBackdrop').classList.remove('open');
  }

  // Update Connection Mode UI
  function updateModeUi() {
    const dot = $('#modeDot');
    const label = $('#modeLabel');
    const sub = $('#modeSub');
    const badge = $('#settingsModeBadge');
    const banner = $('#demoBanner');
    const dismissed = sessionStorage.getItem(STORAGE_KEY_BANNER_DISMISSED) === '1';

    if (state.mode === 'api') {
      dot.className = 'mode-dot live';
      label.textContent = 'Live Spring Boot API';
      sub.textContent = normalizeBaseUrl(state.settings.apiBaseUrl) || window.location.host || '/api/applications';
      badge.className = 'badge badge-offer';
      badge.textContent = 'Live API';
      banner.classList.add('hidden');
    } else {
      dot.className = 'mode-dot demo';
      label.textContent = 'Browser Demo Mode';
      sub.textContent = 'Saved in localStorage';
      badge.className = 'badge badge-applied';
      badge.textContent = 'Demo Mode';
      banner.classList.toggle('hidden', dismissed);
    }

    $('#storageModeSelect').value = state.settings.storageMode;
    $('#apiBaseUrlInput').value = state.settings.apiBaseUrl;
  }

  // Master Render
  function renderAll() {
    const counts = getStatusCounts();
    $('#navCountAll').textContent = counts.ALL;
    $('#navCountInterview').textContent = counts.INTERVIEW;

    syncLocationDropdowns();

    if (state.activeView === 'dashboard') renderDashboard();
    if (state.activeView === 'applications') renderApplicationsView();
    if (state.activeView === 'board') renderKanbanBoard();
    if (state.activeView === 'analytics') renderAnalyticsView();
  }

  function syncLocationDropdowns() {
    const locations = getUniqueLocations();
    const fill = (selectId, currentVal) => {
      const select = $(selectId);
      if (!select) return;
      const options = ['<option value="">All locations</option>']
        .concat(locations.map((loc) => `<option value="${escapeHtml(loc)}">${escapeHtml(loc)}</option>`));
      select.innerHTML = options.join('');
      select.value = locations.includes(currentVal) ? currentVal : '';
    };
    fill('#locationFilterSelect', state.locationFilter);
    fill('#boardLocationFilter', state.boardLocationFilter);
  }

  // Dashboard Renderer
  function renderDashboard() {
    const apps = state.applications;
    const counts = getStatusCounts(apps);
    const total = counts.ALL;
    const responded = counts.INTERVIEW + counts.OFFER + counts.REJECTED;
    const responseRate = total ? Math.round((responded / total) * 100) : 0;
    const interviewRate = total ? Math.round(((counts.INTERVIEW + counts.OFFER) / total) * 100) : 0;

    $('#kpiGrid').innerHTML = `
      <div class="kpi-card">
        <div class="kpi-top">
          <span class="kpi-label">Total Applications</span>
          <div class="kpi-icon kpi-icon-indigo">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/></svg>
          </div>
        </div>
        <div class="kpi-value">${total}</div>
        <div class="kpi-meta">${counts.APPLIED} awaiting initial response</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-top">
          <span class="kpi-label">Active Interviews</span>
          <div class="kpi-icon kpi-icon-amber">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>
          </div>
        </div>
        <div class="kpi-value">${counts.INTERVIEW}</div>
        <div class="kpi-meta">${interviewRate}% progressed past screening</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-top">
          <span class="kpi-label">Offers Received</span>
          <div class="kpi-icon kpi-icon-emerald">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><path d="m9 11 3 3L22 4"/></svg>
          </div>
        </div>
        <div class="kpi-value">${counts.OFFER}</div>
        <div class="kpi-meta">${total ? Math.round((counts.OFFER / total) * 100) : 0}% offer conversion rate</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-top">
          <span class="kpi-label">Response Rate</span>
          <div class="kpi-icon kpi-icon-blue">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
          </div>
        </div>
        <div class="kpi-value">${responseRate}%</div>
        <div class="kpi-meta">${responded} of ${total} received feedback</div>
      </div>
    `;

    renderTimelineChart(apps);
    renderStatusDonut(counts);
    renderPipelineFunnel(counts);
    renderFollowUpQueue(apps);

    const recent = [...apps]
      .sort((a, b) => String(b.appliedDate || '').localeCompare(String(a.appliedDate || '')) || (Number(b.id) || 0) - (Number(a.id) || 0))
      .slice(0, 6);
    $('#recentAppsContainer').innerHTML = recent.length
      ? buildTableHtml(recent, { compact: true })
      : buildEmptyState('No applications yet', 'Add your first job application to populate your dashboard and analytics.', true);
    bindTableEvents($('#recentAppsContainer'));
  }

  function renderTimelineChart(apps) {
    const wrap = $('#timelineChart');
    if (!apps.length) {
      wrap.innerHTML = buildEmptyState('No timeline data', 'Applications will appear here grouped by month.');
      return;
    }

    const buckets = new Map();
    for (const app of apps) {
      if (!app.appliedDate || app.appliedDate.length < 7) continue;
      const key = app.appliedDate.slice(0, 7);
      buckets.set(key, (buckets.get(key) || 0) + 1);
    }

    const sortedKeys = Array.from(buckets.keys()).sort();
    const recentKeys = sortedKeys.slice(-6);
    $('#timelineRangeChip').textContent = recentKeys.length > 1
      ? `Last ${recentKeys.length} months`
      : 'Latest month';

    const data = recentKeys.map((key) => {
      const [y, m] = key.split('-').map(Number);
      const label = new Date(y, m - 1, 1).toLocaleDateString(undefined, { month: 'short', year: '2-digit' });
      return { label, value: buckets.get(key) };
    });

    wrap.innerHTML = buildBarChartSvg(data, '#4f46e5', '#818cf8');
  }

  function buildBarChartSvg(data, colorTop, colorBottom) {
    const width = 560;
    const height = 210;
    const pad = { top: 24, right: 16, bottom: 32, left: 30 };
    const plotW = width - pad.left - pad.right;
    const plotH = height - pad.top - pad.bottom;
    const maxVal = Math.max(...data.map((d) => d.value), 1);
    const gridSteps = Math.min(maxVal, 4);
    const gradId = `barGrad_${Math.random().toString(36).slice(2, 7)}`;

    let grid = '';
    for (let i = 0; i <= gridSteps; i++) {
      const y = pad.top + plotH - (plotH * i) / gridSteps;
      const tick = Math.round((maxVal * i) / gridSteps);
      grid += `<line class="chart-grid-line" x1="${pad.left}" y1="${y}" x2="${width - pad.right}" y2="${y}" />`;
      grid += `<text class="chart-axis-text" x="${pad.left - 8}" y="${y + 4}" text-anchor="end">${tick}</text>`;
    }

    const step = plotW / data.length;
    const barW = Math.min(48, Math.max(18, step * 0.56));

    const bars = data.map((d, idx) => {
      const barH = Math.max(4, (d.value / maxVal) * plotH);
      const x = pad.left + step * idx + (step - barW) / 2;
      const y = pad.top + plotH - barH;
      return `
        <g class="chart-bar">
          <title>${escapeHtml(d.label)}: ${d.value} application${d.value === 1 ? '' : 's'}</title>
          <rect x="${x}" y="${y}" width="${barW}" height="${barH}" rx="7" fill="url(#${gradId})" />
          <text class="chart-value-text" x="${x + barW / 2}" y="${y - 7}" text-anchor="middle">${d.value}</text>
          <text class="chart-axis-text" x="${x + barW / 2}" y="${height - 10}" text-anchor="middle">${escapeHtml(d.label)}</text>
        </g>`;
    }).join('');

    return `
      <svg class="svg-chart" viewBox="0 0 ${width} ${height}" role="img" aria-label="Bar chart">
        <defs>
          <linearGradient id="${gradId}" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="${colorTop}" />
            <stop offset="100%" stop-color="${colorBottom}" stop-opacity="0.78" />
          </linearGradient>
        </defs>
        ${grid}
        ${bars}
      </svg>`;
  }

  function renderStatusDonut(counts) {
    const container = $('#statusDonut');
    const total = counts.ALL;
    const radius = 58;
    const circumference = 2 * Math.PI * radius;

    let offset = 0;
    const segments = STATUSES.map((status) => {
      const count = counts[status];
      if (!total || !count) return '';
      const frac = count / total;
      const dash = frac * circumference;
      const seg = `<circle class="donut-segment" data-status="${status}"
        cx="82" cy="82" r="${radius}" fill="none" stroke="${STATUS_META[status].color}"
        stroke-width="19" stroke-dasharray="${dash} ${circumference - dash}" stroke-dashoffset="${-offset}">
        <title>${STATUS_META[status].label}: ${count}</title>
      </circle>`;
      offset += dash;
      return seg;
    }).join('');

    const legend = STATUSES.map((status) => {
      const count = counts[status];
      const pct = total ? Math.round((count / total) * 100) : 0;
      return `
        <button type="button" class="legend-row" data-filter-status="${status}">
          <span class="legend-left">
            <span class="legend-dot" style="background:${STATUS_META[status].color}"></span>
            <span>${STATUS_META[status].label}</span>
          </span>
          <span class="legend-right">
            <strong>${count}</strong>
            <span>${pct}%</span>
          </span>
        </button>`;
    }).join('');

    container.innerHTML = `
      <div class="donut-svg-wrap">
        <svg viewBox="0 0 164 164" role="img" aria-label="Status breakdown donut chart">
          <circle cx="82" cy="82" r="${radius}" fill="none" stroke="var(--bg-subtle)" stroke-width="19"></circle>
          ${segments}
        </svg>
        <div class="donut-center">
          <strong>${total}</strong>
          <span>Total</span>
        </div>
      </div>
      <div class="donut-legend">${legend}</div>
    `;

    $$('[data-filter-status], .donut-segment', container).forEach((el) => {
      el.addEventListener('click', () => {
        const status = el.dataset.filterStatus || el.dataset.status;
        if (status) {
          state.statusFilter = status;
          navigateTo('applications');
        }
      });
    });
  }

  function renderPipelineFunnel(counts) {
    const total = counts.ALL || 1;
    const stages = [
      { label: 'Applied (Total Pipeline)', count: counts.ALL, pct: counts.ALL ? 100 : 0, color: '#3b82f6' },
      { label: 'Reached Interview', count: counts.INTERVIEW + counts.OFFER, pct: counts.ALL ? Math.round(((counts.INTERVIEW + counts.OFFER) / total) * 100) : 0, color: '#f59e0b' },
      { label: 'Received Offer', count: counts.OFFER, pct: counts.ALL ? Math.round((counts.OFFER / total) * 100) : 0, color: '#10b981' },
      { label: 'Closed / Rejected', count: counts.REJECTED, pct: counts.ALL ? Math.round((counts.REJECTED / total) * 100) : 0, color: '#f43f5e' },
    ];
    $('#pipelineFunnel').innerHTML = stages.map((s) => `
      <div class="funnel-step">
        <div class="funnel-head">
          <strong>${s.label}</strong>
          <span>${s.count} (${s.pct}%)</span>
        </div>
        <div class="funnel-track">
          <div class="funnel-fill" style="width:${s.pct}%; background:${s.color};"></div>
        </div>
      </div>
    `).join('');
  }

  function renderFollowUpQueue(apps) {
    const queue = apps
      .filter((a) => a.status === 'INTERVIEW' || (a.status === 'APPLIED' && (getDaysAgo(a.appliedDate) ?? 0) >= 7))
      .sort((a, b) => (a.status === 'INTERVIEW' ? -1 : 1) - (b.status === 'INTERVIEW' ? -1 : 1)
        || String(a.appliedDate || '').localeCompare(String(b.appliedDate || '')));

    $('#followUpCountChip').textContent = `${queue.length} item${queue.length === 1 ? '' : 's'}`;
    const el = $('#followUpList');

    if (!queue.length) {
      el.innerHTML = buildEmptyState('All caught up', 'No pending interviews or overdue follow-ups right now.');
      return;
    }

    el.innerHTML = queue.slice(0, 6).map((app) => {
      const tag = app.status === 'INTERVIEW'
        ? 'Interview in progress'
        : `Applied ${formatRelativeDays(app.appliedDate)} — consider following up`;
      return `
        <button type="button" class="activity-item" data-open-id="${escapeHtml(app.id)}">
          <div class="company-avatar" style="${getAvatarStyle(app.companyName)}">${escapeHtml(getInitials(app.companyName))}</div>
          <div class="activity-main">
            <div class="activity-title">${escapeHtml(app.companyName)} · ${escapeHtml(app.jobRole)}</div>
            <div class="activity-meta">${escapeHtml(tag)}</div>
          </div>
          ${statusBadgeHtml(app.status)}
        </button>`;
    }).join('');

    $$('[data-open-id]', el).forEach((btn) => {
      btn.addEventListener('click', () => openDetailDrawer(btn.dataset.openId));
    });
  }

  // Applications Table View
  function renderApplicationsView() {
    const matchingNoStatus = getFilteredApplications({ includeStatus: false });
    const counts = getStatusCounts(matchingNoStatus);

    const pills = [
      { key: 'ALL', label: 'All' },
      ...STATUSES.map((s) => ({ key: s, label: STATUS_META[s].label })),
    ];
    $('#statusFilterPills').innerHTML = pills.map((p) => `
      <button type="button" class="filter-pill ${state.statusFilter === p.key ? 'active' : ''}" data-status-pill="${p.key}">
        <span>${p.label}</span>
        <span class="filter-pill-count">${counts[p.key]}</span>
      </button>
    `).join('');

    $$('[data-status-pill]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.statusFilter = btn.dataset.statusPill;
        renderApplicationsView();
      });
    });

    const filtered = getFilteredApplications();
    const hasFilters = state.statusFilter !== 'ALL' || state.locationFilter || state.searchQuery.trim();
    $('#clearFiltersBtn').classList.toggle('hidden', !hasFilters);
    $('#tableResultSummary').textContent = `Showing ${filtered.length} of ${state.applications.length} application${state.applications.length === 1 ? '' : 's'}`;

    const container = $('#applicationsTableContainer');
    container.innerHTML = filtered.length
      ? buildTableHtml(filtered, { compact: false })
      : buildEmptyState(
          hasFilters ? 'No matching applications' : 'Your tracker is empty',
          hasFilters ? 'Try clearing your search or status filter.' : 'Add your first job application to get started.',
          !hasFilters
        );
    bindTableEvents(container);
  }

  function buildTableHtml(list, { compact = false } = {}) {
    const rows = list.map((app) => {
      const safeUrl = safeHttpUrl(app.jobLink);
      return `
        <tr data-row-id="${escapeHtml(app.id)}">
          <td>
            <div class="company-cell">
              <div class="company-avatar" style="${getAvatarStyle(app.companyName)}">${escapeHtml(getInitials(app.companyName))}</div>
              <div>
                <div class="company-name">${escapeHtml(app.companyName)}</div>
                <div class="role-sub">${escapeHtml(app.jobRole)}</div>
              </div>
            </div>
          </td>
          <td>${escapeHtml(app.jobLocation || '—')}</td>
          <td class="date-cell" title="${escapeHtml(app.appliedDate)}">${escapeHtml(formatDate(app.appliedDate))}</td>
          <td>
            ${compact
              ? statusBadgeHtml(app.status)
              : `<select class="status-select-inline s-${escapeHtml(app.status)}" data-quick-status="${escapeHtml(app.id)}" aria-label="Change status for ${escapeHtml(app.companyName)}">
                  ${STATUSES.map((s) => `<option value="${s}" ${app.status === s ? 'selected' : ''}>${STATUS_META[s].label}</option>`).join('')}
                </select>`
            }
          </td>
          ${compact ? '' : `
          <td>
            <div class="row-actions">
              ${safeUrl ? `<a href="${escapeHtml(safeUrl)}" target="_blank" rel="noopener noreferrer" class="icon-btn icon-btn-sm" title="Open job posting" data-stop-row>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><path d="M15 3h6v6"/><path d="M10 14 21 3"/></svg>
              </a>` : ''}
              <button type="button" class="icon-btn icon-btn-sm" title="Edit" data-edit-id="${escapeHtml(app.id)}" data-stop-row>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/></svg>
              </button>
              <button type="button" class="icon-btn icon-btn-sm icon-btn-danger" title="Delete" data-delete-id="${escapeHtml(app.id)}" data-stop-row>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
              </button>
            </div>
          </td>`}
        </tr>`;
    }).join('');

    return `
      <table class="data-table">
        <thead>
          <tr>
            <th>Company &amp; Role</th>
            <th>Location</th>
            <th>Applied Date</th>
            <th>Status</th>
            ${compact ? '' : '<th style="text-align:right">Actions</th>'}
          </tr>
        </thead>
        <tbody>${rows}</tbody>
      </table>`;
  }

  function bindTableEvents(root) {
    if (!root) return;
    $$('tr[data-row-id]', root).forEach((tr) => {
      tr.addEventListener('click', (e) => {
        if (e.target.closest('[data-stop-row]') || e.target.closest('[data-quick-status]')) return;
        openDetailDrawer(tr.dataset.rowId);
      });
    });
    $$('[data-quick-status]', root).forEach((sel) => {
      sel.addEventListener('click', (e) => e.stopPropagation());
      sel.addEventListener('change', async () => {
        await quickChangeStatus(sel.dataset.quickStatus, sel.value);
      });
    });
    $$('[data-edit-id]', root).forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        openAppModal(btn.dataset.editId);
      });
    });
    $$('[data-delete-id]', root).forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        requestDelete(btn.dataset.deleteId);
      });
    });
    const cta = $('[data-empty-add]', root);
    if (cta) cta.addEventListener('click', () => openAppModal(null));
  }

  // Kanban Board View
  function renderKanbanBoard() {
    const filtered = getFilteredApplications({ includeStatus: false, locationOverride: state.boardLocationFilter });
    const board = $('#kanbanBoard');

    board.innerHTML = STATUSES.map((status) => {
      const items = filtered.filter((a) => a.status === status);
      const meta = STATUS_META[status];
      return `
        <div class="kanban-col" data-drop-status="${status}">
          <div class="kanban-col-header">
            <div class="kanban-col-title">
              <span class="kanban-dot" style="background:${meta.dot}"></span>
              <span>${meta.label}</span>
              <span class="kanban-count">${items.length}</span>
            </div>
            <button type="button" class="icon-btn icon-btn-sm" title="Add to ${meta.label}" data-add-status="${status}">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M12 5v14M5 12h14"/></svg>
            </button>
          </div>
          <div class="kanban-cards">
            ${items.length ? items.map((app) => `
              <article class="kanban-card" draggable="true" data-card-id="${escapeHtml(app.id)}">
                <div class="kanban-card-top">
                  <div class="company-avatar" style="${getAvatarStyle(app.companyName)}">${escapeHtml(getInitials(app.companyName))}</div>
                  <div class="kanban-card-info">
                    <div class="kanban-card-company">${escapeHtml(app.companyName)}</div>
                    <div class="kanban-card-role">${escapeHtml(app.jobRole)}</div>
                  </div>
                </div>
                <div class="kanban-card-meta">
                  <span>${escapeHtml(app.jobLocation || 'Unspecified')} · ${escapeHtml(formatRelativeDays(app.appliedDate))}</span>
                  <select class="kanban-move-select" data-move-id="${escapeHtml(app.id)}" aria-label="Move ${escapeHtml(app.companyName)} status">
                    ${STATUSES.map((s) => `<option value="${s}" ${app.status === s ? 'selected' : ''}>${STATUS_META[s].label}</option>`).join('')}
                  </select>
                </div>
              </article>
            `).join('') : '<div class="kanban-empty">Drop an application here</div>'}
          </div>
        </div>`;
    }).join('');

    $$('[data-add-status]', board).forEach((btn) => {
      btn.addEventListener('click', () => openAppModal(null, btn.dataset.addStatus));
    });

    $$('[data-move-id]', board).forEach((sel) => {
      sel.addEventListener('click', (e) => e.stopPropagation());
      sel.addEventListener('change', async () => {
        await quickChangeStatus(sel.dataset.moveId, sel.value);
      });
    });

    $$('.kanban-card', board).forEach((card) => {
      card.addEventListener('click', (e) => {
        if (e.target.closest('.kanban-move-select')) return;
        openDetailDrawer(card.dataset.cardId);
      });
      card.addEventListener('dragstart', () => {
        state.draggedId = card.dataset.cardId;
        card.classList.add('dragging');
      });
      card.addEventListener('dragend', () => {
        state.draggedId = null;
        card.classList.remove('dragging');
        $$('.kanban-col', board).forEach((c) => c.classList.remove('drag-over'));
      });
    });

    $$('.kanban-col', board).forEach((col) => {
      col.addEventListener('dragover', (e) => {
        e.preventDefault();
        col.classList.add('drag-over');
      });
      col.addEventListener('dragleave', (e) => {
        if (!col.contains(e.relatedTarget)) col.classList.remove('drag-over');
      });
      col.addEventListener('drop', async (e) => {
        e.preventDefault();
        col.classList.remove('drag-over');
        if (state.draggedId) {
          await quickChangeStatus(state.draggedId, col.dataset.dropStatus);
        }
      });
    });
  }

  // Analytics View
  function renderAnalyticsView() {
    const apps = state.applications;
    const counts = getStatusCounts(apps);
    const total = apps.length;
    const ages = apps.map((a) => getDaysAgo(a.appliedDate)).filter((n) => n !== null && n >= 0);
    const avgAge = ages.length ? Math.round(ages.reduce((s, n) => s + n, 0) / ages.length) : 0;
    const uniqueLocations = getUniqueLocations().length;
    const winRate = (counts.OFFER + counts.REJECTED)
      ? Math.round((counts.OFFER / (counts.OFFER + counts.REJECTED)) * 100)
      : 0;

    $('#analyticsKpiGrid').innerHTML = `
      <div class="kpi-card">
        <div class="kpi-top"><span class="kpi-label">Avg Application Age</span><div class="kpi-icon kpi-icon-indigo"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg></div></div>
        <div class="kpi-value">${avgAge}d</div>
        <div class="kpi-meta">Across ${total} tracked applications</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-top"><span class="kpi-label">Locations Targeted</span><div class="kpi-icon kpi-icon-blue"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg></div></div>
        <div class="kpi-value">${uniqueLocations}</div>
        <div class="kpi-meta">Unique cities &amp; remote roles</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-top"><span class="kpi-label">Offer vs Rejection</span><div class="kpi-icon kpi-icon-emerald"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 17l6-6 4 4 8-8"/><path d="M17 7h4v4"/></svg></div></div>
        <div class="kpi-value">${winRate}%</div>
        <div class="kpi-meta">${counts.OFFER} offers · ${counts.REJECTED} rejections</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-top"><span class="kpi-label">Interview Pipeline</span><div class="kpi-icon kpi-icon-amber"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg></div></div>
        <div class="kpi-value">${counts.INTERVIEW}</div>
        <div class="kpi-meta">Active interview loops</div>
      </div>
    `;

    // Locations Bar List
    const locMap = new Map();
    for (const app of apps) {
      const loc = (app.jobLocation || 'Unspecified').trim();
      locMap.set(loc, (locMap.get(loc) || 0) + 1);
    }
    const topLocs = Array.from(locMap.entries()).sort((a, b) => b[1] - a[1]).slice(0, 6);
    renderHorizontalBars($('#locationsChart'), topLocs, total);

    // Weekday Activity Chart
    const weekdayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const weekdayCounts = new Array(7).fill(0);
    for (const app of apps) {
      if (!app.appliedDate) continue;
      const parts = app.appliedDate.split('-').map(Number);
      if (parts.length !== 3) continue;
      const day = new Date(parts[0], parts[1] - 1, parts[2]).getDay();
      if (!Number.isNaN(day)) weekdayCounts[day] += 1;
    }
    const wdData = weekdayNames.map((label, i) => ({ label, value: weekdayCounts[i] }));
    $('#weekdayChart').innerHTML = total
      ? buildBarChartSvg(wdData, '#0ea5e9', '#38bdf8')
      : buildEmptyState('No weekday data', 'Add applications to visualize your weekly cadence.');

    // Stage Matrix
    const matrixRows = STATUSES.map((s) => {
      const list = apps.filter((a) => a.status === s);
      const pct = total ? Math.round((list.length / total) * 100) : 0;
      const sAges = list.map((a) => getDaysAgo(a.appliedDate)).filter((n) => n !== null && n >= 0);
      const sAvg = sAges.length ? `${Math.round(sAges.reduce((acc, n) => acc + n, 0) / sAges.length)}d` : '—';
      return `
        <tr style="cursor:default">
          <td>${statusBadgeHtml(s)}</td>
          <td class="mono"><strong>${list.length}</strong></td>
          <td class="mono">${pct}%</td>
          <td class="mono">${sAvg}</td>
        </tr>`;
    }).join('');
    $('#stageMatrixContainer').innerHTML = `
      <table class="data-table" style="min-width:360px">
        <thead><tr><th>Stage</th><th>Count</th><th>Share</th><th>Avg Age</th></tr></thead>
        <tbody>${matrixRows}</tbody>
      </table>`;

    // Popular Roles
    const roleMap = new Map();
    for (const app of apps) {
      const role = (app.jobRole || 'Unspecified').trim();
      roleMap.set(role, (roleMap.get(role) || 0) + 1);
    }
    const topRoles = Array.from(roleMap.entries()).sort((a, b) => b[1] - a[1]).slice(0, 6);
    renderHorizontalBars($('#rolesChart'), topRoles, total);
  }

  function renderHorizontalBars(el, entries, total) {
    if (!entries.length) {
      el.innerHTML = buildEmptyState('No data yet', 'Add applications to unlock this breakdown.');
      return;
    }
    const maxVal = Math.max(...entries.map((e) => e[1]), 1);
    el.innerHTML = entries.map(([label, count]) => `
      <div class="bar-item">
        <div class="bar-item-head">
          <span>${escapeHtml(label)}</span>
          <span>${count} (${total ? Math.round((count / total) * 100) : 0}%)</span>
        </div>
        <div class="bar-track">
          <div class="bar-fill" style="width:${Math.max(4, (count / maxVal) * 100)}%"></div>
        </div>
      </div>
    `).join('');
  }

  function buildEmptyState(title, message, showAddButton = false) {
    return `
      <div class="empty-state">
        <div class="empty-state-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18"/></svg>
        </div>
        <h3>${escapeHtml(title)}</h3>
        <p>${escapeHtml(message)}</p>
        ${showAddButton ? '<button type="button" class="btn btn-primary btn-sm" data-empty-add>Add Application</button>' : ''}
      </div>`;
  }

  // Detail Drawer
  function openDetailDrawer(id) {
    const app = state.applications.find((a) => String(a.id) === String(id));
    if (!app) return;
    state.selectedAppId = app.id;

    const avatar = $('#drawerAvatar');
    avatar.style.cssText = getAvatarStyle(app.companyName);
    avatar.textContent = getInitials(app.companyName);
    $('#drawerCompanyTitle').textContent = app.companyName;
    $('#drawerRoleSubtitle').textContent = app.jobRole;

    const safeUrl = safeHttpUrl(app.jobLink);
    const stageIdx = { APPLIED: 0, INTERVIEW: 1, OFFER: 2, REJECTED: -1 }[app.status] ?? 0;
    const stepHtml = ['APPLIED', 'INTERVIEW', 'OFFER'].map((s, idx) => {
      let cls = '';
      if (app.status === s) cls = 'current';
      else if (stageIdx > idx) cls = 'done';
      return `<button type="button" class="stepper-step ${cls}" data-drawer-status="${s}">${STATUS_META[s].label}</button>`;
    }).join('');

    $('#drawerBody').innerHTML = `
      <div>
        <div class="form-label" style="margin-bottom:8px">Pipeline Stage</div>
        <div class="stepper">${stepHtml}</div>
        <div style="margin-top:8px; display:flex; align-items:center; justify-content:space-between;">
          ${statusBadgeHtml(app.status)}
          ${app.status !== 'REJECTED'
            ? '<button type="button" class="btn-link" style="color:var(--rejected-fg)" data-drawer-status="REJECTED">Mark as Rejected</button>'
            : '<button type="button" class="btn-link" data-drawer-status="APPLIED">Reopen as Applied</button>'}
        </div>
      </div>

      <div class="detail-grid">
        <div class="detail-box">
          <label>Location</label>
          <strong>${escapeHtml(app.jobLocation || 'Not specified')}</strong>
        </div>
        <div class="detail-box">
          <label>Applied Date</label>
          <strong>${escapeHtml(formatDate(app.appliedDate))} <span style="font-weight:500;color:var(--text-muted)">(${escapeHtml(formatRelativeDays(app.appliedDate))})</span></strong>
        </div>
        <div class="detail-box">
          <label>Record ID</label>
          <strong class="mono">#${escapeHtml(app.id)}</strong>
        </div>
        <div class="detail-box">
          <label>Job Posting</label>
          <strong>${safeUrl
            ? `<a href="${escapeHtml(safeUrl)}" target="_blank" rel="noopener noreferrer" class="btn-link">Open Link ↗</a>`
            : 'No URL saved'}</strong>
        </div>
      </div>

      <div>
        <div class="form-label" style="margin-bottom:8px">Notes &amp; Prep Details</div>
        <div class="notes-box">${app.notes ? escapeHtml(app.notes) : '<span style="color:var(--text-muted)">No notes added yet. Click Edit Application to add interview prep notes or recruiter contacts.</span>'}</div>
      </div>
    `;

    $$('[data-drawer-status]', $('#drawerBody')).forEach((btn) => {
      btn.addEventListener('click', async () => {
        await quickChangeStatus(app.id, btn.dataset.drawerStatus);
        openDetailDrawer(app.id);
      });
    });

    $('#detailDrawerBackdrop').classList.remove('hidden');
    $('#detailDrawer').classList.remove('hidden');
  }

  function closeDetailDrawer() {
    $('#detailDrawerBackdrop').classList.add('hidden');
    $('#detailDrawer').classList.add('hidden');
    state.selectedAppId = null;
  }

  // Add / Edit Modal
  function openAppModal(id = null, defaultStatus = 'APPLIED') {
    clearFormErrors();
    state.editingAppId = id;
    const isEdit = id !== null && id !== undefined;
    const app = isEdit ? state.applications.find((a) => String(a.id) === String(id)) : null;

    $('#appModalTitle').textContent = isEdit ? 'Edit Job Application' : 'Add Job Application';
    $('#appModalSaveBtn').textContent = isEdit ? 'Save Changes' : 'Save Application';

    $('#fieldId').value = app ? app.id : '';
    $('#fieldCompany').value = app ? (app.companyName || '') : '';
    $('#fieldRole').value = app ? (app.jobRole || '') : '';
    $('#fieldLocation').value = app ? (app.jobLocation || '') : '';
    $('#fieldDate').value = app ? (app.appliedDate || '') : new Date().toISOString().slice(0, 10);
    $('#fieldStatus').value = app ? (app.status || 'APPLIED') : defaultStatus;
    $('#fieldLink').value = app ? (app.jobLink || '') : '';
    $('#fieldNotes').value = app ? (app.notes || '') : '';

    $('#appModalBackdrop').classList.remove('hidden');
    setTimeout(() => $('#fieldCompany').focus(), 40);
  }

  function closeAppModal() {
    $('#appModalBackdrop').classList.add('hidden');
    state.editingAppId = null;
  }

  function clearFormErrors() {
    $$('[data-error]').forEach((el) => { el.textContent = ''; });
    $$('#appForm .input-field').forEach((el) => el.classList.remove('is-invalid'));
    const serverErr = $('#formServerError');
    serverErr.classList.add('hidden');
    serverErr.textContent = '';
  }

  function showFieldError(field, message) {
    const errEl = $(`[data-error="${field}"]`);
    if (errEl) errEl.textContent = message;
    const map = {
      companyName: '#fieldCompany',
      jobRole: '#fieldRole',
      appliedDate: '#fieldDate',
      status: '#fieldStatus',
      jobLink: '#fieldLink',
    };
    if (map[field]) $(map[field]).classList.add('is-invalid');
  }

  async function handleFormSubmit(e) {
    e.preventDefault();
    clearFormErrors();

    const payload = {
      companyName: $('#fieldCompany').value.trim(),
      jobRole: $('#fieldRole').value.trim(),
      jobLocation: $('#fieldLocation').value.trim(),
      appliedDate: $('#fieldDate').value,
      status: $('#fieldStatus').value,
      jobLink: $('#fieldLink').value.trim(),
      notes: $('#fieldNotes').value.trim(),
    };

    let valid = true;
    if (!payload.companyName) { showFieldError('companyName', 'Company name is required'); valid = false; }
    if (!payload.jobRole) { showFieldError('jobRole', 'Job role is required'); valid = false; }
    if (!payload.appliedDate) { showFieldError('appliedDate', 'Applied date is required'); valid = false; }
    if (!STATUSES.includes(payload.status)) { showFieldError('status', 'Please select a valid status'); valid = false; }
    if (payload.jobLink && !safeHttpUrl(payload.jobLink)) {
      showFieldError('jobLink', 'Please enter a valid http:// or https:// URL');
      valid = false;
    }
    if (!valid) return;

    const saveBtn = $('#appModalSaveBtn');
    saveBtn.disabled = true;
    try {
      if (state.editingAppId !== null) {
        const updated = await updateApplication(state.editingAppId, payload);
        showToast(`Updated ${updated.companyName}`, 'success');
        if (String(state.selectedAppId) === String(updated.id)) openDetailDrawer(updated.id);
      } else {
        const created = await createApplication(payload);
        showToast(`Added ${created.companyName}`, 'success');
      }
      closeAppModal();
      renderAll();
    } catch (err) {
      if (err.fieldErrors) {
        Object.entries(err.fieldErrors).forEach(([field, msg]) => showFieldError(field, msg));
      } else {
        const serverErr = $('#formServerError');
        serverErr.textContent = `Could not save application: ${err.message}`;
        serverErr.classList.remove('hidden');
      }
    } finally {
      saveBtn.disabled = false;
    }
  }

  // Quick Status Change
  async function quickChangeStatus(id, newStatus) {
    const app = state.applications.find((a) => String(a.id) === String(id));
    if (!app || app.status === newStatus) return;
    try {
      await updateApplication(app.id, { ...app, status: newStatus });
      showToast(`${app.companyName} moved to ${STATUS_META[newStatus].label}`, 'success');
      renderAll();
    } catch (err) {
      showToast(`Failed to update status: ${err.message}`, 'error');
      renderAll();
    }
  }

  // Delete + Confirm Modal + Undo Toast
  function openConfirmModal(title, message, okLabel, onConfirm) {
    $('#confirmTitle').textContent = title;
    $('#confirmMessage').textContent = message;
    $('#confirmOkBtn').textContent = okLabel;
    state.pendingConfirm = onConfirm;
    $('#confirmModalBackdrop').classList.remove('hidden');
  }

  function closeConfirmModal() {
    $('#confirmModalBackdrop').classList.add('hidden');
    state.pendingConfirm = null;
  }

  function requestDelete(id) {
    const app = state.applications.find((a) => String(a.id) === String(id));
    if (!app) return;
    openConfirmModal(
      'Delete Application',
      `Remove ${app.companyName} (${app.jobRole}) from your tracker? You can undo right after deleting.`,
      'Delete',
      async () => {
        try {
          const removed = await deleteApplication(id);
          if (String(state.selectedAppId) === String(id)) closeDetailDrawer();
          renderAll();
          if (removed) {
            state.lastDeleted = removed;
            showToast(`Deleted ${removed.companyName}`, 'default', {
              undoLabel: 'Undo',
              onUndo: async () => {
                const { id: _ignored, ...rest } = removed;
                await createApplication(rest);
                renderAll();
                showToast(`Restored ${removed.companyName}`, 'success');
              },
            });
          }
        } catch (err) {
          showToast(`Failed to delete: ${err.message}`, 'error');
        }
      }
    );
  }

  // Export & Import Helpers
  function sanitizeCsvCell(value) {
    let str = String(value ?? '');
    if (/^[=+\-@\t\r]/.test(str)) str = `'${str}`;
    return `"${str.replaceAll('"', '""')}"`;
  }

  function downloadFile(filename, content, mimeType) {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  function exportCsv() {
    if (!state.applications.length) {
      showToast('No applications to export.', 'error');
      return;
    }
    const headers = ['ID', 'Company', 'Role', 'Location', 'Applied Date', 'Status', 'Job Link', 'Notes'];
    const rows = state.applications.map((a) => [
      a.id, a.companyName, a.jobRole, a.jobLocation, a.appliedDate, a.status, a.jobLink, a.notes,
    ].map(sanitizeCsvCell).join(','));
    const csv = [headers.map(sanitizeCsvCell).join(','), ...rows].join('\r\n');
    downloadFile(`job-applications-${daysAgoIso(0)}.csv`, csv, 'text/csv;charset=utf-8');
    showToast(`Exported ${state.applications.length} applications to CSV`, 'success');
  }

  function exportJson() {
    const json = JSON.stringify(state.applications, null, 2);
    downloadFile(`job-applications-${daysAgoIso(0)}.json`, json, 'application/json');
    showToast(`Exported ${state.applications.length} applications to JSON`, 'success');
  }

  function triggerImportJson() {
    $('#importFileInput').value = '';
    $('#importFileInput').click();
  }

  async function handleImportFile(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      if (!Array.isArray(parsed)) throw new Error('JSON file must contain an array of applications');
      const cleaned = parsed
        .filter((item) => item && item.companyName && item.jobRole)
        .map((item) => ({
          companyName: String(item.companyName).trim(),
          jobRole: String(item.jobRole).trim(),
          jobLocation: String(item.jobLocation || '').trim(),
          appliedDate: /^\d{4}-\d{2}-\d{2}$/.test(String(item.appliedDate || '')) ? item.appliedDate : daysAgoIso(0),
          status: STATUSES.includes(item.status) ? item.status : 'APPLIED',
          jobLink: safeHttpUrl(item.jobLink) ? String(item.jobLink).trim() : '',
          notes: String(item.notes || '').trim(),
        }));
      if (!cleaned.length) throw new Error('No valid application records found');

      if (state.mode === 'api') {
        for (const item of cleaned) {
          await createApplication(item);
        }
      } else {
        let idCounter = nextLocalId(state.applications);
        const withIds = cleaned.map((item) => ({ ...item, id: idCounter++ }));
        state.applications = [...withIds, ...state.applications];
        writeLocalApplications(state.applications);
      }
      renderAll();
      showToast(`Imported ${cleaned.length} application${cleaned.length === 1 ? '' : 's'}`, 'success');
    } catch (err) {
      showToast(`Import failed: ${err.message}`, 'error');
    }
  }

  // Toast Notifications
  function showToast(message, type = 'default', options = {}) {
    const stack = $('#toastStack');
    const toast = document.createElement('div');
    toast.className = `toast ${type === 'success' ? 'toast-success' : type === 'error' ? 'toast-error' : ''}`;

    const text = document.createElement('span');
    text.textContent = message;
    toast.appendChild(text);

    if (options.undoLabel && typeof options.onUndo === 'function') {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'toast-undo';
      btn.textContent = options.undoLabel;
      btn.addEventListener('click', () => {
        toast.remove();
        options.onUndo();
      });
      toast.appendChild(btn);
    }

    stack.appendChild(toast);
    setTimeout(() => toast.remove(), options.undoLabel ? 5500 : 3400);
  }

  // Debounce helper
  let searchTimer = null;
  function handleSearchInput(value) {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => {
      state.searchQuery = value;
      if (state.searchQuery.trim() && state.activeView === 'dashboard') {
        navigateTo('applications');
        return;
      }
      renderAll();
    }, 150);
  }

  // Wire up events
  function bindEvents() {
    // Nav links
    $$('[data-nav]').forEach((el) => {
      el.addEventListener('click', (e) => {
        e.preventDefault();
        navigateTo(el.dataset.nav);
      });
    });

    window.addEventListener('hashchange', () => {
      const hash = window.location.hash.replace('#', '');
      if (VIEW_META[hash] && hash !== state.activeView) navigateTo(hash);
    });

    // Mobile sidebar
    $('#sidebarOpenBtn').addEventListener('click', openMobileSidebar);
    $('#sidebarCloseBtn').addEventListener('click', closeMobileSidebar);
    $('#sidebarBackdrop').addEventListener('click', closeMobileSidebar);

    // Theme
    $('#themeToggleBtn').addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme');
      applyTheme(current === 'dark' ? 'light' : 'dark');
    });

    // Mode card & Banner
    $('#modeStatusBtn').addEventListener('click', () => navigateTo('settings'));
    $('#bannerSettingsBtn').addEventListener('click', () => navigateTo('settings'));
    $('#bannerDismissBtn').addEventListener('click', () => {
      sessionStorage.setItem(STORAGE_KEY_BANNER_DISMISSED, '1');
      $('#demoBanner').classList.add('hidden');
    });

    // Global Search
    $('#globalSearchInput').addEventListener('input', (e) => handleSearchInput(e.target.value));

    // Add / Export Buttons
    $('#addAppTopBtn').addEventListener('click', () => openAppModal(null));
    $('#exportCsvTopBtn').addEventListener('click', exportCsv);
    $('#exportCsvTableBtn').addEventListener('click', exportCsv);
    $('#exportJsonTableBtn').addEventListener('click', exportJson);
    $('#exportReportBtn').addEventListener('click', exportCsv);
    $('#importJsonTriggerBtn').addEventListener('click', triggerImportJson);
    $('#importFileInput').addEventListener('change', handleImportFile);

    // Filters
    $('#locationFilterSelect').addEventListener('change', (e) => {
      state.locationFilter = e.target.value;
      renderApplicationsView();
    });
    $('#sortSelect').addEventListener('change', (e) => {
      state.sortBy = e.target.value;
      renderApplicationsView();
    });
    $('#clearFiltersBtn').addEventListener('click', () => {
      state.statusFilter = 'ALL';
      state.locationFilter = '';
      state.searchQuery = '';
      $('#globalSearchInput').value = '';
      renderApplicationsView();
    });
    $('#boardLocationFilter').addEventListener('change', (e) => {
      state.boardLocationFilter = e.target.value;
      renderKanbanBoard();
    });

    // Detail Drawer
    $('#drawerCloseBtn').addEventListener('click', closeDetailDrawer);
    $('#detailDrawerBackdrop').addEventListener('click', closeDetailDrawer);
    $('#drawerEditBtn').addEventListener('click', () => {
      if (state.selectedAppId !== null) openAppModal(state.selectedAppId);
    });
    $('#drawerDeleteBtn').addEventListener('click', () => {
      if (state.selectedAppId !== null) requestDelete(state.selectedAppId);
    });

    // Add/Edit Modal
    $('#appForm').addEventListener('submit', handleFormSubmit);
    $('#appModalCloseBtn').addEventListener('click', closeAppModal);
    $('#appModalCancelBtn').addEventListener('click', closeAppModal);
    $('#appModalBackdrop').addEventListener('click', (e) => {
      if (e.target === $('#appModalBackdrop')) closeAppModal();
    });

    // Confirm Modal
    $('#confirmCloseBtn').addEventListener('click', closeConfirmModal);
    $('#confirmCancelBtn').addEventListener('click', closeConfirmModal);
    $('#confirmOkBtn').addEventListener('click', async () => {
      const fn = state.pendingConfirm;
      closeConfirmModal();
      if (typeof fn === 'function') await fn();
    });
    $('#confirmModalBackdrop').addEventListener('click', (e) => {
      if (e.target === $('#confirmModalBackdrop')) closeConfirmModal();
    });

    // Settings Form
    $('#apiConfigForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      state.settings.storageMode = $('#storageModeSelect').value;
      state.settings.apiBaseUrl = normalizeBaseUrl($('#apiBaseUrlInput').value);
      saveSettings();
      await connectAndLoad();
      showToast(
        state.mode === 'api' ? 'Connected to live Spring Boot API' : 'Switched to Browser Demo Mode',
        'success'
      );
    });

    $('#testApiBtn').addEventListener('click', async () => {
      const box = $('#apiTestResult');
      const testUrl = `${normalizeBaseUrl($('#apiBaseUrlInput').value)}/api/applications`;
      box.className = 'inline-feedback';
      box.textContent = `Testing GET ${testUrl} ...`;
      try {
        const data = await fetchJson(testUrl, {}, 3500);
        if (!Array.isArray(data)) throw new Error('Response is not a JSON array');
        box.className = 'inline-feedback feedback-success';
        box.textContent = `Success! Connected to Spring Boot API (${data.length} record${data.length === 1 ? '' : 's'} found).`;
      } catch (err) {
        box.className = 'inline-feedback feedback-error';
        box.textContent = `Connection failed: ${err.message}. Start Spring Boot with "mvn spring-boot:run" or use Browser Demo Mode.`;
      }
    });

    $('#settingsExportCsvBtn').addEventListener('click', exportCsv);
    $('#settingsExportJsonBtn').addEventListener('click', exportJson);
    $('#settingsImportJsonBtn').addEventListener('click', triggerImportJson);

    $('#resetDemoBtn').addEventListener('click', () => {
      openConfirmModal(
        'Load Sample Demo Data',
        'This replaces your local browser records with 12 realistic sample applications.',
        'Load Samples',
        () => {
          const seed = createSeedApplications();
          writeLocalApplications(seed);
          if (state.mode === 'demo') {
            state.applications = seed;
            renderAll();
          }
          showToast('Sample demo applications loaded', 'success');
        }
      );
    });

    $('#clearLocalBtn').addEventListener('click', () => {
      openConfirmModal(
        'Clear Browser Data',
        'This removes all applications stored in your browser localStorage. Export a backup first if needed.',
        'Clear Data',
        () => {
          writeLocalApplications([]);
          if (state.mode === 'demo') {
            state.applications = [];
            renderAll();
          }
          showToast('Local browser storage cleared', 'success');
        }
      );
    });

    // Keyboard Shortcuts
    document.addEventListener('keydown', (e) => {
      const typing = ['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName);
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        $('#globalSearchInput').focus();
        return;
      }
      if (e.key === 'Escape') {
        closeAppModal();
        closeConfirmModal();
        closeDetailDrawer();
        closeMobileSidebar();
        return;
      }
      if (!typing && e.key.toLowerCase() === 'n' && !e.ctrlKey && !e.metaKey && !e.altKey) {
        e.preventDefault();
        openAppModal(null);
      }
    });
  }

  // Bootstrap
  function init() {
    initTheme();
    bindEvents();
    const initialHash = window.location.hash.replace('#', '');
    if (VIEW_META[initialHash]) state.activeView = initialHash;
    navigateTo(state.activeView);
    connectAndLoad();
  }

  init();
})();
