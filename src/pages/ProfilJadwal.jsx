import { Camera, Check, ChevronDown, CircleAlert, Edit2, Eye, Save, Star, Upload } from 'lucide-react';
import { useState } from 'react';

const schedule = [
  { day: 'Senin', active: true },
  { day: 'Selasa', active: true },
  { day: 'Rabu', active: true },
  { day: 'Kamis', active: true },
  { day: 'Jumat', active: true },
  { day: 'Sabtu', active: false },
  { day: 'Minggu', active: false },
];

const claimTypes = ['Klaim BPJS Kesehatan', 'Klaim Asuransi Swasta'];

const documents = [
  { name: 'Kartu Identitas (KTP & KK)', status: 'WAJIB', uploaded: true },
  { name: 'Kartu BPJS/Polis Asuransi', status: 'WAJIB', uploaded: true },
  { name: 'Surat Rujukan Faskes Tingkat 1', status: 'WAJIB', uploaded: true, focus: true },
  { name: 'Resume Medis Pasien', status: 'OPSIONAL', uploaded: false },
];

function Toggle({ active, onChange }) {
  return (
    <button onClick={onChange} className={`switch ${active ? 'is-on' : ''}`} aria-label="toggle">
      <span />
    </button>
  );
}

function LawyerProfilJadwal() {
  const [days, setDays] = useState(schedule);
  const [editing, setEditing] = useState(false);
  const [status, setStatus] = useState(true);

  const toggleDay = (i) => {
    setDays((d) => d.map((day, idx) => (idx === i ? { ...day, active: !day.active } : day)));
  };

  return (
    <div className="page">
      <div className="page-title animate-in">
        <h1>Profil & Jadwal</h1>
        <p>
          Kelola identitas digital Anda, struktur biaya, dan ketersediaan waktu untuk memberikan layanan hukum terbaik.
        </p>
      </div>

      <div className="profile-layout">
        <section className="panel profile-card animate-in-2">
          <div className="profile-card__top">
            <div className="profile-portrait">
              <div className="profile-portrait__photo">
                <Camera size={18} />
              </div>
              <button className="profile-portrait__badge">
                <Camera size={12} />
              </button>
            </div>
            <div className="profile-card__meta">
              <div className="profile-card__name">Adv. Sarah Wijaya S.H., LL.M</div>
              <div className="profile-card__specialty">
                Spesialisasi: Hukum Korporasi & Arbitrase Internasional
              </div>
              <div className="profile-card__status">
                <span>Status Aktif</span>
                <Toggle active={status} onChange={() => setStatus((s) => !s)} />
              </div>
            </div>
          </div>

          <p className="profile-card__bio">
            Dengan pengalaman lebih dari 15 tahun di bidang hukum korporasi, saya membantu klien menangani kompleksitas regulasi bisnis dan merancang strategi hukum yang efektif dan berlaku secara global.
          </p>

          <div className="profile-score">
            <div>
              <div className="profile-score__value">94.2%</div>
              <div className="profile-score__label">Tingkat kepuasan</div>
            </div>
            <div>
              <div className="profile-score__value">520+</div>
              <div className="profile-score__label">Kasus selesai</div>
            </div>
            <div className="profile-score__rating">
              <Star size={15} fill="#f8b94f" color="#f8b94f" />
              <span>4.9</span>
              <small>320 ulasan</small>
            </div>
          </div>

          <div className="tag-row">
            {['Hukum Bisnis', 'Litigasi', 'Penengahan'].map((b) => (
              <span key={b} className="tag">{b}</span>
            ))}
          </div>
        </section>

        <div className="profile-side">
          <section className="panel fee-panel animate-in-3">
            <div className="panel__header">
              <h3>Struktur Biaya</h3>
              <button onClick={() => setEditing((e) => !e)} className="ghost-button small">
                {editing ? <><Save size={12} /> Simpan</> : <><Edit2 size={12} /> Edit</>}
              </button>
            </div>
            <div className="fee-list">
              {[
                { label: 'Flat Fee per Konsultasi', value: 'Rp 1.500.000' },
                { label: 'Success Fee (% dari nilai)', value: '10%' },
              ].map((f) => (
                <div key={f.label} className="fee-item">
                  <span>{f.label}</span>
                  <strong>{f.value}</strong>
                </div>
              ))}
            </div>
            <button className="primary-button">Simpan Perubahan</button>
          </section>

          <section className="panel schedule-panel animate-in-4">
            <div className="panel__header">
              <div>
                <h3>Jadwal Mingguan</h3>
                <p className="panel__caption">Atur ketersediaan waktu konsultasi Anda.</p>
              </div>
              <span className="panel__hint">Terapkan ke layanan hari ini</span>
            </div>
            <div className="schedule-table">
              <div className="schedule-table__head">
                <span>Hari</span>
                <span>Status</span>
                <span>Jam Mulai</span>
                <span>Jam Selesai</span>
              </div>
              {days.map((d, i) => (
                <div key={d.day} className={`schedule-row ${d.active ? 'is-active' : 'is-disabled'}`}>
                  <span className="schedule-row__day">{d.day}</span>
                  <Toggle active={d.active} onChange={() => toggleDay(i)} />
                  <span>09:00 AM</span>
                  <span>{d.day === 'Jumat' ? '03:30 PM' : '05:00 PM'}</span>
                </div>
              ))}
            </div>
            <div className="schedule-actions">
              <button className="primary-button small">Simpan Jadwal</button>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

export default function ProfilJadwal({ role }) {
  if (role === 'lawyer') {
    return <LawyerProfilJadwal />;
  }

  const completed = documents.filter((item) => item.uploaded).length;
  const progress = Math.round((completed / documents.length) * 100);

  return (
    <div className="page checklist-page">
      <section className="claim-tabs animate-in">
        {claimTypes.map((item, index) => (
          <button key={item} className={`claim-tab ${index === 1 ? 'is-active' : ''}`}>
            {item}
          </button>
        ))}
      </section>

      <button className="claim-select animate-in">
        <span>Tindakan: Persalinan / Melahirkan</span>
        <ChevronDown size={16} />
      </button>

      <section className="panel checklist-summary animate-in-2">
        <div className="checklist-summary__ring" style={{ '--progress': `${progress}%` }}>
          <span>{progress}%</span>
        </div>
        <div className="checklist-summary__copy">
          <h2>Berkas Siap</h2>
          <p>
            Lengkapi sisa dokumen agar tidak ditolak oleh Rumah Sakit. Tinggal sedikit lagi untuk memproses klaim Anda.
          </p>
          <div className="checklist-summary__badge">
            <CircleAlert size={14} />
            Prioritas Verifikasi 24 Jam
          </div>
        </div>
      </section>

      <section className="document-section animate-in-3">
        <div className="document-section__header">
          <h3>Daftar Dokumen</h3>
          <button className="upload-main-button">
            <Upload size={14} />
            Scan / Upload
          </button>
        </div>

        <div className="document-list">
          {documents.map((doc) => (
            <article key={doc.name} className={`document-card ${doc.focus ? 'document-card--focus' : ''}`}>
              <div className={`document-card__check ${doc.uploaded ? 'is-done' : ''}`}>
                {doc.uploaded ? <Check size={14} /> : null}
              </div>
              <div className="document-card__copy">
                <strong>{doc.name}</strong>
                <span className={`doc-badge ${doc.status === 'OPSIONAL' ? 'is-optional' : ''}`}>{doc.status}</span>
              </div>
              <button className="document-card__action">
                {doc.uploaded ? <><Eye size={13} /> Lihat Lampiran</> : <><Upload size={13} /> Scan / Upload</>}
              </button>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
