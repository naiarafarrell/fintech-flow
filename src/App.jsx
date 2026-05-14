import { useState, useEffect, useCallback, createContext, useContext } from "react";

// ─── Auth Context ─────────────────────────────────────────────────────────────
const AuthContext = createContext(null);

const useAuth = () => useContext(AuthContext);

function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem("fintechflow_user")); } catch { return null; }
  });

  const login = (userData) => {
    localStorage.setItem("fintechflow_user", JSON.stringify(userData));
    setUser(userData);
  };

  const logout = () => {
    localStorage.removeItem("fintechflow_user");
    setUser(null);
  };

  return <AuthContext.Provider value={{ user, login, logout }}>{children}</AuthContext.Provider>;
}

// ─── Mock DB (localStorage) ────────────────────────────────────────────────────
const DB_KEY = "fintechflow_transactions";
const USERS_KEY = "fintechflow_users";

function getTransactions() {
  try { return JSON.parse(localStorage.getItem(DB_KEY)) || []; } catch { return []; }
}

function saveTransactions(txs) {
  localStorage.setItem(DB_KEY, JSON.stringify(txs));
}

function getUsers() {
  try { return JSON.parse(localStorage.getItem(USERS_KEY)) || []; } catch { return []; }
}

function saveUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

// ─── Helpers ──────────────────────────────────────────────────────────────────
const fmt = (v) => new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(v);
const fmtDate = (iso) => new Date(iso).toLocaleDateString("pt-BR");
const uid = () => Math.random().toString(36).slice(2) + Date.now().toString(36);

const CATEGORIES = ["Salário", "Aluguel", "Alimentação", "Transporte", "Investimento", "Serviços", "Impostos", "Outros"];

// ─── Seed data ─────────────────────────────────────────────────────────────────
function ensureSeedData() {
  const txs = getTransactions();
  if (txs.length === 0) {
    const seed = [
      { id: uid(), description: "Salário Maio", amount: 8500, type: "income", category: "Salário", date: "2025-05-05", createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(), createdBy: "demo@safecash.com", deleted: false },
      { id: uid(), description: "Aluguel Escritório", amount: 2000, type: "expense", category: "Aluguel", date: "2025-05-08", createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(), createdBy: "demo@safecash.com", deleted: false },
      { id: uid(), description: "Antecipação Recebível #004", amount: 4200, type: "income", category: "Investimento", date: "2025-05-10", createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(), createdBy: "demo@safecash.com", deleted: false },
      { id: uid(), description: "AWS – Infraestrutura", amount: 340, type: "expense", category: "Serviços", date: "2025-05-12", createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(), createdBy: "demo@safecash.com", deleted: false },
      { id: uid(), description: "Refeições Equipe", amount: 620, type: "expense", category: "Alimentação", date: "2025-05-13", createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(), createdBy: "demo@safecash.com", deleted: false },
    ];
    saveTransactions(seed);
  }
  const users = getUsers();
  if (users.length === 0) {
    saveUsers([{ email: "demo@safecash.com", password: "demo1234", name: "Demo SafeCash" }]);
  }
}

