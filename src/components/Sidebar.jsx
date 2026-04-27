import {
  Bot,
  BriefcaseBusiness,
  CalendarDays,
  ClipboardList,
  LayoutDashboard,
  LogOut,
  MessageSquareText,
  Scale,
  Store,
} from 'lucide-react';

const navByRole = {
  lawyer: [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'konsultasi', label: 'Ruang Konsultasi', icon: MessageSquareText },
    { id: 'kasus', label: 'Riwayat Kasus', icon: BriefcaseBusiness },
    { id: 'profil', label: 'Profil & Jadwal', icon: CalendarDays },
  ],
  customer: [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'navigator', label: 'AI Navigator', icon: Bot },
    { id: 'checklist', label: 'Checklist', icon: ClipboardList },
    { id: 'marketplace', label: 'Konsultan', icon: Store },
    { id: 'history', label: 'Case History', icon: BriefcaseBusiness },
  ],
};

export default function Sidebar({ active, onNav, role, onRoleChange }) {
  const navItems = navByRole[role];

  return (
    <aside className="sidebar">
      <div className="sidebar__brand">
        <div className="brand-mark">
          <Scale size={15} />
        </div>
        <div className="sidebar__brand-copy">
          <strong>MyBiro</strong>
          <span>THE DIGITAL ARCHITECT</span>
        </div>
      </div>

      <div className="role-switch">
        <button
          className={`role-switch__button ${role === 'lawyer' ? 'is-active' : ''}`}
          onClick={() => onRoleChange('lawyer')}
        >
          Lawyer
        </button>
        <button
          className={`role-switch__button ${role === 'customer' ? 'is-active' : ''}`}
          onClick={() => onRoleChange('customer')}
        >
          Customer
        </button>
      </div>

      <nav className="sidebar__nav">
        {navItems.map((item) => {
          const isActive = active === item.id;
          const Icon = item.icon;

          return (
            <button
              key={item.id}
              onClick={() => onNav(item.id)}
              className={`sidebar__link ${isActive ? 'is-active' : ''}`}
            >
              <Icon size={17} strokeWidth={isActive ? 2.2 : 1.9} />
              <span>{item.label}</span>
              {isActive ? <span className="sidebar__active-bar" aria-hidden="true" /> : null}
            </button>
          );
        })}
      </nav>

      <button className="sidebar__logout">
        <LogOut size={15} />
        <span>Logout</span>
      </button>
    </aside>
  );
}
