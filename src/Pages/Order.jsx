import { useState } from 'react';
import { Container } from 'react-bootstrap';

const tabs = [
  {
    key: 'order',
    label: 'Order',
    icon: '🛍️',
    image: 'https://img.freepik.com/free-vector/order-now-banner_52683-48697.jpg?semt=ais_hybrid&w=740&q=80',
    title: 'Як зробити замовлення',
    steps: [
      { num: '01', heading: 'Оберіть товар', text: 'Перегляньте каталог та додайте бажані кросівки до кошика.' },
      { num: '02', heading: 'Оформіть замовлення', text: 'Вкажіть дані доставки та оберіть зручний спосіб оплати.' },
      { num: '03', heading: 'Підтвердження', text: 'Ми надішлемо підтвердження на вашу електронну пошту протягом кількох хвилин.' },
    ],
  },
  {
    key: 'delivery',
    label: 'Delivery',
    icon: '🚚',
    image: 'https://media.istockphoto.com/id/2149058664/ru/%D1%84%D0%BE%D1%82%D0%BE/%D1%80%D1%83%D0%BA%D0%B8-%D0%BA%D0%BE%D1%80%D0%BE%D0%B1%D0%BA%D0%B0-%D0%B8-%D0%BA%D1%83%D1%80%D1%8C%D0%B5%D1%80-%D1%83-%D0%B2%D1%85%D0%BE%D0%B4%D0%BD%D0%BE%D0%B9-%D0%B4%D0%B2%D0%B5%D1%80%D0%B8-%D0%B4%D0%BE%D0%BC%D0%B0-%D1%81-%D0%BA%D0%BB%D0%B8%D0%B5%D0%BD%D1%82%D0%BE%D0%BC-%D1%83%D1%81%D0%BB%D1%83%D0%B3%D0%B0%D0%BC%D0%B8-%D0%B8-%D0%B4%D0%BE%D1%81%D1%82%D0%B0%D0%B2%D0%BA%D0%BE%D0%B9-%D0%BA%D0%BE%D0%BC%D0%BC%D0%B5%D1%80%D1%87%D0%B5%D1%81%D0%BA%D0%BE%D0%B3%D0%BE.jpg?s=612x612&w=0&k=20&c=K_mkRSmPRZTLSUzOWaiGtJW7ycRk5iBkWO27UKaODKg=',
    title: 'Доставка',
    steps: [
      { num: '01', heading: 'Нова Пошта', text: 'Доставка по всій Україні. Термін: 1–3 робочі дні.' },
      { num: '02', heading: 'Укрпошта', text: 'Доступна у всіх містах та селах. Термін: 3–5 робочих днів.' },
      { num: '03', heading: 'Самовивіз', text: 'Можливий самовивіз з нашого шоуруму у Вінниці.' },
    ],
  },
];

export default function OrderDelivery() {
  const [active, setActive] = useState('order');
  const tab = tabs.find(t => t.key === active);

  return (
    <Container className="my-5" style={{ maxWidth: 900 }}>

      {/* Tab switcher */}
      <div style={{
        display: 'inline-flex',
        background: '#f3f3f3',
        borderRadius: 14,
        padding: 4,
        marginBottom: 36,
        gap: 4,
      }}>
        {tabs.map(t => (
          <button
            key={t.key}
            onClick={() => setActive(t.key)}
            style={{
              background: active === t.key ? '#111' : 'transparent',
              color: active === t.key ? '#fff' : '#666',
              border: 'none',
              borderRadius: 10,
              padding: '10px 28px',
              fontSize: 14,
              fontWeight: 700,
              cursor: 'pointer',
              transition: 'all 0.2s',
              fontFamily: 'inherit',
              letterSpacing: '0.02em',
            }}
          >
            {t.icon} {t.label}
          </button>
        ))}
      </div>

      {/* Image */}
      <div style={{
        borderRadius: 18,
        overflow: 'hidden',
        marginBottom: 36,
        height: 320,
      }}>
        <img
          key={tab.key}
          src={tab.image}
          alt={tab.label}
          style={{
            width: '100%', height: '100%',
            objectFit: 'cover',
            display: 'block',
          }}
        />
      </div>

      {/* Title */}
      <h2 style={{
        fontSize: 26, fontWeight: 800, color: '#111',
        letterSpacing: '-0.02em', marginBottom: 28,
      }}>
        {tab.title}
      </h2>

      {/* Steps */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        {tab.steps.map(step => (
          <div key={step.num} style={{
            display: 'flex', gap: 20, alignItems: 'flex-start',
            background: '#fafafa',
            border: '1px solid #ebebeb',
            borderRadius: 14,
            padding: '20px 24px',
          }}>
            <span style={{
              fontSize: 13, fontWeight: 800, color: '#bbb',
              letterSpacing: '0.05em', minWidth: 28, paddingTop: 2,
            }}>{step.num}</span>
            <div>
              <div style={{ fontWeight: 700, color: '#111', fontSize: 15, marginBottom: 4 }}>
                {step.heading}
              </div>
              <div style={{ color: '#666', fontSize: 14, lineHeight: 1.6 }}>
                {step.text}
              </div>
            </div>
          </div>
        ))}
      </div>

    </Container>
  );
}
