import {
  ArrowLeft,
  Download,
  FileCheck2,
  FileText,
  LockKeyhole,
  Paperclip,
  Scale,
  ShieldCheck,
  UserRound,
} from 'lucide-react';

const timeline = [
  { date: '24/10/2023', activity: 'Konsultasi Awal & Analisis Berkas', status: 'Selesai' },
  { date: '28/10/2023', activity: 'Verifikasi Berkas Rekam Medis ke RS', status: 'Selesai' },
];

const attachments = ['Resume Medis.pdf', 'KTP Pasien.jpg', 'Surat Penolakan Klaim.pdf'];

export default function ReportDetail({ role = 'customer', onNavigate }) {
  const backTarget = role === 'lawyer' ? 'kasus' : 'history';

  return (
    <div className="report-page">
      <div className="checkout-topline report-topline">
        <button className="checkout-back" onClick={() => onNavigate(backTarget)}>
          <ArrowLeft size={18} />
          Kembali
        </button>
        <div className="secure-label">
          <LockKeyhole size={16} />
          Secure Document
        </div>
      </div>

      <section className="report-stage">
        <div className="report-heading animate-in">
          <div>
            <span className="eyebrow">Pratinjau Dokumen Resmi</span>
            <h1>Detail Laporan</h1>
          </div>
          <button className="ghost-button">
            <Download size={15} />
            Unduh PDF
          </button>
        </div>

        <article className="report-paper animate-in-2">
          <header className="report-paper__header">
            <div>
              <strong>MyBiro</strong>
              <span>Legal Technology Solutions</span>
            </div>
            <div>
              <span>Case ID: #MB-20231024</span>
              <span>Tanggal Cetak: 27 April 2026</span>
            </div>
          </header>

          <h2>Laporan Ringkasan Konsultasi Hukum Medis</h2>

          <section className="report-two-col">
            <div className="report-block">
              <div className="report-block__title">
                <UserRound size={15} />
                Detail Pasien
              </div>
              <dl>
                <dt>Nama Lengkap</dt>
                <dd>Budi Santoso</dd>
                <dt>NIK</dt>
                <dd>3275************</dd>
                <dt>No. BPJS</dt>
                <dd>000123456789</dd>
              </dl>
            </div>

            <div className="report-block">
              <div className="report-block__title">
                <Scale size={15} />
                Detail Pendamping
              </div>
              <dl>
                <dt>Nama Advokat</dt>
                <dd>Adv. Amelia Syahrini, SH.</dd>
                <dt>Firma Hukum</dt>
                <dd>Syahrini & Partners</dd>
                <dt>Spesialisasi</dt>
                <dd>Hukum Kesehatan & Malpraktik</dd>
              </dl>
            </div>
          </section>

          <section className="report-block report-block--wide">
            <div className="report-block__title">
              <FileText size={15} />
              Ringkasan Hukum
            </div>
            <p className="report-callout">
              Analisis terhadap penolakan klaim BPJS untuk rawat inap di RS Hasan Sadikin berdasarkan regulasi JKN terbaru.
              Terdapat indikasi ketidaksesuaian interpretasi pasal terkait urgensi tindakan medis antara pihak asuransi dan
              diagnosa dokter penanggung jawab pelayanan.
            </p>
          </section>

          <section className="report-block report-block--wide">
            <div className="report-block__title">
              <FileCheck2 size={15} />
              Kronologi Aktivitas
            </div>
            <div className="report-table">
              <div className="report-table__head">
                <span>Tanggal</span>
                <span>Aktivitas</span>
                <span>Status</span>
              </div>
              {timeline.map((item) => (
                <div key={item.date} className="report-table__row">
                  <strong>{item.date}</strong>
                  <span>{item.activity}</span>
                  <em>{item.status}</em>
                </div>
              ))}
            </div>
          </section>

          <section className="report-block report-block--wide">
            <div className="report-block__title">
              <Paperclip size={15} />
              Lampiran Terverifikasi
            </div>
            <div className="report-attachments">
              {attachments.map((item) => (
                <div key={item} className="report-attachment">
                  <FileText size={15} />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </section>

          <footer className="report-paper__footer">
            <p>
              Dokumen ini bersifat rahasia dan hanya diperuntukkan bagi pihak yang berkepentingan secara hukum.
              Penggunaan tanpa izin akan ditindak sesuai ketentuan yang berlaku.
            </p>
            <div className="report-qr">
              <ShieldCheck size={24} />
              <span>Verified by MyBiro</span>
            </div>
          </footer>
        </article>
      </section>
    </div>
  );
}
