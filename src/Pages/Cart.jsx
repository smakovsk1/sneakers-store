import { Link } from 'react-router-dom';
import { Container } from 'react-bootstrap';
import { useCart } from '../context/CartContext';

export default function Cart() {
  const { items, removeFromCart, updateQty, clearCart, totalPrice } = useCart();

  if (items.length === 0) {
    return (
      <Container className="my-5" style={{ maxWidth: 700, textAlign: 'center' }}>
        <div style={{ fontSize: 64, marginBottom: 16 }}>🛒</div>
        <h2 style={{ fontWeight: 800, color: '#111', marginBottom: 8 }}>Кошик порожній</h2>
        <p style={{ color: '#888', marginBottom: 28 }}>Додайте щось із каталогу!</p>
        <Link to="/" style={{
          background: '#111', color: '#e8ff00',
          borderRadius: 12, padding: '12px 32px',
          fontWeight: 700, fontSize: 14, textDecoration: 'none',
          letterSpacing: '0.04em',
        }}>
          До каталогу
        </Link>
      </Container>
    );
  }

  return (
    <Container className="my-5" style={{ maxWidth: 760 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 28 }}>
        <h2 style={{ fontWeight: 800, color: '#111', margin: 0, letterSpacing: '-0.02em' }}>
          🛒 Кошик
        </h2>
        <button onClick={clearCart} style={{
          background: 'none', border: '1px solid #ddd',
          borderRadius: 8, padding: '6px 14px',
          fontSize: 13, color: '#888', cursor: 'pointer',
        }}>
          Очистити
        </button>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 28 }}>
        {items.map(item => (
          <div key={item.id} style={{
            display: 'flex', alignItems: 'center', gap: 20,
            background: '#fafafa', border: '1px solid #ebebeb',
            borderRadius: 14, padding: '16px 20px',
          }}>
            <img src={item.image} alt={item.title}
              style={{ width: 72, height: 72, objectFit: 'contain', flexShrink: 0 }} />

            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontWeight: 700, fontSize: 14, color: '#111', marginBottom: 4,
                whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                {item.title}
              </div>
              <div style={{ color: '#00ad1d', fontWeight: 800, fontSize: 18 }}>
                ${(item.price * item.qty).toFixed(2)}
              </div>
            </div>

            {/* Qty controls */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0 }}>
              <button onClick={() => updateQty(item.id, item.qty - 1)}
                style={qtyBtn}> − </button>
              <span style={{ fontWeight: 700, minWidth: 20, textAlign: 'center' }}>{item.qty}</span>
              <button onClick={() => updateQty(item.id, item.qty + 1)}
                style={qtyBtn}> + </button>
            </div>

            <button onClick={() => removeFromCart(item.id)}
              style={{ background: 'none', border: 'none', fontSize: 18, cursor: 'pointer', color: '#ccc', flexShrink: 0 }}>
              ×
            </button>
          </div>
        ))}
      </div>

      {/* Total */}
      <div style={{
        background: '#111', borderRadius: 16, padding: '24px 28px',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        flexWrap: 'wrap', gap: 16,
      }}>
        <div>
          <div style={{ color: '#888', fontSize: 13, marginBottom: 4 }}>Разом до сплати</div>
          <div style={{ color: '#e8ff00', fontSize: 32, fontWeight: 800, letterSpacing: '-0.03em' }}>
            ${totalPrice.toFixed(2)}
          </div>
        </div>
        <Link to="/order" style={{
          background: '#e8ff00', color: '#111',
          borderRadius: 12, padding: '14px 32px',
          fontWeight: 800, fontSize: 14, textDecoration: 'none',
          letterSpacing: '0.04em',
        }}>
          Оформити замовлення →
        </Link>
      </div>
    </Container>
  );
}

const qtyBtn = {
  width: 28, height: 28, borderRadius: 6,
  border: '1px solid #ddd', background: '#fff',
  fontWeight: 700, cursor: 'pointer', fontSize: 16,
  display: 'flex', alignItems: 'center', justifyContent: 'center',
};
