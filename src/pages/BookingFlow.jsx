import {
  ArrowLeft,
  ArrowRight,
  Building2,
  CheckCircle2,
  LockKeyhole,
  ShieldCheck,
  Star,
  WalletCards,
} from 'lucide-react';
import { useState } from 'react';

const dates = [
  { day: 'Sen', date: '21', active: true },
  { day: 'Sel', date: '22' },
  { day: 'Rab', date: '23' },
  { day: 'Kam', date: '24' },
  { day: 'Jum', date: '25' },
  { day: 'Sab', date: '26', disabled: true },
  { day: 'Min', date: '27', disabled: true },
];

const times = [
  { value: '09:00' },
  { value: '10:00', active: true },
  { value: '11:00', disabled: true },
  { value: '14:00' },
  { value: '15:00' },
  { value: '16:00' },
];

const ewallets = ['GoPay', 'OVO', 'Dana'];
const banks = ['Bank BCA', 'Bank Mandiri'];

function CheckoutHeader({ title, onBack }) {
  return (
    <div className="checkout-topline">
      <button className="checkout-back" onClick={onBack}>
        <ArrowLeft size={18} />
        {title}
      </button>
      <div className="secure-label">
        <LockKeyhole size={16} />
        Secure Checkout
      </div>
    </div>
  );
}

function ConsultantSummary({ compact = false }) {
  return (
    <article className={`booking-lawyer ${compact ? 'booking-lawyer--compact' : ''}`}>
      <div className="booking-lawyer__avatar">SW</div>
      <div className="booking-lawyer__copy">
        <strong>Adv. Sarah Wijaya, S.H., LL.M.</strong>
        <span>Mitra Hukum Korporat</span>
        {!compact ? (
          <div className="booking-lawyer__meta">
            <span><Star size={13} fill="#f6b73c" color="#f6b73c" /> 4.9 (120+ Konsultasi)</span>
            <span><CheckCircle2 size={13} /> 98% Success Rate</span>
          </div>
        ) : null}
      </div>
      {compact ? (
        <div className="booking-lawyer__price">
          <span>Total Biaya</span>
          <strong>Rp 250.000</strong>
        </div>
      ) : (
        <span className="pro-badge">PRO</span>
      )}
    </article>
  );
}

function BookingStep({ onNavigate }) {
  return (
    <div className="checkout-page">
      <CheckoutHeader title="Kembali" onBack={() => onNavigate('marketplace')} />

      <section className="booking-layout">
        <div className="booking-main">
          <div className="page-title checkout-title animate-in">
            <h1>Pilih Jadwal Konsultasi</h1>
            <p>Selesaikan pemilihan waktu untuk mengunci sesi Anda.</p>
          </div>

          <ConsultantSummary />

          <section className="booking-section animate-in-2">
            <div className="booking-section__header">
              <h2>1. Pilih Tanggal</h2>
              <span>Oktober 2024</span>
            </div>
            <div className="date-grid">
              {dates.map((item) => (
                <button
                  key={item.date}
                  className={`date-tile ${item.active ? 'is-active' : ''} ${item.disabled ? 'is-disabled' : ''}`}
                >
                  <span>{item.day}</span>
                  <strong>{item.date}</strong>
                </button>
              ))}
            </div>
          </section>

          <section className="booking-section animate-in-3">
            <div className="booking-section__header">
              <h2>2. Waktu Tersedia</h2>
            </div>
            <div className="time-grid">
              {times.map((item) => (
                <button
                  key={item.value}
                  className={`time-tile ${item.active ? 'is-active' : ''} ${item.disabled ? 'is-disabled' : ''}`}
                >
                  {item.value}
                </button>
              ))}
            </div>
          </section>
        </div>

        <aside className="order-summary animate-in-2">
          <div className="summary-eyebrow">Ringkasan Pesanan</div>
          <div className="summary-rowline">
            <span>Sesi Konsultasi</span>
            <strong>60 Menit</strong>
          </div>
          <div className="summary-rowline">
            <span>Jadwal</span>
            <strong>Senin, 21 Okt<br /><small>10:00 - 11:00 WIB</small></strong>
          </div>
          <div className="summary-rowline">
            <span>Metode</span>
            <strong>Video Call</strong>
          </div>
          <div className="summary-total">
            <span>Biaya Konsultasi</span>
            <strong>Rp 250.000</strong>
          </div>
          <div className="summary-security">
            <ShieldCheck size={18} />
            <p>Seluruh pembayaran diamankan oleh MyBiro Security Standards. Dana diteruskan setelah sesi selesai.</p>
          </div>
        </aside>
      </section>

      <button className="checkout-floating-button" onClick={() => onNavigate('payment')}>
        Lanjutkan ke Pembayaran
        <ArrowRight size={18} />
      </button>
    </div>
  );
}

function PaymentOption({ name, selected, onClick }) {
  return (
    <button className={`payment-option ${selected ? 'is-selected' : ''}`} onClick={onClick}>
      <div className="payment-option__logo">{name.slice(0, 2).toUpperCase()}</div>
      <span>{name}</span>
      <div className="payment-radio">{selected ? <CheckCircle2 size={18} /> : null}</div>
    </button>
  );
}

function PaymentStep({ onNavigate }) {
  const [selected, setSelected] = useState('GoPay');

  return (
    <div className="checkout-page payment-page">
      <CheckoutHeader title="Selesaikan Pembayaran" onBack={() => onNavigate('booking')} />

      <section className="payment-shell animate-in">
        <div className="payment-order">
          <div className="summary-eyebrow">Ringkasan Pesanan</div>
          <h1>Konsultasi Sengketa Medis Terenkripsi</h1>
          <p>Sesi Konsultasi Video & Chat (60 Menit)</p>
          <ConsultantSummary compact />
        </div>

        <section className="payment-methods">
          <div className="payment-group-title">
            <WalletCards size={18} />
            <h2>E-Wallet</h2>
          </div>
          {ewallets.map((item) => (
            <PaymentOption
              key={item}
              name={item}
              selected={selected === item}
              onClick={() => setSelected(item)}
            />
          ))}

          <div className="payment-group-title">
            <Building2 size={18} />
            <h2>Virtual Account Bank</h2>
          </div>
          {banks.map((item) => (
            <PaymentOption
              key={item}
              name={item}
              selected={selected === item}
              onClick={() => setSelected(item)}
            />
          ))}
        </section>

        <div className="payment-security">
          <LockKeyhole size={13} />
          Pembayaran aman terenkripsi oleh Midtrans
        </div>
      </section>

      <button className="checkout-floating-button checkout-floating-button--pay" onClick={() => onNavigate('history')}>
        Bayar Sekarang
        <span>Rp 250.000</span>
      </button>

      <footer className="checkout-footer">
        <strong>MyBiro</strong>
        <span>2024 LexArchitect Legal Systems. Secure encrypted checkout.</span>
      </footer>
    </div>
  );
}

export default function BookingFlow({ step, onNavigate }) {
  if (step === 'payment') {
    return <PaymentStep onNavigate={onNavigate} />;
  }

  return <BookingStep onNavigate={onNavigate} />;
}
