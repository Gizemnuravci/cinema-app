import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, CreditCard, Plus, Trash2 } from 'lucide-react';
import '../App.css';

const SavedCards = () => {
  const navigate = useNavigate();
  const [cards, setCards] = useState(() => {
    const savedCards = localStorage.getItem('cinema_saved_cards');
    if (savedCards) {
      return JSON.parse(savedCards);
    }
    return [{ id: 1, type: 'VISA', last4: '4242', name: 'KART SAHİBİ', exp: '12/25' }];
  });

  // Save to localStorage whenever cards change
  React.useEffect(() => {
    localStorage.setItem('cinema_saved_cards', JSON.stringify(cards));
  }, [cards]);

  const addCard = () => {
    const newCard = {
      id: Date.now(),
      type: Math.random() > 0.5 ? 'VISA' : 'MASTERCARD',
      last4: Math.floor(1000 + Math.random() * 9000).toString(),
      name: 'KART SAHİBİ',
      exp: `0${Math.floor(1 + Math.random() * 9)}/${Math.floor(25 + Math.random() * 5)}`
    };
    setCards([...cards, newCard]);
  };

  const deleteCard = (id) => {
    setCards(cards.filter(c => c.id !== id));
  };

  return (
    <div className="app-container">
      <div style={{ padding: '20px', display: 'flex', alignItems: 'center', gap: '16px', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
        <button onClick={() => navigate(-1)} style={{ color: 'var(--text-primary)' }}><ChevronLeft /></button>
        <h1 style={{ fontSize: '20px', fontWeight: 'bold', margin: 0, color: 'var(--text-primary)' }}>Kayıtlı Kartlarım</h1>
      </div>

      <main className="main-content" style={{ padding: '20px', paddingBottom: '100px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          
          {cards.length === 0 ? (
            <p style={{ textAlign: 'center', color: 'var(--text-muted)' }}>Kayıtlı kartınız bulunmamaktadır.</p>
          ) : (
            cards.map(card => (
              <div key={card.id} style={{ background: 'linear-gradient(135deg, #1e1e1e 0%, #2a2a2a 100%)', padding: '24px', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.1)', position: 'relative', overflow: 'hidden', color: 'white' }}>
                <div style={{ position: 'absolute', top: '-50px', right: '-50px', width: '150px', height: '150px', background: 'var(--primary-glow)', borderRadius: '50%', filter: 'blur(40px)', opacity: 0.5 }}></div>
                
                <button onClick={() => deleteCard(card.id)} style={{ position: 'absolute', top: '16px', right: '16px', color: 'rgba(255,255,255,0.5)', zIndex: 10 }}>
                  <Trash2 size={20} />
                </button>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
                  <CreditCard size={28} color="var(--primary-color)" />
                  <span style={{ fontSize: '16px', fontWeight: 'bold', fontStyle: 'italic', marginRight: '40px' }}>{card.type}</span>
                </div>
                <div style={{ fontSize: '20px', letterSpacing: '2px', marginBottom: '20px' }}>
                  **** **** **** {card.last4}
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', color: '#ccc' }}>
                  <span>{card.name}</span>
                  <span>{card.exp}</span>
                </div>
              </div>
            ))
          )}

          <button onClick={addCard} className="btn-secondary" style={{ width: '100%', padding: '16px', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px', marginTop: '10px' }}>
            <Plus size={20} /> Yeni Kart Ekle
          </button>
        </div>
      </main>
    </div>
  );
};

export default SavedCards;