// ─── CSS ──────────────────────────────────────────────────────────────────────
const css = `
  @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600&family=DM+Mono:wght@400;500&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --ff: 'DM Sans', sans-serif;
    --fm: 'DM Mono', monospace;
    --gold: #C8973A;
    --gold-light: #F5E6C8;
    --gold-dark: #8A621A;
    --ink: #0F0F0F;
    --ink2: #2A2A2A;
    --ink3: #555;
    --surface: #FFFFFF;
    --surface2: #F8F6F1;
    --surface3: #F0ECE2;
    --border: #E2DDD0;
    --success: #1A6B3C;
    --success-bg: #E6F4ED;
    --danger: #9B2020;
    --danger-bg: #FDEAEA;
    --warn: #7A4F00;
    --warn-bg: #FFF4DC;
    --radius: 10px;
    --radius-lg: 16px;
    --shadow: 0 1px 3px rgba(0,0,0,.08), 0 4px 12px rgba(0,0,0,.04);
    --shadow-md: 0 4px 16px rgba(0,0,0,.12), 0 1px 3px rgba(0,0,0,.06);
  }

  body { font-family: var(--ff); background: var(--surface2); color: var(--ink); min-height: 100vh; }

  /* ─── Auth ─── */
  .auth-wrap {
    min-height: 100vh; display: flex; align-items: stretch;
  }
  .auth-brand {
    flex: 1; background: var(--ink2); display: flex; flex-direction: column;
    justify-content: center; align-items: flex-start; padding: 3rem;
    position: relative; overflow: hidden;
  }
  .auth-brand::before {
    content: ''; position: absolute; inset: 0;
    background: repeating-linear-gradient(45deg, transparent, transparent 40px, rgba(200,151,58,.04) 40px, rgba(200,151,58,.04) 80px);
  }
  .auth-brand-logo { display: flex; align-items: center; gap: .75rem; margin-bottom: 3rem; position: relative; }
  .auth-brand-logo span { font-size: 1.25rem; font-weight: 600; color: var(--gold); letter-spacing: -.02em; }
  .brand-mark { width: 36px; height: 36px; background: var(--gold); border-radius: 8px; display: grid; place-items: center; }
  .brand-mark svg { fill: var(--ink2); }
  .auth-brand h1 { font-size: clamp(1.8rem,3vw,2.6rem); font-weight: 600; color: white; line-height: 1.2; position: relative; margin-bottom: 1rem; }
  .auth-brand p { font-size: .95rem; color: rgba(255,255,255,.5); line-height: 1.7; position: relative; max-width: 340px; }
  .auth-brand-features { margin-top: 2.5rem; display: flex; flex-direction: column; gap: .75rem; position: relative; }
  .auth-feature { display: flex; align-items: center; gap: .75rem; }
  .auth-feature-dot { width: 8px; height: 8px; border-radius: 50%; background: var(--gold); flex-shrink: 0; }
  .auth-feature span { font-size: .85rem; color: rgba(255,255,255,.6); }

  .auth-form-wrap { width: 440px; flex-shrink: 0; display: flex; align-items: center; justify-content: center; padding: 2.5rem; background: var(--surface); }
  .auth-form-inner { width: 100%; max-width: 360px; }
  .auth-form-inner h2 { font-size: 1.4rem; font-weight: 600; margin-bottom: .5rem; }
  .auth-form-inner p { font-size: .875rem; color: var(--ink3); margin-bottom: 2rem; }

  .form-group { margin-bottom: 1.1rem; }
  .form-label { display: block; font-size: .8rem; font-weight: 500; color: var(--ink2); margin-bottom: .4rem; letter-spacing: .02em; text-transform: uppercase; }
  .form-input {
    width: 100%; padding: .7rem .9rem; border: 1.5px solid var(--border); border-radius: var(--radius);
    font-family: var(--ff); font-size: .95rem; color: var(--ink); background: var(--surface);
    transition: border-color .15s; outline: none;
  }
  .form-input:focus { border-color: var(--gold); }
  .form-input.error { border-color: #D44; }

  .btn {
    display: inline-flex; align-items: center; justify-content: center; gap: .5rem;
    padding: .72rem 1.25rem; border-radius: var(--radius); border: none; cursor: pointer;
    font-family: var(--ff); font-size: .9rem; font-weight: 500; transition: all .15s; outline: none;
  }
  .btn:active { transform: scale(.98); }
  .btn-primary { background: var(--gold); color: var(--ink2); width: 100%; margin-top: .5rem; }
  .btn-primary:hover { background: #B8852A; }
  .btn-ghost { background: transparent; color: var(--ink3); border: 1.5px solid var(--border); }
  .btn-ghost:hover { background: var(--surface2); border-color: #ccc; }
  .btn-danger { background: var(--danger-bg); color: var(--danger); border: none; }
  .btn-danger:hover { background: #F5C5C5; }
  .btn-sm { padding: .4rem .75rem; font-size: .82rem; border-radius: 7px; }

  .auth-switch { text-align: center; margin-top: 1.5rem; font-size: .875rem; color: var(--ink3); }
  .auth-switch button { background: none; border: none; color: var(--gold); cursor: pointer; font-weight: 500; font-family: var(--ff); font-size: .875rem; }
  .auth-switch button:hover { text-decoration: underline; }

  .alert { padding: .7rem 1rem; border-radius: var(--radius); font-size: .875rem; margin-bottom: 1rem; }
  .alert-error { background: var(--danger-bg); color: var(--danger); border: 1px solid #F5C5C5; }
  .alert-success { background: var(--success-bg); color: var(--success); border: 1px solid #B5DCC8; }

  /* ─── App Layout ─── */
  .app-layout { display: flex; min-height: 100vh; }

  .sidebar {
    width: 240px; flex-shrink: 0; background: var(--ink2); display: flex; flex-direction: column;
    padding: 1.5rem 0; position: sticky; top: 0; height: 100vh; overflow-y: auto;
  }
  .sidebar-logo { display: flex; align-items: center; gap: .65rem; padding: 0 1.25rem 1.75rem; border-bottom: 1px solid rgba(255,255,255,.06); }
  .sidebar-logo span { font-size: 1rem; font-weight: 600; color: var(--gold); }

  .nav-section { padding: 1.25rem .75rem .5rem; }
  .nav-label { font-size: .7rem; font-weight: 500; color: rgba(255,255,255,.3); letter-spacing: .1em; text-transform: uppercase; padding: 0 .5rem; margin-bottom: .4rem; }
  .nav-item {
    display: flex; align-items: center; gap: .65rem; padding: .6rem .75rem; border-radius: 8px;
    cursor: pointer; font-size: .875rem; color: rgba(255,255,255,.55); transition: all .15s;
    border: none; background: none; width: 100%; text-align: left; font-family: var(--ff);
  }
  .nav-item:hover { background: rgba(255,255,255,.06); color: rgba(255,255,255,.85); }
  .nav-item.active { background: rgba(200,151,58,.15); color: var(--gold); }
  .nav-item svg { width: 18px; height: 18px; flex-shrink: 0; }

  .sidebar-footer { margin-top: auto; padding: 1rem .75rem 0; border-top: 1px solid rgba(255,255,255,.06); }
  .user-chip { display: flex; align-items: center; gap: .65rem; padding: .5rem .5rem; }
  .avatar { width: 32px; height: 32px; border-radius: 50%; background: var(--gold); display: grid; place-items: center; font-size: .75rem; font-weight: 600; color: var(--ink2); flex-shrink: 0; }
  .user-info { flex: 1; overflow: hidden; }
  .user-name { font-size: .8rem; color: rgba(255,255,255,.8); font-weight: 500; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .user-email { font-size: .7rem; color: rgba(255,255,255,.35); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .logout-btn { background: none; border: none; cursor: pointer; color: rgba(255,255,255,.3); padding: .25rem; border-radius: 6px; transition: color .15s; }
  .logout-btn:hover { color: rgba(255,255,255,.7); }
  .logout-btn svg { width: 16px; height: 16px; }

  /* ─── Main ─── */
  .main { flex: 1; display: flex; flex-direction: column; min-width: 0; }
  .topbar { background: var(--surface); border-bottom: 1px solid var(--border); padding: 1rem 2rem; display: flex; align-items: center; justify-content: space-between; position: sticky; top: 0; z-index: 10; }
  .topbar h1 { font-size: 1.1rem; font-weight: 600; }
  .topbar-actions { display: flex; align-items: center; gap: .75rem; }

  .page { padding: 2rem; flex: 1; }

  /* ─── Stats ─── */
  .stats-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 1rem; margin-bottom: 2rem; }
  .stat-card {
    background: var(--surface); border-radius: var(--radius-lg); padding: 1.25rem 1.5rem;
    border: 1px solid var(--border); box-shadow: var(--shadow);
  }
  .stat-label { font-size: .775rem; font-weight: 500; color: var(--ink3); text-transform: uppercase; letter-spacing: .05em; margin-bottom: .5rem; }
  .stat-value { font-size: 1.6rem; font-weight: 600; font-family: var(--fm); line-height: 1; margin-bottom: .35rem; }
  .stat-value.positive { color: var(--success); }
  .stat-value.negative { color: var(--danger); }
  .stat-value.neutral { color: var(--ink); }
  .stat-sub { font-size: .775rem; color: var(--ink3); }

  /* ─── Balance hero ─── */
  .balance-hero {
    background: var(--ink2); border-radius: var(--radius-lg); padding: 1.75rem 2rem; margin-bottom: 2rem;
    display: flex; align-items: center; justify-content: space-between; box-shadow: var(--shadow-md);
    position: relative; overflow: hidden;
  }
  .balance-hero::before {
    content: ''; position: absolute; right: -40px; top: -40px; width: 200px; height: 200px;
    background: radial-gradient(circle, rgba(200,151,58,.18) 0%, transparent 70%); pointer-events: none;
  }
  .balance-title { font-size: .8rem; color: rgba(255,255,255,.5); text-transform: uppercase; letter-spacing: .08em; margin-bottom: .5rem; }
  .balance-amount { font-size: 2.4rem; font-weight: 600; font-family: var(--fm); color: white; letter-spacing: -.02em; }
  .balance-amount.positive { color: #6EE4A2; }
  .balance-amount.negative { color: #F4837A; }
  .balance-tag { display: inline-flex; align-items: center; gap: .4rem; padding: .3rem .7rem; border-radius: 20px; font-size: .775rem; font-weight: 500; }
  .balance-tag.up { background: rgba(110,228,162,.15); color: #6EE4A2; }
  .balance-tag.down { background: rgba(244,131,122,.15); color: #F4837A; }

  /* ─── Table ─── */
  .table-card { background: var(--surface); border-radius: var(--radius-lg); border: 1px solid var(--border); box-shadow: var(--shadow); overflow: hidden; }
  .table-header { display: flex; align-items: center; justify-content: space-between; padding: 1.25rem 1.5rem; border-bottom: 1px solid var(--border); }
  .table-title { font-size: 1rem; font-weight: 600; }
  .table-filters { display: flex; gap: .6rem; align-items: center; flex-wrap: wrap; }
  .filter-select {
    padding: .4rem .75rem; border-radius: 7px; border: 1.5px solid var(--border); background: var(--surface);
    font-family: var(--ff); font-size: .82rem; color: var(--ink); cursor: pointer; outline: none;
  }
  .filter-select:focus { border-color: var(--gold); }
  .search-input {
    padding: .4rem .75rem; border-radius: 7px; border: 1.5px solid var(--border); font-family: var(--ff);
    font-size: .82rem; color: var(--ink); background: var(--surface); outline: none; width: 180px;
  }
  .search-input:focus { border-color: var(--gold); }

  table { width: 100%; border-collapse: collapse; }
  thead th { background: var(--surface2); padding: .75rem 1.25rem; text-align: left; font-size: .775rem; font-weight: 500; color: var(--ink3); text-transform: uppercase; letter-spacing: .05em; border-bottom: 1px solid var(--border); }
  tbody tr { border-bottom: 1px solid var(--border); transition: background .1s; }
  tbody tr:last-child { border-bottom: none; }
  tbody tr:hover { background: var(--surface2); }
  tbody td { padding: 1rem 1.25rem; font-size: .875rem; color: var(--ink); }

  .tx-desc { font-weight: 500; margin-bottom: .15rem; }
  .tx-cat { font-size: .775rem; color: var(--ink3); }
  .amount-cell { font-family: var(--fm); font-size: .9rem; font-weight: 500; }
  .amount-income { color: var(--success); }
  .amount-expense { color: var(--danger); }

  .badge {
    display: inline-flex; align-items: center; padding: .25rem .6rem; border-radius: 20px;
    font-size: .75rem; font-weight: 500;
  }
  .badge-income { background: var(--success-bg); color: var(--success); }
  .badge-expense { background: var(--danger-bg); color: var(--danger); }

  .row-actions { display: flex; gap: .4rem; }

  .empty-state { text-align: center; padding: 4rem 2rem; color: var(--ink3); }
  .empty-state svg { width: 48px; height: 48px; margin: 0 auto 1rem; opacity: .3; display: block; }
  .empty-state p { font-size: .95rem; }

  /* ─── Modal ─── */
  .modal-overlay {
    position: fixed; inset: 0; background: rgba(0,0,0,.45); display: flex; align-items: center;
    justify-content: center; z-index: 100; padding: 1rem; animation: fadeIn .15s ease;
  }
  @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
  .modal {
    background: var(--surface); border-radius: var(--radius-lg); width: 100%; max-width: 480px;
    box-shadow: 0 20px 60px rgba(0,0,0,.25); animation: slideUp .2s ease;
  }
  @keyframes slideUp { from { transform: translateY(20px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
  .modal-head { display: flex; align-items: center; justify-content: space-between; padding: 1.25rem 1.5rem; border-bottom: 1px solid var(--border); }
  .modal-head h3 { font-size: 1rem; font-weight: 600; }
  .close-btn { background: none; border: none; cursor: pointer; color: var(--ink3); padding: .25rem; border-radius: 6px; line-height: 0; }
  .close-btn:hover { background: var(--surface2); }
  .close-btn svg { width: 18px; height: 18px; }
  .modal-body { padding: 1.5rem; }
  .modal-footer { display: flex; gap: .75rem; justify-content: flex-end; padding: 1rem 1.5rem; border-top: 1px solid var(--border); }

  .type-toggle { display: flex; gap: .5rem; margin-bottom: 1.1rem; }
  .type-btn { flex: 1; padding: .6rem; border-radius: var(--radius); border: 1.5px solid var(--border); background: var(--surface); font-family: var(--ff); font-size: .875rem; font-weight: 500; cursor: pointer; transition: all .15s; }
  .type-btn.income.active { background: var(--success-bg); border-color: var(--success); color: var(--success); }
  .type-btn.expense.active { background: var(--danger-bg); border-color: var(--danger); color: var(--danger); }
  .type-btn:not(.active):hover { background: var(--surface2); }

  /* ─── Delete confirm ─── */
  .confirm-modal { text-align: center; }
  .confirm-icon { width: 56px; height: 56px; background: var(--danger-bg); border-radius: 50%; display: grid; place-items: center; margin: 0 auto 1rem; }
  .confirm-icon svg { width: 26px; height: 26px; color: var(--danger); }
  .confirm-modal h3 { font-size: 1.1rem; font-weight: 600; margin-bottom: .5rem; }
  .confirm-modal p { font-size: .875rem; color: var(--ink3); margin-bottom: 1.5rem; }
  .confirm-actions { display: flex; gap: .75rem; }
  .confirm-actions .btn { flex: 1; }

  /* ─── Toast ─── */
  .toast-wrap { position: fixed; bottom: 1.5rem; right: 1.5rem; z-index: 200; display: flex; flex-direction: column; gap: .5rem; }
  .toast {
    background: var(--ink2); color: white; padding: .85rem 1.25rem; border-radius: var(--radius);
    font-size: .875rem; font-weight: 500; box-shadow: var(--shadow-md);
    display: flex; align-items: center; gap: .75rem; animation: toastIn .25s ease;
    min-width: 240px; max-width: 360px;
  }
  @keyframes toastIn { from { transform: translateX(30px); opacity: 0; } to { transform: translateX(0); opacity: 1; } }
  .toast-success { border-left: 3px solid #6EE4A2; }
  .toast-error { border-left: 3px solid #F4837A; }
  .toast svg { width: 16px; height: 16px; flex-shrink: 0; }

  /* ─── Chip/skeleton ─── */
  .chip { display: inline-flex; align-items: center; gap: .35rem; padding: .3rem .65rem; border-radius: 20px; font-size: .775rem; font-weight: 500; background: var(--surface3); color: var(--ink3); }

  /* ─── Responsive ─── */
  .mobile-topbar { display: none; background: var(--ink2); padding: .9rem 1.25rem; align-items: center; justify-content: space-between; }
  .hamburger { background: none; border: none; cursor: pointer; color: rgba(255,255,255,.7); line-height: 0; }
  .hamburger svg { width: 22px; height: 22px; }
  .sidebar-overlay { display: none; }

  @media (max-width: 768px) {
    .auth-brand { display: none; }
    .auth-form-wrap { width: 100%; padding: 2rem 1.5rem; }
    .mobile-topbar { display: flex; }
    .sidebar { position: fixed; left: -240px; top: 0; height: 100%; z-index: 50; transition: left .25s ease; }
    .sidebar.open { left: 0; }
    .sidebar-overlay { display: block; position: fixed; inset: 0; background: rgba(0,0,0,.4); z-index: 40; }
    .topbar { display: none; }
    .page { padding: 1.25rem; }
    .stats-grid { grid-template-columns: 1fr 1fr; }
    .balance-hero { flex-direction: column; align-items: flex-start; gap: 1rem; }
    table thead { display: none; }
    tbody tr { display: block; padding: .75rem 1rem; border-bottom: 1px solid var(--border); }
    tbody td { display: block; padding: .2rem 0; border: none; }
    tbody td[data-label]::before { content: attr(data-label); font-size: .7rem; color: var(--ink3); display: block; text-transform: uppercase; letter-spacing: .05em; margin-bottom: .1rem; }
    .row-actions { margin-top: .5rem; }
    .table-filters { flex-direction: column; align-items: stretch; }
    .search-input { width: 100%; }
    .table-header { flex-direction: column; gap: .75rem; align-items: flex-start; }
  }
`;

