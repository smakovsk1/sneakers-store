import { useState } from 'react';
import { Card, Badge } from 'react-bootstrap';
import { Link } from 'react-router-dom';

function StarRating({ rating, max = 5 }) {
  return (
    <div style={{ display: 'flex', gap: 2 }}>
      {Array.from({ length: max }, (_, i) => (
        <span key={i} style={{
          color: i < rating ? '#f4a61d' : '#e0e0e0',
          fontSize: 15,
          transition: 'transform 0.15s',
        }}>★</span>
      ))}
    </div>
  );
}

const brandAccents = {
  Nike:          { bg: '#111',    text: '#e8ff00' },
  Jordan:        { bg: '#111', text: '#e8ff00'    },
  Adidas:        { bg: '#111',    text: '#e8ff00'    },
  Puma:          { bg: '#111', text: '#e8ff00'    },
  'New Balance': { bg: '#111', text: '#e8ff00'    },
};

export default function ProductCard({ id, brand, title, image, rating, price }) {
  const [hovered, setHovered] = useState(false);
  const accent = brandAccents[brand] || { bg: '#333', text: '#fff' };

  return (
    <Card
      className="h-100"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        border: `1.5px solid ${hovered ? accent.bg : '#ebebeb'}`,
        borderRadius: 16,
        overflow: 'hidden',
        transition: 'border-color 0.25s, transform 0.25s, box-shadow 0.25s',
        transform: hovered ? 'translateY(-5px)' : 'translateY(0)',
        boxShadow: hovered
          ? '0 16px 40px rgba(0,0,0,0.13)'
          : '0 2px 8px rgba(0,0,0,0.06)',
        background: '#fff',
        cursor: 'pointer',
      }}
    >
      <Card.Body className="d-flex flex-column p-0">

        {/* Image area */}
        <div style={{
          background: hovered ? '#f7f7f7' : '#fafafa',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '28px 24px 20px',
          position: 'relative',
          transition: 'background 0.3s',
          minHeight: 220,
        }}>
          {/* Brand badge — top left */}
          <Badge style={{
            position: 'absolute', top: 14, left: 14,
            background: accent.bg,
            color: accent.text,
            fontWeight: 700,
            fontSize: 10,
            letterSpacing: '0.1em',
            padding: '4px 10px',
            borderRadius: 100,
            textTransform: 'uppercase',
            boxShadow: '0 2px 6px rgba(0,0,0,0.15)',
          }}>
            {brand}
          </Badge>

          {/* Rating — top right */}
          <div style={{ position: 'absolute', top: 16, right: 14 }}>
            <StarRating rating={rating} />
          </div>

          <Link to={`/product/${id}`} style={{ display: 'block', textAlign: 'center' }}>
            <img
              src={image}
              alt={title}
              style={{
                width: 190,
                height: 190,
                objectFit: 'contain',
                transition: 'transform 0.3s',
                transform: hovered ? 'scale(1.08) rotate(-2deg)' : 'scale(1) rotate(0deg)',
                filter: 'drop-shadow(0 8px 16px rgba(0,0,0,0.12))',
              }}
            />
          </Link>
        </div>

        {/* Info area */}
        <div style={{ padding: '16px 18px 18px', display: 'flex', flexDirection: 'column', gap: 12, flex: 1 }}>

          <Link
            to={`/product/${id}`}
            style={{
              color: '#111',
              fontSize: 14,
              fontWeight: 700,
              textDecoration: 'none',
              lineHeight: 1.35,
              letterSpacing: '0.01em',
            }}
          >
            {title}
          </Link>

          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderTop: '1px solid #f0f0f0',
            paddingTop: 12,
            marginTop: 'auto',
          }}>
            <strong style={{ color: '#00ad1d', fontSize: 22, fontWeight: 800, letterSpacing: '-0.02em' }}>
              ${price}
            </strong>

            <Link
              to={`/product/${id}`}
              style={{
                background: hovered ? accent.bg : '#111',
                color: hovered ? accent.text : '#fff',
                borderRadius: 10,
                padding: '8px 16px',
                fontSize: 12,
                fontWeight: 700,
                textDecoration: 'none',
                letterSpacing: '0.04em',
                transition: 'background 0.25s, color 0.25s',
              }}
            >
              Детальніше →
            </Link>
          </div>

        </div>
      </Card.Body>
    </Card>
  );
}
