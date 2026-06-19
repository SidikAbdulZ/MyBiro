import {
  ChevronLeft,
  ChevronRight,
  Download,
  FileText,
  Filter,
  Search,
  SlidersHorizontal,
  Star,
} from 'lucide-react';

const cases = [
  { id: 'CS-2023-0081', client: 'Bambang Wijaya', type: 'Sengketa Tanah (Perdata)', status: 'BERHASIL', date: '14 Okt 2023' },
  { id: 'CS-2023-0094', client: 'Siti Rahmawati', type: 'Akuisisi PT. Maju Jaya', status: 'GAGAL', date: '28 Sep 2023' },
  { id: 'CS-2023-0102', client: 'Koperasi Sejahtera', type: 'Audit Internal', status: 'DIBATALKAN', date: '15 Sep 2023' },
  { id: 'CS-2023-0115', client: 'Indira Laksmi', type: 'Pencemaran Nama Baik', status: 'BERHASIL', date: '02 Sep 2023' },
];

const statusColors = {
  BERHASIL: { bg: '#ECFDF5', color: '#059669' },
  GAGAL: { bg: '#FEF2F2', color: '#DC2626' },
  DIBATALKAN: { bg: '#F1F5F9', color: '#64748B' },
};

const filters = ['Semua Tarif', 'Spesialis Sengketa Medis', 'Rating 4+', 'Tersedia Sekarang', 'Wilayah Jakarta'];

const lawyers = [
  { name: 'Adv. Budi Santoso, S.H.', field: 'SPESIALIS SENGKETA MEDIS', rating: '4.9', cases: '120 Kasus', price: 'Rp 450k/jam' },
  { name: 'Adv. Sarah Wijaya, S.H., LL.M.', field: 'HUKUM KORPORAT', rating: '5.0', cases: '85 Kasus', price: 'Rp 250k/jam' },
  { name: 'Adv. Ahmad Salim, S.H.', field: 'SENGKETA TANAH', rating: '4.8', cases: '210 Kasus', price: 'Rp 350k/jam' },
  { name: 'Adv. Rina Wijaya, S.H.', field: 'HUKUM KELUARGA', rating: '4.9', cases: '156 Kasus', price: 'Rp 400k/jam' },
  { name: 'Adv. Bambang Heru, S.H.', field: 'PIDANA UMUM', rating: '4.7', cases: '340 Kasus', price: 'Rp 500k/jam' },
  { name: 'Adv. Denny Pratama, S.H.', field: 'HAK KEKAYAAN INTELEKTUAL', rating: '4.9', cases: '92 Kasus', price: 'Rp 750k/jam' },
];