// ─── Icons ────────────────────────────────────────────────────────────────────
const Icon = {
  Logo: () => <svg viewBox="0 0 20 20" width="18" height="18"><path d="M10 2L3 7v11h5v-5h4v5h5V7L10 2z"/></svg>,
  Dashboard: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="3" y="3" width="7" height="9" rx="1.5"/><rect x="14" y="3" width="7" height="5" rx="1.5"/><rect x="14" y="12" width="7" height="9" rx="1.5"/><rect x="3" y="16" width="7" height="5" rx="1.5"/></svg>,
  Transactions: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M7 16V4m0 0L4 7m3-3l3 3M17 8v12m0 0l3-3m-3 3l-3-3"/></svg>,
  Logout: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4M16 17l5-5-5-5M21 12H9"/></svg>,
  Plus: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 5v14M5 12h14"/></svg>,
  Edit: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>,
  Trash: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6M10 11v6M14 11v6M9 6V4a1 1 0 011-1h4a1 1 0 011 1v2"/></svg>,
  Close: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 6L6 18M6 6l12 12"/></svg>,
  ArrowUp: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 15l-6-6-6 6"/></svg>,
  ArrowDown: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 9l6 6 6-6"/></svg>,
  EmptyBox: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3"><path d="M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>,
  Check: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>,
  Alert: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>,
  Menu: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/></svg>,
};

