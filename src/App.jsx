import { useState } from 'react';
import Sidebar from './components/Sidebar';
import TopBar from './components/TopBar';
import Dashboard from './pages/Dashboard';
import RiwayatKasus from './pages/RiwayatKasus';
import ProfilJadwal from './pages/ProfilJadwal';
import RuangKonsultasi from './pages/RuangKonsultasi';
import { ThemeProvider } from './contexts/ThemeContext';
import './index.css';

export default function App() {
  const [role, setRole] = useState('lawyer');
  const [page, setPage] = useState('dashboard');

  const pageMeta = {
    lawyer: {
      dashboard: {
        searchPlaceholder: 'Cari nomor kasus atau klien...',
        actionLabel: 'Lawyer Workspace',
      },
      kasus: {
        searchPlaceholder: 'Cari kasus, klien, atau dokumen...',
        actionLabel: 'Riwayat Kasus',
      },
      profil: {
        searchPlaceholder: 'Cari kasus atau dokumen...',
        actionLabel: 'Profil & Jadwal',
      },
      konsultasi: {
        searchPlaceholder: 'Cari klien atau nomor kasus...',
        actionLabel: 'Ruang Konsultasi',
      },
    },
    customer: {
      dashboard: {
        searchPlaceholder: 'Search regulations...',
        actionLabel: 'Customer Workspace',
      },
      navigator: {
        searchPlaceholder: 'Search regulations...',
        actionLabel: 'AI Navigator',
      },
      checklist: {
        searchPlaceholder: 'Search regulations...',
        actionLabel: 'Checklist',
      },
      marketplace: {
        searchPlaceholder: 'Cari spesialisasi, nama, atau kasus...',
        actionLabel: 'Marketplace',
      },
      history: {
        searchPlaceholder: 'Cari kasus, dokumen, atau percakapan...',
        actionLabel: 'Case History',
      },
    },
  };

  const handleRoleChange = (nextRole) => {
    setRole(nextRole);
    setPage(nextRole === 'lawyer' ? 'dashboard' : 'dashboard');
  };

  const renderPage = () => {
    if (role === 'lawyer') {
      switch (page) {
        case 'dashboard':
          return <Dashboard role={role} onNavigate={setPage} />;
        case 'kasus':
          return <RiwayatKasus role={role} />;
        case 'profil':
          return <ProfilJadwal role={role} />;
        case 'konsultasi':
          return <RuangKonsultasi role={role} />;
        default:
          return <Dashboard role={role} onNavigate={setPage} />;
      }
    }

    switch (page) {
      case 'dashboard':
        return <Dashboard role={role} onNavigate={setPage} />;
      case 'navigator':
        return <RuangKonsultasi role={role} />;
      case 'checklist':
        return <ProfilJadwal role={role} />;
      case 'marketplace':
        return <RiwayatKasus role={role} />;
      case 'history':
        return <RuangKonsultasi role={role} historyMode />;
      default:
        return <Dashboard role={role} onNavigate={setPage} />;
    }
  };

  return (
    <ThemeProvider>
      <div className="app-shell">
        <Sidebar active={page} onNav={setPage} role={role} onRoleChange={handleRoleChange} />
        <div className="app-main">
          <TopBar {...pageMeta[role][page]} role={role} />
          <main className={`page-scroll ${role === 'customer' && page === 'navigator' ? 'page-scroll--navigator' : ''}`}>
            {renderPage()}
          </main>
        </div>
      </div>
    </ThemeProvider>
  );
}
