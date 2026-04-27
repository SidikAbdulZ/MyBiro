import { Bot, FileText, Paperclip, Send, ShieldCheck } from 'lucide-react';
import { useState } from 'react';
import { CheckCheck, MoreVertical, Phone, Search, Video } from 'lucide-react';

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
  { label: 'Nomor Kasus', value: 'KS-002' },
  { label: 'Status', value: 'Aktif' },
  { label: 'Tanggal Mulai', value: '28 Sep 2023' },
  { label: 'Tipe Kasus', value: 'Hukum Ketenagakerjaan' },
];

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
              <span>Aktif 12m lalu</span>
            </div>
          </div>
          <div className="chat-room__actions">
            {[Phone, Video, MoreVertical].map((Icon, i) => (
              <button key={i} className="icon-button">
                <Icon size={15} color="var(--text-2)" />
              </button>
            ))}
          </div>
        </div>

        <div className="chat-room__messages">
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
        </div>

        <div className="case-panel__section">
          <div className="case-panel__title">Dokumen Terkait</div>
          {['Kontrak Kerja.pdf', 'Surat Kuasa.pdf', 'Bukti Transfer.jpg'].map((doc) => (
            <div key={doc} className="document-row">
              <FileText size={14} color="var(--primary)" />
              <span>{doc}</span>
            </div>
          ))}
        </div>

        <div className="case-panel__section">
          <div className="case-panel__title">Timeline Progres</div>
          {[
            { step: 'Konsultasi Awal', done: true },
            { step: 'Penyerahan Dokumen', done: true },
            { step: 'Proses Mediasi', done: false },
            { step: 'Keputusan Final', done: false },
          ].map((s) => (
            <div key={s.step} className="timeline-row">
              <div className={`timeline-dot ${s.done ? 'is-done' : ''}`}>{s.done ? '✓' : ''}</div>
              <span>{s.step}</span>
            </div>
          ))}
        </div>
      </aside>
    </div>
  );
}

export default function RuangKonsultasi({ historyMode = false, role }) {
  if (role === 'lawyer') {
    return <LawyerRuangKonsultasi />;
  }

  if (historyMode) {
    return (
      <div className="page history-page">
        <section className="panel history-page__panel animate-in">
          <div className="panel__header">
            <h3>Riwayat Kasus</h3>
            <button className="text-link">Lihat Semua</button>
          </div>
          <div className="history-list">
            {historyItems.map((item) => (
              <article key={item.title} className="history-row history-row--static">
                <div className="history-row__icon">
                  <FileText size={15} />
                </div>
                <div className="history-row__copy">
                  <strong>{item.title}</strong>
                  <span>{item.time}</span>
                </div>
                <div className={`history-row__status history-row__status--${item.state.toLowerCase()}`}>
                  {item.state}
                </div>
              </article>
            ))}
          </div>
        </section>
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
    </div>
  );
}