// ─── Toast system ─────────────────────────────────────────────────────────────
let toastId = 0;
let toastSetterRef = null;

function useToast() {
  const [toasts, setToasts] = useState([]);
  toastSetterRef = setToasts;

  const removeToast = (id) => setToasts(prev => prev.filter(t => t.id !== id));

  useEffect(() => {
    return () => { toastSetterRef = null; };
  }, []);

  return { toasts, removeToast };
}

function toast(msg, type = "success") {
  if (!toastSetterRef) return;
  const id = ++toastId;
  toastSetterRef(prev => [...prev, { id, msg, type }]);
  setTimeout(() => toastSetterRef && toastSetterRef(prev => prev.filter(t => t.id !== id)), 3500);
}

function Toasts() {
  const { toasts, removeToast } = useToast();
  return (
    <div className="toast-wrap">
      {toasts.map(t => (
        <div key={t.id} className={`toast toast-${t.type}`} onClick={() => removeToast(t.id)} style={{ cursor: "pointer" }}>
          {t.type === "success" ? <Icon.Check /> : <Icon.Alert />}
          {t.msg}
        </div>
      ))}
    </div>
  );
}

// ─── Auth Pages ────────────────────────────────────────────────────────────────
function AuthPage() {
  const [mode, setMode] = useState("login");
  const { login } = useAuth();

  const handleLogin = (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const email = fd.get("email").trim();
    const password = fd.get("password");
    const users = getUsers();
    const found = users.find(u => u.email === email && u.password === password);
    if (!found) { toast("E-mail ou senha incorretos.", "error"); return; }
    login({ email: found.email, name: found.name });
    toast("Bem-vindo de volta! 👋", "success");
  };

  const handleRegister = (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const name = fd.get("name").trim();
    const email = fd.get("email").trim();
    const password = fd.get("password");
    const confirm = fd.get("confirm");
    if (!name || !email || !password) { toast("Preencha todos os campos.", "error"); return; }
    if (password.length < 6) { toast("Senha deve ter ao menos 6 caracteres.", "error"); return; }
    if (password !== confirm) { toast("Senhas não coincidem.", "error"); return; }
    const users = getUsers();
    if (users.find(u => u.email === email)) { toast("E-mail já cadastrado.", "error"); return; }
    users.push({ name, email, password });
    saveUsers(users);
    login({ email, name });
    toast("Conta criada com sucesso!", "success");
  };

  return (
    <div className="auth-wrap">
      <div className="auth-brand">
        <div className="auth-brand-logo">
          <div className="brand-mark"><Icon.Logo /></div>
          <span>FinTech Flow</span>
        </div>
        <h1>Tesouraria inteligente para sua empresa</h1>
        <p>Controle seu fluxo de caixa com precisão bancária. Rastreabilidade completa de cada transação.</p>
        <div className="auth-brand-features">
          {["CRUD com trilha de auditoria", "Soft Delete — dados nunca são perdidos", "Saldo em tempo real no dashboard", "Interface responsiva Web & Mobile"].map(f => (
            <div className="auth-feature" key={f}>
              <div className="auth-feature-dot" />
              <span>{f}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="auth-form-wrap">
        <div className="auth-form-inner">
          {mode === "login" ? (
            <>
              <h2>Acessar conta</h2>
              <p>Entre para gerenciar suas transações.</p>
              <form onSubmit={handleLogin}>
                <div className="form-group">
                  <label className="form-label">E-mail</label>
                  <input className="form-input" name="email" type="email" placeholder="seu@email.com" required defaultValue="demo@safecash.com" />
                </div>
                <div className="form-group">
                  <label className="form-label">Senha</label>
                  <input className="form-input" name="password" type="password" placeholder="••••••••" required defaultValue="demo1234" />
                </div>
                <button type="submit" className="btn btn-primary">Entrar</button>
              </form>
              <div className="auth-switch">
                Não tem conta?{" "}
                <button onClick={() => setMode("register")}>Criar conta grátis</button>
              </div>
              <div style={{ marginTop: "1rem", padding: ".75rem 1rem", background: "var(--surface2)", borderRadius: "var(--radius)", fontSize: ".78rem", color: "var(--ink3)" }}>
                Demo: <strong>demo@safecash.com</strong> / <strong>demo1234</strong>
              </div>
            </>
          ) : (
            <>
              <h2>Criar conta</h2>
              <p>Comece a usar o FinTech Flow gratuitamente.</p>
              <form onSubmit={handleRegister}>
                <div className="form-group">
                  <label className="form-label">Nome completo</label>
                  <input className="form-input" name="name" type="text" placeholder="Maria Silva" required />
                </div>
                <div className="form-group">
                  <label className="form-label">E-mail</label>
                  <input className="form-input" name="email" type="email" placeholder="seu@email.com" required />
                </div>
                <div className="form-group">
                  <label className="form-label">Senha</label>
                  <input className="form-input" name="password" type="password" placeholder="mín. 6 caracteres" required />
                </div>
                <div className="form-group">
                  <label className="form-label">Confirmar senha</label>
                  <input className="form-input" name="confirm" type="password" placeholder="repita a senha" required />
                </div>
                <button type="submit" className="btn btn-primary">Criar conta</button>
              </form>
              <div className="auth-switch">
                Já tem conta?{" "}
                <button onClick={() => setMode("login")}>Entrar</button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── Transaction Modal ────────────────────────────────────────────────────────
function TxModal({ tx, onSave, onClose }) {
  const { user } = useAuth();
  const isEdit = !!tx;
  const [type, setType] = useState(tx?.type || "income");
  const [errors, setErrors] = useState({});

  const validate = (fd) => {
    const errs = {};
    if (!fd.get("description").trim()) errs.description = true;
    const amount = parseFloat(fd.get("amount"));
    if (!amount || amount <= 0) errs.amount = true;
    if (!fd.get("date")) errs.date = true;
    return errs;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const errs = validate(fd);
    if (Object.keys(errs).length) { setErrors(errs); toast("Verifique os campos.", "error"); return; }

    const txs = getTransactions();
    const now = new Date().toISOString();

    if (isEdit) {
      const idx = txs.findIndex(t => t.id === tx.id);
      if (idx >= 0) {
        txs[idx] = { ...txs[idx], description: fd.get("description").trim(), amount: parseFloat(fd.get("amount")), type, category: fd.get("category"), date: fd.get("date"), updatedAt: now };
        saveTransactions(txs);
        toast("Transação atualizada com sucesso!");
      }
    } else {
      const newTx = { id: uid(), description: fd.get("description").trim(), amount: parseFloat(fd.get("amount")), type, category: fd.get("category"), date: fd.get("date"), createdAt: now, updatedAt: now, createdBy: user.email, deleted: false };
      txs.unshift(newTx);
      saveTransactions(txs);
      toast("Transação criada com sucesso!");
    }
    onSave();
  };

  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <div className="modal-head">
          <h3>{isEdit ? "Editar transação" : "Nova transação"}</h3>
          <button className="close-btn" onClick={onClose}><Icon.Close /></button>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="modal-body">
            <div className="type-toggle">
              <button type="button" className={`type-btn income ${type === "income" ? "active" : ""}`} onClick={() => setType("income")}>↑ Entrada</button>
              <button type="button" className={`type-btn expense ${type === "expense" ? "active" : ""}`} onClick={() => setType("expense")}>↓ Saída</button>
            </div>
            <div className="form-group">
              <label className="form-label">Descrição *</label>
              <input className={`form-input ${errors.description ? "error" : ""}`} name="description" defaultValue={tx?.description} placeholder="ex: Pagamento de Aluguel" />
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: ".75rem" }}>
              <div className="form-group">
                <label className="form-label">Valor (R$) *</label>
                <input className={`form-input ${errors.amount ? "error" : ""}`} name="amount" type="number" step="0.01" min="0.01" defaultValue={tx?.amount} placeholder="0,00" />
              </div>
              <div className="form-group">
                <label className="form-label">Data *</label>
                <input className={`form-input ${errors.date ? "error" : ""}`} name="date" type="date" defaultValue={tx?.date || new Date().toISOString().split("T")[0]} />
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">Categoria</label>
              <select className="form-input" name="category" defaultValue={tx?.category || "Outros"} style={{ cursor: "pointer" }}>
                {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            {isEdit && (
              <div style={{ padding: ".6rem .75rem", background: "var(--surface2)", borderRadius: "var(--radius)", fontSize: ".775rem", color: "var(--ink3)", borderLeft: "3px solid var(--border)" }}>
                Criado por <strong>{tx.createdBy}</strong> em {fmtDate(tx.createdAt)} · Última edição: {fmtDate(tx.updatedAt)}
              </div>
            )}
          </div>
          <div className="modal-footer">
            <button type="button" className="btn btn-ghost" onClick={onClose}>Cancelar</button>
            <button type="submit" className="btn btn-primary" style={{ width: "auto" }}>{isEdit ? "Salvar alterações" : "Criar transação"}</button>
          </div>
        </form>
      </div>
    </div>
  );
}

// ─── Delete Confirm Modal ──────────────────────────────────────────────────────
function DeleteModal({ tx, onConfirm, onClose }) {
  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal" style={{ maxWidth: 400 }}>
        <div className="modal-body confirm-modal">
          <div className="confirm-icon"><Icon.Trash /></div>
          <h3>Excluir transação?</h3>
          <p>A transação "<strong>{tx.description}</strong>" será marcada como excluída. O registro permanecerá para fins de auditoria (soft delete).</p>
          <div className="confirm-actions">
            <button className="btn btn-ghost" onClick={onClose}>Cancelar</button>
            <button className="btn btn-danger" onClick={onConfirm}>Excluir</button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Dashboard Page ────────────────────────────────────────────────────────────
function DashboardPage({ onNavigate }) {
  const [txs, setTxs] = useState([]);

  useEffect(() => {
    setTxs(getTransactions().filter(t => !t.deleted));
  }, []);

  const income = txs.filter(t => t.type === "income").reduce((s, t) => s + t.amount, 0);
  const expense = txs.filter(t => t.type === "expense").reduce((s, t) => s + t.amount, 0);
  const balance = income - expense;
  const recent = txs.slice(0, 5);

  return (
    <div className="page">
      <div className="balance-hero">
        <div>
          <div className="balance-title">Saldo disponível</div>
          <div className={`balance-amount ${balance >= 0 ? "positive" : "negative"}`}>{fmt(balance)}</div>
        </div>
        <div style={{ display: "flex", gap: ".75rem", flexWrap: "wrap" }}>
          <div className="balance-tag up">↑ {fmt(income)} entradas</div>
          <div className="balance-tag down">↓ {fmt(expense)} saídas</div>
        </div>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-label">Total de transações</div>
          <div className="stat-value neutral">{txs.length}</div>
          <div className="stat-sub">ativos no período</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Entradas</div>
          <div className="stat-value positive">{fmt(income)}</div>
          <div className="stat-sub">{txs.filter(t => t.type === "income").length} lançamentos</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Saídas</div>
          <div className="stat-value negative">{fmt(expense)}</div>
          <div className="stat-sub">{txs.filter(t => t.type === "expense").length} lançamentos</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Saldo</div>
          <div className={`stat-value ${balance >= 0 ? "positive" : "negative"}`}>{fmt(balance)}</div>
          <div className="stat-sub">{balance >= 0 ? "positivo" : "negativo"}</div>
        </div>
      </div>

      <div className="table-card">
        <div className="table-header">
          <div className="table-title">Lançamentos recentes</div>
          <button className="btn btn-ghost btn-sm" onClick={() => onNavigate("transactions")}>Ver todos →</button>
        </div>
        {recent.length === 0 ? (
          <div className="empty-state"><Icon.EmptyBox /><p>Nenhuma transação ainda.</p></div>
        ) : (
          <table>
            <thead><tr><th>Descrição</th><th>Categoria</th><th>Data</th><th>Tipo</th><th>Valor</th></tr></thead>
            <tbody>
              {recent.map(t => (
                <tr key={t.id}>
                  <td data-label="Descrição"><div className="tx-desc">{t.description}</div></td>
                  <td data-label="Categoria"><span className="chip">{t.category}</span></td>
                  <td data-label="Data">{fmtDate(t.date)}</td>
                  <td data-label="Tipo"><span className={`badge badge-${t.type}`}>{t.type === "income" ? "Entrada" : "Saída"}</span></td>
                  <td data-label="Valor"><span className={`amount-cell amount-${t.type}`}>{t.type === "expense" ? "-" : "+"}{fmt(t.amount)}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

// ─── Transactions Page ────────────────────────────────────────────────────────
function TransactionsPage() {
  const [txs, setTxs] = useState([]);
  const [filter, setFilter] = useState("all");
  const [catFilter, setCatFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [modal, setModal] = useState(null); // null | "create" | {edit: tx} | {delete: tx}

  const reload = useCallback(() => {
    setTxs(getTransactions().filter(t => !t.deleted));
  }, []);

  useEffect(() => { reload(); }, [reload]);

  const filtered = txs.filter(t => {
    if (filter !== "all" && t.type !== filter) return false;
    if (catFilter !== "all" && t.category !== catFilter) return false;
    if (search && !t.description.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  const handleSoftDelete = (tx) => {
    const all = getTransactions();
    const idx = all.findIndex(t => t.id === tx.id);
    if (idx >= 0) { all[idx].deleted = true; all[idx].updatedAt = new Date().toISOString(); }
    saveTransactions(all);
    toast("Transação excluída (soft delete — auditoria mantida).");
    setModal(null);
    reload();
  };

  const income = txs.reduce((s, t) => t.type === "income" ? s + t.amount : s, 0);
  const expense = txs.reduce((s, t) => t.type === "expense" ? s + t.amount : s, 0);

  return (
    <div className="page">
      <div className="stats-grid" style={{ marginBottom: "1.25rem" }}>
        <div className="stat-card">
          <div className="stat-label">Saldo</div>
          <div className={`stat-value ${income - expense >= 0 ? "positive" : "negative"}`}>{fmt(income - expense)}</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Entradas</div>
          <div className="stat-value positive">{fmt(income)}</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Saídas</div>
          <div className="stat-value negative">{fmt(expense)}</div>
        </div>
      </div>

      <div className="table-card">
        <div className="table-header">
          <div className="table-title">Todas as transações <span style={{ fontSize: ".8rem", color: "var(--ink3)", fontWeight: 400 }}>({filtered.length})</span></div>
          <div className="table-filters">
            <input className="search-input" placeholder="Buscar descrição…" value={search} onChange={e => setSearch(e.target.value)} />
            <select className="filter-select" value={filter} onChange={e => setFilter(e.target.value)}>
              <option value="all">Todos os tipos</option>
              <option value="income">Entradas</option>
              <option value="expense">Saídas</option>
            </select>
            <select className="filter-select" value={catFilter} onChange={e => setCatFilter(e.target.value)}>
              <option value="all">Todas as categorias</option>
              {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
            <button className="btn btn-primary btn-sm" style={{ width: "auto" }} onClick={() => setModal("create")}>
              <Icon.Plus /> Nova
            </button>
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="empty-state"><Icon.EmptyBox /><p>Nenhuma transação encontrada.</p></div>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Descrição</th>
                <th>Categoria</th>
                <th>Data</th>
                <th>Criado por</th>
                <th>Tipo</th>
                <th style={{ textAlign: "right" }}>Valor</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(t => (
                <tr key={t.id}>
                  <td data-label="Descrição">
                    <div className="tx-desc">{t.description}</div>
                    <div className="tx-cat">Atualizado em {fmtDate(t.updatedAt)}</div>
                  </td>
                  <td data-label="Categoria"><span className="chip">{t.category}</span></td>
                  <td data-label="Data">{fmtDate(t.date)}</td>
                  <td data-label="Criado por" style={{ fontSize: ".8rem", color: "var(--ink3)" }}>{t.createdBy}</td>
                  <td data-label="Tipo"><span className={`badge badge-${t.type}`}>{t.type === "income" ? "↑ Entrada" : "↓ Saída"}</span></td>
                  <td data-label="Valor" style={{ textAlign: "right" }}>
                    <span className={`amount-cell amount-${t.type}`}>{t.type === "expense" ? "−" : "+"}{fmt(t.amount)}</span>
                  </td>
                  <td>
                    <div className="row-actions">
                      <button className="btn btn-ghost btn-sm" title="Editar" onClick={() => setModal({ edit: t })}><Icon.Edit /></button>
                      <button className="btn btn-danger btn-sm" title="Excluir" onClick={() => setModal({ delete: t })}><Icon.Trash /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {(modal === "create" || modal?.edit) && (
        <TxModal tx={modal?.edit || null} onSave={() => { setModal(null); reload(); }} onClose={() => setModal(null)} />
      )}
      {modal?.delete && (
        <DeleteModal tx={modal.delete} onConfirm={() => handleSoftDelete(modal.delete)} onClose={() => setModal(null)} />
      )}
    </div>
  );
}

// ─── App Shell ─────────────────────────────────────────────────────────────────
function AppShell() {
  const { user, logout } = useAuth();
  const [page, setPage] = useState("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const navigate = (p) => { setPage(p); setSidebarOpen(false); };

  const navItems = [
    { id: "dashboard", label: "Dashboard", icon: <Icon.Dashboard /> },
    { id: "transactions", label: "Transações", icon: <Icon.Transactions /> },
  ];

  const initials = user?.name?.split(" ").map(w => w[0]).slice(0, 2).join("").toUpperCase() || "FF";

  return (
    <div className="app-layout">
      {sidebarOpen && <div className="sidebar-overlay" onClick={() => setSidebarOpen(false)} />}
      <aside className={`sidebar ${sidebarOpen ? "open" : ""}`}>
        <div className="sidebar-logo">
          <div className="brand-mark"><Icon.Logo /></div>
          <span>FinTech Flow</span>
        </div>
        <div className="nav-section">
          <div className="nav-label">Menu</div>
          {navItems.map(item => (
            <button key={item.id} className={`nav-item ${page === item.id ? "active" : ""}`} onClick={() => navigate(item.id)}>
              {item.icon} {item.label}
            </button>
          ))}
        </div>
        <div className="sidebar-footer">
          <div className="user-chip">
            <div className="avatar">{initials}</div>
            <div className="user-info">
              <div className="user-name">{user?.name}</div>
              <div className="user-email">{user?.email}</div>
            </div>
            <button className="logout-btn" title="Sair" onClick={logout}><Icon.Logout /></button>
          </div>
        </div>
      </aside>

      <div className="main">
        <div className="mobile-topbar">
          <div className="sidebar-logo" style={{ padding: 0, border: "none", marginBottom: 0 }}>
            <div className="brand-mark"><Icon.Logo /></div>
            <span style={{ color: "var(--gold)", fontWeight: 600 }}>FinTech Flow</span>
          </div>
          <button className="hamburger" onClick={() => setSidebarOpen(s => !s)}><Icon.Menu /></button>
        </div>

        <div className="topbar">
          <h1>{page === "dashboard" ? "Dashboard" : "Transações"}</h1>
          <div className="topbar-actions">
            <div className="avatar" style={{ fontSize: ".8rem" }}>{initials}</div>
          </div>
        </div>

        {page === "dashboard" && <DashboardPage onNavigate={navigate} />}
        {page === "transactions" && <TransactionsPage />}
      </div>
    </div>
  );
}

// ─── Root ──────────────────────────────────────────────────────────────────────
export default function App() {
  useEffect(() => { ensureSeedData(); }, []);
  const [, forceUpdate] = useState(0);

  return (
    <AuthProvider>
      <style>{css}</style>
      <Toasts />
      <AuthGate />
    </AuthProvider>
  );
}

function AuthGate() {
  const { user } = useAuth();
  return user ? <AppShell /> : <AuthPage />;
}
