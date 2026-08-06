import { NavLink } from 'react-router-dom';

const NAV_ITEMS = [
  { to: '/dashboard', icon: '◈', label: 'COMMAND CENTER' },
  { to: '/verify', icon: '⬡', label: 'NEW VERIFICATION' },
  { to: '/history', icon: '≡', label: 'INTEL HISTORY' },
  { to: '/reports', icon: '⊞', label: 'REPORTS VAULT' },
  { to: '/profile', icon: '◉', label: 'OPERATOR PROFILE' },
];

export default function Sidebar() {
  return (
    <aside className="fixed left-0 top-0 h-full w-64 bg-terminal border-r border-border z-40 flex flex-col">
      <div className="p-6 border-b border-border">
        <div className="font-display text-lg font-bold text-cyan-glow tracking-wider">🛡️ TRUTHLENS</div>
        <div className="font-mono text-xs text-text-terminal mt-2">
          <span className="blink">●</span> SYSTEM ACTIVE
        </div>
      </div>
      <nav className="flex-1 p-4 space-y-1">
        {NAV_ITEMS.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 font-mono text-xs tracking-wider transition-colors ${
                isActive
                  ? 'bg-cyan-ghost text-cyan-glow border-l-2 border-cyan-glow'
                  : 'text-text-secondary hover:text-text-primary hover:bg-panel'
              }`
            }
          >
            <span>{item.icon}</span>
            {item.label}
          </NavLink>
        ))}
      </nav>
      <div className="p-4 border-t border-border font-mono text-[10px] text-text-secondary space-y-1">
        <div>🔒 ENCRYPTION: ACTIVE</div>
        <div>⚡ SESSION SECURE</div>
      </div>
    </aside>
  );
}

export function DashboardLayout({ children }) {
  return (
    <div className="min-h-screen bg-void">
      <Sidebar />
      <main className="ml-64 min-h-screen">
        {children}
      </main>
    </div>
  );
}
