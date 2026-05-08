import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ChevronLeft, CreditCard, Smartphone } from 'lucide-react';
import './Booking.css';

const TICKET_PRICE = 150; // 150 TL per seat

const Booking = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const movie = location.state?.movie;

  const [selectedDate, setSelectedDate] = useState(0);
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [paymentMethod, setPaymentMethod] = useState('credit'); // 'credit' or 'wallet'
  const [saveCard, setSaveCard] = useState(false);

  if (!movie) {
    return (
      <div className="app-container" style={{ padding: '40px', textAlign: 'center' }}>
        <p>Film bulunamadı.</p>
        <button className="btn-primary" onClick={() => navigate(-1)}>Geri Dön</button>
      </div>
    );
  }

  // Generate fake dates (Next 7 days)
  const dates = Array.from({ length: 7 }).map((_, i) => {
    const d = new Date();
    d.setDate(d.getDate() + i);
    return {
      day: d.toLocaleDateString('tr-TR', { weekday: 'short' }),
      date: d.getDate(),
    };
  });

  // Generate a fake seat map (5 rows of 8 columns)
  const rows = ['A', 'B', 'C', 'D', 'E'];
  const columns = [1, 2, 3, 4, 5, 6, 7, 8];
  
  // Randomly make some seats occupied
  const isOccupied = (row, col) => {
    // Just a pseudo-random logic for demo
    return (row.charCodeAt(0) + col) % 5 === 0;
  };

  const handleSeatClick = (seatId) => {
    if (selectedSeats.includes(seatId)) {
      setSelectedSeats(selectedSeats.filter(s => s !== seatId));
    } else {
      setSelectedSeats([...selectedSeats, seatId]);
    }
  };

  const totalPrice = selectedSeats.length * TICKET_PRICE;

  const handlePayment = (e) => {
    e.preventDefault();
    if (selectedSeats.length === 0) {
      alert('Lütfen en az bir koltuk seçin.');
      return;
    }
    alert(`Ödeme Başarılı! Toplam Tutar: ${totalPrice} TL. İyi seyirler!`);
    navigate('/tickets');
  };

  return (
    <div className="booking-container">
      <header className="booking-header glass">
        <button className="icon-btn" onClick={() => navigate(-1)}>
          <ChevronLeft color="white" />
        </button>
        <h2 className="booking-movie-title">{movie.title}</h2>
        <div style={{ width: '24px' }}></div> {/* Placeholder for flex alignment */}
      </header>

      <main className="booking-content">
        {/* Date Selection */}
        <section className="booking-section">
          <h3 className="section-title">Tarih Seçimi</h3>
          <div className="dates-container no-scrollbar">
            {dates.map((d, index) => (
              <button 
                key={index}
                className={`date-box ${selectedDate === index ? 'active' : ''}`}
                onClick={() => setSelectedDate(index)}
              >
                <span className="date-month">{d.day}</span>
                <span className="date-day">{d.date}</span>
              </button>
            ))}
          </div>
        </section>

        {/* Screen Indicator */}
        <section className="booking-section" style={{ textAlign: 'center' }}>
          <div className="screen-indicator">SAHNE</div>
        </section>

        {/* Seat Map */}
        <section className="booking-section seats-container">
          {rows.map(row => (
            <div key={row} className="seat-row">
              {columns.map(col => {
                const seatId = `${row}${col}`;
                const occupied = isOccupied(row, col);
                const selected = selectedSeats.includes(seatId);
                
                let seatClass = 'seat';
                if (occupied) seatClass += ' occupied';
                else if (selected) seatClass += ' selected';

                return (
                  <button 
                    key={seatId} 
                    className={seatClass}
                    onClick={() => !occupied && handleSeatClick(seatId)}
                    disabled={occupied}
                  >
                    {/* Visual icon for seat could be added here, currently styled with CSS */}
                  </button>
                );
              })}
            </div>
          ))}
          <div className="seat-legend">
            <div className="legend-item"><div className="seat legend-seat"></div> Boş</div>
            <div className="legend-item"><div className="seat selected legend-seat"></div> Seçili</div>
            <div className="legend-item"><div className="seat occupied legend-seat"></div> Dolu</div>
          </div>
        </section>

        {/* Total Price */}
        <div className="price-container glass">
          <span>Toplam Tutar</span>
          <span className="price-amount">{totalPrice} TL</span>
        </div>

        {/* Payment Options */}
        <section className="booking-section">
          <h3 className="section-title">Ödeme Yöntemi</h3>
          <div className="payment-toggles">
            <button 
              className={`payment-toggle ${paymentMethod === 'credit' ? 'active' : ''}`}
              onClick={() => setPaymentMethod('credit')}
            >
              <CreditCard size={20} />
              Kredi Kartı
            </button>
            <button 
              className={`payment-toggle ${paymentMethod === 'wallet' ? 'active' : ''}`}
              onClick={() => setPaymentMethod('wallet')}
            >
              <Smartphone size={20} />
              Dijital Cüzdan
            </button>
          </div>

          {/* Payment Form */}
          {paymentMethod === 'credit' && (
            <form className="payment-form" onSubmit={handlePayment}>
              <div className="form-group">
                <label>Kart Sahibi</label>
                <input type="text" placeholder="Ad Soyad" required />
              </div>
              <div className="form-group">
                <label>Kart Numarası</label>
                <input type="text" placeholder="0000 0000 0000 0000" maxLength="19" required />
              </div>
              <div className="form-row">
                <div className="form-group half">
                  <label>Son Kullanma</label>
                  <input type="text" placeholder="AA/YY" maxLength="5" required />
                </div>
                <div className="form-group half">
                  <label>CVV</label>
                  <input type="password" placeholder="***" maxLength="3" required />
                </div>
              </div>
              <div className="form-checkbox">
                <input 
                  type="radio" 
                  id="saveCard" 
                  checked={saveCard} 
                  onClick={() => setSaveCard(!saveCard)} 
                  readOnly
                />
                <label htmlFor="saveCard">Kartı Gelecek Alışverişler için Kaydet</label>
              </div>

              <button type="submit" className="btn-primary checkout-btn">
                Güvenli Ödeme Yap
              </button>
            </form>
          )}

          {paymentMethod === 'wallet' && (
            <div className="wallet-container">
              <p>Hızlı ödeme için dijital cüzdanınıza yönlendirileceksiniz.</p>
              <button className="btn-primary checkout-btn" onClick={handlePayment}>
                Cüzdan ile Öde
              </button>
            </div>
          )}
        </section>
      </main>
    </div>
  );
};

export default Booking;
