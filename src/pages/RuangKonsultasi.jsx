import {
  ArrowRight,
  Bot,
  CheckCircle2,
  CheckCheck,
  Clock3,
  FileText,
  LockKeyhole,
  MoreVertical,
  Paperclip,
  Phone,
  Search,
  Send,
  ShieldCheck,
  Video,
  XCircle,
} from 'lucide-react';
import { useState } from 'react';

const contacts = [
  { id: 1, name: 'Siti Rahmawati', preview: 'Selamat pagi Bu, saya mau...', time: '09:30', unread: 2, initials: 'SR', color: '#1A56E8' },
  { id: 2, name: 'Budi Santoso', preview: 'Terima kasih atas bantuannya', time: '08:15', unread: 0, initials: 'BS', color: '#10B981' },
  { id: 3, name: 'Linda Wijaya', preview: 'Dokumen sudah saya kirim ya', time: 'Kemarin', unread: 0, initials: 'LW', color: '#8B5CF6' },
  { id: 4, name: 'Ahmad Fauzi', preview: 'Kapan jadwal konsultasinya?', time: 'Sen', unread: 1, initials: 'AF', color: '#F59E0B' },
];

const messages = [
  { from: 'them', text: 'Selamat pagi Bu, saya mau menanyakan perkembangan kasus saya yang terkait dengan kontrak kerja.', time: '09:00' },
  { from: 'me', text: 'Selamat pagi Pak Budi. Kasusnya sedang dalam proses peninjauan. Kami sudah menerima dokumen kontraknya.', time: '09:15' },
  { from: 'them', text: 'Baik Bu, kira-kira prosesnya berapa lama lagi ya? Saya agak khawatir dengan tenggat waktu yang ada.', time: '09:20' },
  { from: 'me', text: 'Tidak perlu khawatir. Estimasi sekitar 2 minggu lagi. Saya akan kirim update perkembangan secara berkala.', time: '09:25' },
  { from: 'them', text: 'Terima kasih Bu Sarah, saya merasa lebih tenang sekarang. Ada dokumen lain yang perlu saya siapkan?', time: '09:28' },
];

const infoItems = [
  { label: 'Tipe Kasus', value: 'Malpraktik / BPJS' },
  { label: 'Instansi Terkait', value: 'RS Medika Utama' },
  { label: 'Asuransi', value: 'BPJS Kesehatan' },
];

const timelineSteps = [
  { step: 'Konsultasi Dibuka', caption: 'Today, 14:00', done: true },
  { step: 'Verifikasi Dokumen', caption: 'Ongoing', done: true },
  { step: 'Draft Somasi', caption: 'Pending', done: false },
];

const quickActions = ['Kirim Somasi', 'Jelaskan Pasal 44', 'Minta Scan KTP', 'Insert Template'];

const checklistReasons = [
  'Kelengkapan Administrasi: Dokumen rujukan atau surat peserta (SEP) yang belum divalidasi oleh sistem.',
  'Indikasi Medis: Diagnosis awal belum memenuhi kriteria "Gawat Darurat" atau "Hubungan Medis Akut" sesuai standar SOP.',
  'Batas Maksimum (Limits): Penggunaan fasilitas kamar yang melebihi hak kelas kepesertaan tanpa persetujuan selisih biaya.',
];

const historyItems = [
  { title: 'Konsultasi Sengketa Tanah', time: 'Sesi chat terakhir: 24 Okt 2023', state: 'AKTIF' },
  { title: 'Drafting Kontrak Kerjasama', time: 'Sesi chat terakhir: 12 Okt 2023', state: 'SELESAI' },
  { title: 'Diskusi Hak Cipta Brand', time: 'Sesi chat terakhir: 05 Sep 2023', state: 'ARSIP' },
];

