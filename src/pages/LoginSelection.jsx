import {
  ArrowRight,
  Bot,
  BriefcaseBusiness,
  CalendarCheck,
  CheckCircle2,
  ClipboardList,
  LockKeyhole,
  Scale,
  ShieldCheck,
  Store,
} from 'lucide-react';

const sections = [
  {
    role: 'lawyer',
    label: 'Login by Lawyer',
    title: 'Workspace advokat untuk mengelola klien, kasus, dan jadwal.',
    body: 'Masuk sebagai lawyer untuk membuka ruang konsultasi, arsip perkara, laporan kasus, dan profil layanan profesional.',
    cta: 'Masuk sebagai Lawyer',
    icon: BriefcaseBusiness,
    accent: 'lawyer',
    features: [
      { icon: CalendarCheck, text: 'Jadwal konsultasi dan status online' },
      { icon: ClipboardList, text: 'Riwayat kasus dan laporan resmi' },
      { icon: ShieldCheck, text: 'Validasi dokumen klien terenkripsi' },
    ],
  },
  {
    role: 'customer',
    label: 'Login by Customer',
    title: 'Portal customer untuk konsultasi, checklist, dan pembayaran aman.',
    body: 'Masuk sebagai customer untuk memakai AI Navigator, memilih konsultan, booking jadwal, checkout, dan melihat progres kasus.',
    cta: 'Masuk sebagai Customer',
    icon: Bot,
    accent: 'customer',
    features: [
      { icon: Bot, text: 'AI Navigator berbasis regulasi resmi' },
      { icon: Store, text: 'Marketplace advokat dan booking sesi' },
      { icon: LockKeyhole, text: 'Pembayaran dan dokumen aman' },
    ],
  },
];

export default function LoginSelection({ onLogin }) {
  return (
    <main className="login-page">
      <section className="login-hero">
        <div className="login-brand">
          <div className="brand-mark login-brand__mark">
            <Scale size={18} />
          </div>
          <div>
            <strong>MyBiro</strong>
            <span>THE DIGITAL ARCHITECT</span>
          </div>
        </div>

        <div className="login-copy">
          <span className="eyebrow">Dual Access Legal Platform</span>
          <h1>Pilih section aplikasi yang ingin digunakan.</h1>
          <p>
            MyBiro dipisahkan menjadi dua pengalaman: lawyer untuk pengelolaan layanan hukum,
            dan customer untuk konsultasi, persiapan dokumen, serta pembayaran.
          </p>
        </div>

        <div className="login-trust">
          {['End-to-end encrypted', 'Secure checkout', 'Verified case report'].map((item) => (
            <span key={item}>
              <CheckCircle2 size={14} />
              {item}
            </span>
          ))}
        </div>
      </section>

      <section className="login-section-grid">
        {sections.map((section) => {
          const Icon = section.icon;

          return (
            <article key={section.role} className={`login-card login-card--${section.accent}`}>
              <div className="login-card__top">
                <div className="login-card__icon">
                  <Icon size={24} />
                </div>
                <span>{section.label}</span>
              </div>

              <h2>{section.title}</h2>
              <p>{section.body}</p>

              <div className="login-feature-list">
                {section.features.map((feature) => {
                  const FeatureIcon = feature.icon;

                  return (
                    <div key={feature.text} className="login-feature">
                      <FeatureIcon size={15} />
                      <span>{feature.text}</span>
                    </div>
                  );
                })}
              </div>

              <button className="login-card__button" onClick={() => onLogin(section.role)}>
                {section.cta}
                <ArrowRight size={16} />
              </button>
            </article>
          );
        })}
      </section>
    </main>
  );
}
