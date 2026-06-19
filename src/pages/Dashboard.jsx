import {
  ArrowRight,
  BadgeCheck,
  BarChart3,
  Bot,
  BriefcaseBusiness,
  CalendarRange,
  CheckCheck,
  Clock3,
  FileText,
  Search,
  ShieldCheck,
  Sparkles,
  Store,
  Wallet,
  Scale,
} from 'lucide-react';

const stats = [
  { label: 'Konsultasi Aktif', value: '12', icon: BriefcaseBusiness, accent: 'blue' },
  { label: 'Kasus Menunggu', value: '05', icon: Clock3, accent: 'amber' },
  { label: 'Kasus Selesai', value: '148', icon: BadgeCheck, accent: 'green' },
  { label: 'Total Pendapatan', value: 'Rp 42.5M', icon: Wallet, accent: 'indigo' },
];

const activities = [
  { title: 'Klien baru menghubungi Anda', detail: 'Pembaruan untuk kontrak kerja PKB-2026', time: '7 menit lalu', icon: BriefcaseBusiness, tone: 'blue' },
  { title: 'Dokumen baru diunggah', detail: 'Akta merger dan lampiran legalitas', time: '1 jam lalu', icon: FileText, tone: 'green' },
  { title: 'Pesan belum dibalas', detail: 'Rima: mohon update tenggat mediasi hari ini', time: '5 menit lalu', icon: CheckCheck, tone: 'rose' },
];

const quickLinks = [
  { title: 'Ruang Konsultasi', caption: 'Buka sesi aktif dengan klien', icon: Scale, primary: true, target: 'konsultasi' },
  { title: 'Lihat Kasus Terbaru', caption: 'Tinjau dokumen masuk hari ini', icon: CalendarRange, target: 'kasus' },
];

const accentMap = {
  blue: 'is-blue',
  amber: 'is-amber',
  green: 'is-green',
  indigo: 'is-indigo',
  rose: 'is-rose',
};

const featureCards = [
  {
    key: 'navigator',
    title: 'AI Navigator',
    body: 'Dapatkan konsultasi hukum instan dan panduan awal untuk memahami kasus Anda.',
    cta: 'Mulai Chat',
    icon: Bot,
    accent: 'teal',
  },
  {
    key: 'checklist',
    title: 'Checklist Dokumen',
    body: 'Kelengkapan berkas administrasi Anda untuk kasus "Sengketa Properti A1".',
    cta: 'Lihat Berkas',
    icon: CheckCheck,
    accent: 'mint',
    progress: 65,
  },
  {
    key: 'marketplace',
    title: 'Marketplace Pengacara',
    body: 'Temukan pengacara berlisensi dan berpengalaman yang sesuai dengan kebutuhan Anda.',
    cta: 'Cari Advokat',
    icon: Store,
    accent: 'gray',
  },
];

const histories = [
  {
    title: 'Konsultasi Sengketa Tanah',
    time: 'Sesi chat terakhir: 24 Okt 2023',
    status: 'AKTIF',
    icon: BriefcaseBusiness,
  },
  {
    title: 'Drafting Kontrak Kerjasama',
    time: 'Sesi chat terakhir: 12 Okt 2023',
    status: 'SELESAI',
    icon: ShieldCheck,
  },
  {
    title: 'Diskusi Hak Cipta Brand',
    time: 'Sesi chat terakhir: 05 Sep 2023',
    status: 'ARSIP',
    icon: Clock3,
  },
];

function StatCard({ label, value, icon: Icon, accent, delay }) {
  return (
    <div className={`metric-card animate-in-${delay}`}>
      <div className="metric-card__head">
        <span>{label}</span>
        <div className={`metric-card__icon ${accentMap[accent]}`}>
          <Icon size={16} />
        </div>
      </div>
      <div className="metric-card__value">{value}</div>
    </div>
  );
}