function LawyerRiwayatKasus({ onNavigate }) {
  return (
    <div className="page">
      <div className="page-title animate-in">
        <span className="eyebrow">Archive Registry</span>
        <h1>Riwayat Kasus</h1>
        <p>Manajemen data kasus yang telah selesai, dibatalkan, atau diarsipkan dalam sistem MyBiro.</p>
      </div>

      <div className="summary-row animate-in-2">
        {[
          { label: 'Total Kasus', value: '142', color: 'var(--text)' },
          { label: 'Aktif', value: '128', color: 'var(--primary)' },
          { label: 'Tingkat Sukses', value: '90%', color: 'var(--success)' },
        ].map((s) => (
          <div key={s.label} className="summary-card">
            <div className="summary-card__value" style={{ color: s.color }}>{s.value}</div>
            <div className="summary-card__label">{s.label}</div>
          </div>
        ))}
      </div>

      <section className="panel table-panel animate-in-3">
        <div className="table-toolbar">
          <div className="toolbar-group">
            {['Semua Kategori', 'Semua Status'].map((f) => (
              <button key={f} className="filter-chip">
                <Filter size={12} /> {f}
              </button>
            ))}
          </div>
          <button className="primary-button small">
            <Download size={13} /> Export Report
          </button>
        </div>

        <div className="cases-table cases-table--head">
          <span>Klien & Kasus</span>
          <span>Tipe Kasus</span>
          <span>Status Akhir</span>
          <span>Tanggal Selesai</span>
          <span></span>
        </div>

        {cases.map((c, i) => (
          <div key={c.id} className="cases-table cases-table--row">
            <div className="case-client">
              <div className="case-client__avatar">{i + 1}</div>
              <div>
                <div className="case-client__name">{c.client}</div>
                <div className="case-client__meta">{c.id}</div>
              </div>
            </div>
            <div className="case-muted">{c.type}</div>
            <div>
              <span className="table-status" style={statusColors[c.status]}>
                {c.status}
              </span>
            </div>
            <div className="case-muted">{c.date}</div>
            <div>
              <button className="ghost-button small" onClick={() => onNavigate('laporan')}>Lihat Detail</button>
            </div>
          </div>
        ))}

        <div className="table-footer">
          <span>Menampilkan 1-4 dari 142 Kasus</span>
          <div className="pagination">
            {[<ChevronLeft size={14} />, '1', '2', '3', <ChevronRight size={14} />].map((p, i) => (
              <button key={i} className={`page-button ${i === 1 ? 'is-active' : ''}`}>
                {p}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="archive-banner">
        <div>
          <strong>Ingin tinjau performa tahunan?</strong>
          <p>Unduh laporan lengkap PDF kinerja Anda tahun ini secara gratis.</p>
        </div>
        <button className="banner-button banner-button--light">
          Unduh Dokumen .PDF
        </button>
      </section>

      <section className="panel case-activity-panel animate-in-4">
        <div className="panel__header">
          <h3>Aktivitas Terakhir</h3>
          <button className="text-link">Lihat Semua</button>
        </div>
        <div className="activity-list">
          {[
            'Arsip Kasus #CS-2023-0115 selesai',
            'Update status klien Indira Laksmi',
            'Laporan bulanan September dibuat',
          ].map((item, index) => (
            <div key={item} className="activity-row">
              <div className={`activity-row__icon ${index === 0 ? 'is-blue' : index === 1 ? 'is-green' : 'is-indigo'}`}>
                <FileText size={15} />
              </div>
              <div className="activity-row__content">
                <div>{item}</div>
                <p>{index === 0 ? '2 jam yang lalu' : index === 1 ? 'Kemarin, 14:20' : '01 Okt 2023'}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default function RiwayatKasus({ role, onNavigate }) {
  if (role === 'lawyer') {
    return <LawyerRiwayatKasus onNavigate={onNavigate} />;
  }

  return (
    <div className="page marketplace-page">
      <section className="marketplace-hero animate-in">
        <div className="marketplace-hero__eyebrow">PREMIUM LEGAL NETWORK</div>
        <div className="marketplace-hero__row">
          <div>
            <h1>Temukan Advokat Terbaik & Terpercaya.</h1>
          </div>
          <div className="marketplace-search">
            <Search size={16} color="var(--text-3)" />
            <input placeholder="Cari spesialisasi, nama, atau kasus..." />
            <button className="marketplace-search__button">Cari</button>
          </div>
        </div>
      </section>

      <section className="marketplace-filters animate-in-2">
        {filters.map((item, index) => (
          <button key={item} className={`filter-pill ${index === 0 ? 'is-active' : ''}`}>
            {item}
          </button>
        ))}
        <button className="filter-link">
          <SlidersHorizontal size={14} />
          Semua Filter
        </button>
      </section>

      <section className="lawyer-grid animate-in-3">
        {lawyers.map((lawyer, index) => (
          <article key={lawyer.name} className="lawyer-card">
            <div className={`lawyer-card__photo lawyer-card__photo--${index % 6}`}>
              <span>{lawyer.name.split(' ')[1][0]}{lawyer.name.split(' ')[2][0]}</span>
            </div>
            <div className="lawyer-card__body">
              <div className="lawyer-card__field">{lawyer.field}</div>
              <h3>{lawyer.name}</h3>
              <div className="lawyer-card__meta">
                <Star size={12} fill="#f6b73c" color="#f6b73c" />
                <span>{lawyer.rating}</span>
                <small>({lawyer.cases})</small>
              </div>
            </div>
            <div className="lawyer-card__footer">
              <div>
                <span>KONSULTASI MULAI</span>
                <strong>{lawyer.price}</strong>
              </div>
              <button className="lawyer-card__button" onClick={() => onNavigate('booking')}>Lihat Profil</button>
            </div>
          </article>
        ))}
      </section>

      <section className="marketplace-pagination animate-in-4">
        <button className="page-button"><ChevronLeft size={14} /></button>
        <button className="page-button is-active">1</button>
        <button className="page-button">2</button>
        <button className="page-button">3</button>
        <span>...</span>
        <button className="page-button">12</button>
        <button className="page-button"><ChevronRight size={14} /></button>
      </section>
    </div>
  );
}
