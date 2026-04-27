import { Bell, MessageSquare, Moon, Sun, Search } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';

export default function TopBar({ searchPlaceholder, actionLabel, role }) {
  const { isDark, toggleTheme } = useTheme();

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
        <button className="icon-button" onClick={toggleTheme}>
          {isDark ? <Sun size={16} color="var(--text-2)" /> : <Moon size={16} color="var(--text-2)" />}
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