function LawyerDashboard({ onNavigate }) {
  return (
    <div className="page dashboard-page">
      <div className="metrics-grid">
        {stats.map((s, i) => <StatCard key={s.label} {...s} delay={i + 1} />)}
      </div>

      <div className="dashboard-grid">
        <section className="panel animate-in-3">
          <div className="panel__header">
            <h3>Aktivitas Terbaru</h3>
            <button className="text-link">
              Lihat Semua <ArrowRight size={12} />
            </button>
          </div>
          <div className="activity-list">
            {activities.map((a, i) => (
              <div key={i} className="activity-row">
                <div className={`activity-row__icon ${accentMap[a.tone]}`}>
                  <a.icon size={16} />
                </div>
                <div className="activity-row__content">
                  <div>{a.title}</div>
                  <p>{a.detail}</p>
                </div>
                <span>{a.time}</span>
              </div>
            ))}
          </div>
          <div className="quick-link-grid">
            {quickLinks.map((link) => (
              <button
                key={link.title}
                className={`quick-link ${link.primary ? 'quick-link--primary' : ''}`}
                onClick={() => onNavigate(link.target)}
              >
                <link.icon size={16} />
                <div>
                  <strong>{link.title}</strong>
                  <span>{link.caption}</span>
                </div>
              </button>
            ))}
          </div>
        </section>

        <section className="panel panel--stacked animate-in-4">
          <div className="panel__header">
            <h3>Insight & Statistik</h3>
            <span className="status-pill">98%</span>
          </div>
          <div className="insight-top">
            <div className="insight-gauge">
              <div className="insight-gauge__ring">
                <span>98%</span>
              </div>
              <div>
                <strong>Tingkat Keberhasilan</strong>
                <p>Naik 2.4% dari pekan lalu</p>
              </div>
            </div>
            <div className="mini-chart">
              {[40, 60, 50, 80, 70, 90, 75].map((h, i) => (
                <div key={i} className={`mini-chart__bar ${i === 5 ? 'is-highlight' : ''}`} style={{ height: `${h}%` }} />
              ))}
            </div>
          </div>
          <div className="weekly-chart">
            <div className="weekly-chart__label">Jumlah Kasus per Minggu</div>
            {['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'].map((d, i) => (
              <div key={d} className="weekly-chart__item">
                <div className={`weekly-chart__column ${i === 3 ? 'is-current' : ''}`} style={{ height: [30, 45, 25, 55, 40, 20][i] }} />
                <span>{d}</span>
              </div>
            ))}
          </div>
          <div className="online-switch">
            <div>
              <strong>Status Anda Online</strong>
              <p>Status diatur manual</p>
            </div>
            <button className="switch is-on" aria-label="status online">
              <span />
            </button>
          </div>
        </section>
      </div>

      <section className="dashboard-banner animate-in-4">
        <div>
          <strong>Sertifikasi Pro-Bono</strong>
          <p>Anda telah mencapai tingkat kontribusi layanan publik bulan ini.</p>
          <button className="banner-button" onClick={() => onNavigate('laporan')}>Lihat Laporan</button>
        </div>
        <div className="banner-visual">
          <BarChart3 size={58} />
        </div>
      </section>
    </div>
  );
}

export default function Dashboard({ onNavigate, role }) {
  if (role === 'lawyer') {
    return <LawyerDashboard onNavigate={onNavigate} />;
  }

  return (
    <div className="page customer-dashboard">
      <section className="welcome-section animate-in">
        <div>
          <div className="welcome-section__eyebrow">CUSTOMER SECTION</div>
          <h1>Mulai dari AI, lengkapi dokumen, lalu booking konsultan tepercaya.</h1>
        </div>
        <button className="underline-tab">Dashboard</button>
      </section>

      <section className="feature-grid animate-in-2">
        {featureCards.map((card) => {
          const Icon = card.icon;
          return (
            <article key={card.key} className={`feature-card feature-card--${card.accent}`}>
              <div className="feature-card__icon">
                <Icon size={22} />
              </div>
              <div className="feature-card__content">
                <h3>{card.title}</h3>
                <p>{card.body}</p>
              </div>
              {typeof card.progress === 'number' ? (
                <div className="feature-card__progress">
                  <div className="feature-card__progress-label">
                    <span>PROGRESS</span>
                    <strong>{card.progress}%</strong>
                  </div>
                  <div className="progress-bar">
                    <span style={{ width: `${card.progress}%` }} />
                  </div>
                </div>
              ) : null}
              <button className={`feature-card__button ${card.key === 'marketplace' ? 'is-primary' : ''}`} onClick={() => onNavigate(card.key)}>
                {card.cta}
              </button>
              {card.key === 'marketplace' ? (
                <div className="feature-card__avatars">
                  {['AW', 'BS', 'AS', '+24'].map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              ) : null}
            </article>
          );
        })}
      </section>

      <section className="history-section panel animate-in-3">
        <div className="panel__header">
          <h3>Riwayat Kasus</h3>
          <button className="text-link" onClick={() => onNavigate('history')}>
            Lihat Semua <ArrowRight size={12} />
          </button>
        </div>

        <div className="history-list">
          {histories.map((item) => {
            const Icon = item.icon;
            return (
              <button key={item.title} className="history-row" onClick={() => onNavigate('history')}>
                <div className="history-row__icon">
                  <Icon size={16} />
                </div>
                <div className="history-row__copy">
                  <strong>{item.title}</strong>
                  <span>{item.time}</span>
                </div>
                <div className={`history-row__status history-row__status--${item.status.toLowerCase()}`}>
                  {item.status}
                </div>
              </button>
            );
          })}
        </div>
      </section>

      <section className="dashboard-strip animate-in-4">
        <div className="dashboard-strip__copy">
          <Sparkles size={18} />
          <span>Butuh bantuan cepat? Mulai dengan AI Navigator lalu lanjut ke pengacara jika perlu.</span>
        </div>
        <button className="search-cta" onClick={() => onNavigate('marketplace')}>
          <Search size={14} />
          Cari Konsultan
        </button>
      </section>
    </div>
  );
}
