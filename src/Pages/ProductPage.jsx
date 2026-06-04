import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Container, Row, Col } from 'react-bootstrap';
import products from '../data/products';
import { useCart } from '../context/CartContext';

function StarRating({ rating, max = 5 }) {
  return (
    <div style={{ display: 'flex', gap: 3, marginBottom: 16 }}>
      {Array.from({ length: max }, (_, i) => (
        <span key={i} style={{ color: i < rating ? '#f4a61d' : '#e0e0e0', fontSize: 22 }}>★</span>
      ))}
      <span style={{ color: '#999', fontSize: 13, marginLeft: 6, alignSelf: 'center' }}>
        {rating} / {max}
      </span>
    </div>
  );
}

const brandAccents = {
  Nike:          { bg: '#111',    text: '#e8ff00' },
  Jordan:        { bg: '#c0392b', text: '#fff'    },
  Adidas:        { bg: '#000',    text: '#fff'    },
  Puma:          { bg: '#ff6b00', text: '#fff'    },
  'New Balance': { bg: '#1a4fa0', text: '#fff'    },
};

export default function ProductPage() {
  const { id } = useParams();
  const product = products.find((p) => p.id === Number(id));
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  if (!product) {
    return (
      <Container className="my-5">
        <p style={{ color: '#555' }}>Товар не знайдено</p>
        <Link to="/" style={{ color: '#111', fontWeight: 600 }}>← Назад до каталогу</Link>
      </Container>
    );
  }

  const accent = brandAccents[product.brand] || { bg: '#111', text: '#fff' };

  return (
    <Container className="my-5" style={{ maxWidth: 1000 }}>
      <Link to="/" style={{
        color: '#888', fontSize: 13, textDecoration: 'none',
        display: 'inline-flex', alignItems: 'center', gap: 6,
        marginBottom: 32, fontWeight: 500,
      }}
        onMouseEnter={e => e.currentTarget.style.color = '#111'}
        onMouseLeave={e => e.currentTarget.style.color = '#888'}
      >
        ← Назад до каталогу
      </Link>

      <Row className="g-5 align-items-center">
        <Col md={5}>
          <div style={{
            background: '#f7f7f7', borderRadius: 20, padding: '40px 32px',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            minHeight: 360, position: 'relative', overflow: 'hidden',
          }}>
            <span style={{
              position: 'absolute', top: 16, left: 16,
              background: accent.bg, color: accent.text,
              fontSize: 10, fontWeight: 800, letterSpacing: '0.12em',
              padding: '4px 12px', borderRadius: 100, textTransform: 'uppercase',
            }}>
              {product.brand}
            </span>
            <img src={product.image} alt={product.title} style={{
              width: '100%', maxHeight: 300, objectFit: 'contain',
              filter: 'drop-shadow(0 12px 28px rgba(0,0,0,0.15))',
            }} />
          </div>
        </Col>

        <Col md={7}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
            <h1 style={{
              fontSize: 28, fontWeight: 800, color: '#111',
              letterSpacing: '-0.02em', lineHeight: 1.2, marginBottom: 12,
            }}>
              {product.title}
            </h1>
            <StarRating rating={product.rating} />
            <div style={{ height: 1, background: '#ebebeb', marginBottom: 20 }} />
            <p style={{ color: '#555', fontSize: 15, lineHeight: 1.7, marginBottom: 28 }}>
              {product.description}
            </p>

            <div style={{ display: 'flex', alignItems: 'center', gap: 20, flexWrap: 'wrap' }}>
              <span style={{ fontSize: 36, fontWeight: 800, color: '#00ad1d', letterSpacing: '-0.03em' }}>
                ${product.price}
              </span>
              <button onClick={handleAdd} style={{
                background: added ? '#fff' : accent.bg,
                color: added ? accent.bg : accent.text,
                border: `2px solid ${accent.bg}`,
                borderRadius: 12, padding: '12px 28px',
                fontSize: 14, fontWeight: 700,
                letterSpacing: '0.04em', cursor: 'pointer',
                transition: 'all 0.25s', fontFamily: 'inherit',
              }}>
                {added ? '✓ Додано в кошик' : 'Додати в кошик'}
              </button>
            </div>
          </div>
        </Col>
      </Row>
    </Container>
  );
}
