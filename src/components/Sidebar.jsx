import {
  Bot,
  BriefcaseBusiness,
  CalendarDays,
  ClipboardList,
  FileText,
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
    { id: 'laporan', label: 'Laporan Kasus', icon: FileText },
  ],
  customer: [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'navigator', label: 'AI Navigator', icon: Bot },
    { id: 'checklist', label: 'Checklist', icon: ClipboardList },
    { id: 'marketplace', label: 'Konsultan', icon: Store },
    { id: 'history', label: 'Case History', icon: BriefcaseBusiness },
  ],
};

const profileByRole = {
  lawyer: {
    avatar: 'SW',
    name: 'Adv. Sarah Wijaya S.H., LL.M',
    caption: 'Senior Counsel',
  },
  customer: {
    avatar: 'AB',
    name: 'Alexander Budi',
    caption: 'Customer Account',
  },
};

export default function Sidebar({ active, onNav, role, onLogout }) {
  const navItems = navByRole[role];
  const profile = profileByRole[role];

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

      <div className="sidebar-profile">
        <div className={`sidebar-profile__avatar sidebar-profile__avatar--${role}`}>
          {profile.avatar}
        </div>
        <div>
          <strong>{profile.name}</strong>
          <span>{profile.caption}</span>
        </div>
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

      <button className="sidebar__logout" onClick={onLogout}>
        <LogOut size={15} />
        <span>Logout</span>
      </button>
    </aside>
  );
}
