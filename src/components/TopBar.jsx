import { Bell, MessageSquare, Monitor, Search } from 'lucide-react';

export default function TopBar({ searchPlaceholder, actionLabel, role }) {
  return (
    <header className="topbar">
      <div className="topbar__spacer" />

      <div className="topbar__search">
        <Search size={14} color="var(--text-3)" />
        <input placeholder={searchPlaceholder} className="topbar__input" />
      </div>

      <div className="topbar__actions">
        <button className="icon-button">
          <Bell size={16} color="var(--text-2)" />
        </button>
        <button className="icon-button">
          <Monitor size={16} color="var(--text-2)" />
        </button>
        <button className="icon-button">
          <MessageSquare size={16} color="var(--text-2)" />
        </button>
        <div className="topbar__avatar">{role === 'lawyer' ? 'SW' : 'A'}</div>
      </div>

      {actionLabel ? <div className="topbar__context">{actionLabel}</div> : null}
    </header>
  );
}