function LawyerRuangKonsultasi() {
  const [activeContact, setActiveContact] = useState(1);
  const [input, setInput] = useState('');
  const [msgs, setMsgs] = useState(messages);

  const sendMsg = () => {
    if (!input.trim()) return;
    setMsgs((m) => [...m, { from: 'me', text: input, time: 'Baru saja' }]);
    setInput('');
  };

  return (
    <div className="consultation-layout">
      <aside className="chat-sidebar">
        <div className="chat-sidebar__head">
          <div className="chat-profile-card">
            <div className="chat-profile-card__avatar">A</div>
            <div>
              <strong>Adv. Sarah Wijaya S.H.,LL.M</strong>
              <span>Senior Counsel</span>
            </div>
          </div>
          <div className="chat-search">
            <Search size={13} color="var(--text-3)" />
            <input placeholder="Cari klien atau nomor kasus..." />
          </div>
          <div className="chat-status-grid">
            <div><span>Active</span><strong>12</strong></div>
            <div className="is-urgent"><span>Urgent</span><strong>3</strong></div>
            <div><span>Waiting</span><strong>5</strong></div>
          </div>
        </div>

        <div className="chat-contact-list">
          {contacts.map((c) => (
            <div
              key={c.id}
              onClick={() => setActiveContact(c.id)}
              className={`chat-contact ${activeContact === c.id ? 'is-active' : ''}`}
            >
              <div className="chat-contact__avatar" style={{ color: c.color, background: `${c.color}20` }}>{c.initials}</div>
              <div className="chat-contact__content">
                <div className="chat-contact__row">
                  <span>{c.name}</span>
                  <small>{c.time}</small>
                </div>
                <p>{c.preview}</p>
                {c.id === 1 ? (
                  <div className="chat-contact__tags">
                    <span>BPJS</span>
                    <span>Rawat Inap</span>
                  </div>
                ) : null}
              </div>
              {c.unread > 0 ? <div className="chat-contact__badge">{c.unread}</div> : null}
            </div>
          ))}
        </div>
      </aside>

      <section className="chat-room">
        <div className="chat-room__header">
          <div className="chat-room__identity">
            <div className="chat-room__avatar">SR</div>
            <div>
              <strong>Siti Rahmawati</strong>
              <span>Status: Sedang Berlangsung</span>
            </div>
          </div>
          <span className="payment-chip">Lunas via Midtrans</span>
          <span className="timer-chip"><Clock3 size={14} /> 25:00</span>
          <div className="chat-room__actions">
            {[Phone, Video, MoreVertical].map((Icon, i) => (
              <button key={i} className="icon-button">
                <Icon size={15} color="var(--text-2)" />
              </button>
            ))}
          </div>
        </div>

        <div className="chat-room__messages">
          <div className="encryption-pill">
            <LockKeyhole size={13} />
            Percakapan terenkripsi end-to-end
          </div>
          {msgs.map((m, i) => (
            <div key={i} className={`message-row ${m.from === 'me' ? 'is-me' : ''}`}>
              <div className={`message-bubble ${m.from === 'me' ? 'is-me' : ''}`}>
                {m.text}
                <div className="message-bubble__meta">
                  {m.time}
                  {m.from === 'me' && <CheckCheck size={12} />}
                </div>
              </div>
            </div>
          ))}
          <div className="message-row">
            <div className="attachment-bubble">
              <div className="attachment-preview" />
              <span>Ini suratnya Pak.</span>
              <small>14:07</small>
            </div>
          </div>
        </div>

        <div className="chat-room__quick-actions">
          {quickActions.map((item) => (
            <button key={item}>{item}</button>
          ))}
        </div>

        <div className="chat-room__composer">
          <button className="plain-icon-button">
            <Paperclip size={18} color="var(--text-3)" />
          </button>
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && sendMsg()}
            placeholder="Tulis pesan Anda..."
            className="chat-room__input"
          />
          <button onClick={sendMsg} className="send-button">
            <Send size={16} color="#fff" />
          </button>
        </div>
      </section>

      <aside className="case-panel">
        <div className="case-panel__section">
          <div className="case-panel__title">Informasi Kasus</div>
          {infoItems.map((item) => (
            <div key={item.label} className="case-info-card">
              <div>{item.label}</div>
              <strong>{item.value}</strong>
            </div>
          ))}
          <div className="case-info-card case-info-card--issue">
            <div>Isu Utama</div>
            <strong>Penolakan klaim biaya perawatan intensif karena indikasi medis dianggap tidak terpenuhi oleh pihak RS.</strong>
          </div>
        </div>

        <div className="case-panel__section">
          <div className="case-panel__title">Timeline Progres</div>
          {timelineSteps.map((s) => (
            <div key={s.step} className="timeline-row">
              <div className={`timeline-dot ${s.done ? 'is-done' : ''}`}>{s.done ? '✓' : ''}</div>
              <div>
                <strong>{s.step}</strong>
                <span>{s.caption}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="case-panel__section">
          <div className="case-panel__title">Dokumen Terstruktur <span>3 Files</span></div>
          {['Surat_Eligibilitas_Peserta.pdf', 'Resume_Medis.pdf', 'KTP_Pasien.jpg'].map((doc) => (
            <div key={doc} className="document-row">
              <FileText size={14} color="var(--primary)" />
              <span>{doc}</span>
            </div>
          ))}
        </div>

        <div className="case-panel__section">
          <div className="case-panel__title">Validasi Dokumen Terpilih</div>
          <textarea className="revision-note" placeholder="Catatan revisi..." />
          <div className="validation-actions">
            <button className="validate-button"><CheckCircle2 size={13} /> Valid</button>
            <button className="revise-button"><XCircle size={13} /> Perlu Revisi</button>
          </div>
          <div className="appeal-card">
            <strong>Langkah selanjutnya: Ajukan Banding</strong>
            <p>Berdasarkan dokumen SEP, indikasi medis pasien masuk dalam cakupan Permenkes No. 28 Tahun 2014.</p>
            <button>Ajukan Banding Sekarang</button>
          </div>
        </div>
      </aside>
    </div>
  );
}

export default function RuangKonsultasi({ historyMode = false, role, onNavigate }) {
  if (role === 'lawyer') {
    return <LawyerRuangKonsultasi />;
  }

  if (historyMode) {
    return (
      <div className="page history-page">
        <section className="history-hero animate-in">
          <div>
            <span className="eyebrow">Archive Management</span>
            <h1>Riwayat Kasus</h1>
            <p>Kelola dan tinjau semua aktivitas hukum Anda dalam satu tampilan terstruktur dan aman.</p>
          </div>
          <div className="history-hero__stats">
            <div><span>Total Aktif</span><strong>12</strong></div>
            <div><span>Penyelesaian</span><strong>84%</strong></div>
            <div><span>Minggu Ini</span><strong>+3</strong></div>
          </div>
        </section>

        <section className="history-filter-row animate-in-2">
          {['Semua Kasus', 'Baru Saja', 'Tersimpan'].map((item, index) => (
            <button key={item} className={`filter-pill ${index === 0 ? 'is-active' : ''}`}>{item}</button>
          ))}
          <button className="text-link" onClick={() => onNavigate('report')}>
            Lihat Semua <ArrowRight size={13} />
          </button>
        </section>

        <section className="history-card-grid animate-in-3">
          {historyItems.map((item, index) => (
            <article key={item.title} className="history-case-card">
              <div className="history-case-card__top">
                <div className="history-row__icon">
                  <FileText size={15} />
                </div>
                <span className={`history-row__status history-row__status--${item.state.toLowerCase()}`}>
                  {item.state}
                </span>
              </div>
              <h3>{item.title}</h3>
              <p>{item.time}</p>
              <div className="history-case-card__footer">
                <span>{index === 0 ? '+2 pihak' : index === 1 ? '4 Dokumen' : 'Disimpan pada 10 Sep 2023'}</span>
                <button onClick={() => onNavigate('report')}>
                  {index === 1 ? 'Lihat Arsip' : 'Buka Detail'}
                  <ArrowRight size={12} />
                </button>
              </div>
            </article>
          ))}
        </section>

        <button className="floating-chat-button">
          <Bot size={19} />
        </button>
      </div>
    );
  }

  return (
    <div className="navigator-page">
      <section className="navigator-thread animate-in">
        <div className="navigator-thread__question">
          Kenapa klaim rawat inap saya ditolak rumah sakit?
        </div>
        <div className="navigator-thread__time">TERKIRIM 10:42 AM</div>

        <div className="navigator-response">
          <div className="navigator-response__icon">
            <Bot size={18} />
          </div>
          <div className="navigator-response__card">
            <p>
              Halo! Saya telah menganalisis riwayat klaim Anda. Berikut adalah tiga alasan umum mengapa klaim rawat inap seringkali ditolak di fasilitas kesehatan rekanan:
            </p>
            <ol>
              {checklistReasons.map((reason) => (
                <li key={reason}>{reason}</li>
              ))}
            </ol>
            <div className="navigator-reference">
              <ShieldCheck size={14} />
              <span>Sumber: Regulasi OJK & SOP BPJS No.12</span>
            </div>
          </div>
        </div>
      </section>

      <section className="navigator-actions animate-in-2">
        {['Syarat Klaim Melahirkan', 'Cek Status Klaim', 'Dokumen Rujukan', 'Riwayat Kasus'].map((item) => (
          <button key={item} className="navigator-chip">{item}</button>
        ))}
      </section>

      <section className="navigator-composer animate-in-3">
        <button className="plain-icon-button">
          <Paperclip size={18} color="var(--text-3)" />
        </button>
        <input placeholder="Tanyakan sesuatu pada LexiHealth..." className="navigator-composer__input" />
        <button className="navigator-composer__send">
          Kirim <Send size={14} />
        </button>
      </section>

      <div className="navigator-status-badge">
        <span />
        Active regulations loaded: 4,892
      </div>
    </div>
  );
}
