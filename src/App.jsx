import { useState } from 'react';
import Sidebar from './components/Sidebar';
import TopBar from './components/TopBar';
import Dashboard from './pages/Dashboard';
import RiwayatKasus from './pages/RiwayatKasus';
import ProfilJadwal from './pages/ProfilJadwal';
import RuangKonsultasi from './pages/RuangKonsultasi';
import LoginSelection from './pages/LoginSelection';
import BookingFlow from './pages/BookingFlow';
import ReportDetail from './pages/ReportDetail';
import { ThemeProvider } from './contexts/ThemeContext';
import './index.css';

export default function App() {
  const [role, setRole] = useState(null);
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
      laporan: {
        searchPlaceholder: 'Cari laporan, pasien, atau nomor kasus...',
        actionLabel: 'Laporan Kasus',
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
      booking: {
        searchPlaceholder: 'Cari jadwal atau konsultan...',
        actionLabel: 'Pilih Jadwal',
      },
      payment: {
        searchPlaceholder: 'Cari metode pembayaran...',
        actionLabel: 'Secure Checkout',
      },
      report: {
        searchPlaceholder: 'Cari dokumen laporan...',
        actionLabel: 'Detail Laporan',
      },
    },
  };

  const handleLogin = (nextRole) => {
    setRole(nextRole);
    setPage('dashboard');
  };

  const handleLogout = () => {
    setRole(null);
    setPage('dashboard');
  };

  const navActive = {
    booking: 'marketplace',
    payment: 'marketplace',
    report: role === 'lawyer' ? 'laporan' : 'history',
  }[page] || page;

  if (!role) {
    return (
      <ThemeProvider>
        <LoginSelection onLogin={handleLogin} />
      </ThemeProvider>
    );
  }

  const navigate = (nextPage) => {
    setPage(nextPage);
  };

  const renderPage = () => {
    if (role === 'lawyer') {
      switch (page) {
        case 'dashboard':
          return <Dashboard role={role} onNavigate={navigate} />;
        case 'kasus':
          return <RiwayatKasus role={role} onNavigate={navigate} />;
        case 'profil':
          return <ProfilJadwal role={role} />;
        case 'konsultasi':
          return <RuangKonsultasi role={role} />;
        case 'laporan':
          return <ReportDetail role={role} onNavigate={navigate} />;
        default:
          return <Dashboard role={role} onNavigate={navigate} />;
      }
    }

    switch (page) {
      case 'dashboard':
        return <Dashboard role={role} onNavigate={navigate} />;
      case 'navigator':
        return <RuangKonsultasi role={role} onNavigate={navigate} />;
      case 'checklist':
        return <ProfilJadwal role={role} />;
      case 'marketplace':
        return <RiwayatKasus role={role} onNavigate={navigate} />;
      case 'history':
        return <RuangKonsultasi role={role} historyMode onNavigate={navigate} />;
      case 'booking':
        return <BookingFlow step="booking" onNavigate={navigate} />;
      case 'payment':
        return <BookingFlow step="payment" onNavigate={navigate} />;
      case 'report':
        return <ReportDetail role={role} onNavigate={navigate} />;
      default:
        return <Dashboard role={role} onNavigate={navigate} />;
    }
  };

  return (
    <ThemeProvider>
      <div className="app-shell">
        <Sidebar active={navActive} onNav={navigate} role={role} onLogout={handleLogout} />
        <div className="app-main">
          <TopBar {...(pageMeta[role][page] || pageMeta[role].dashboard)} role={role} />
          <main className={`page-scroll ${role === 'customer' && page === 'navigator' ? 'page-scroll--navigator' : ''}`}>
            {renderPage()}
          </main>
        </div>
      </div>
    </ThemeProvider>
  );
}
