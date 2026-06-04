import { Container } from 'react-bootstrap';

const stats = [
  { value: '5 000+', label: 'Задоволених клієнтів' },
  { value: '300+',   label: 'Моделей взуття'       },
  { value: '3 роки', label: 'На ринку'              },
  { value: '1 день', label: 'Середній час доставки' },
];

const team = [
  { name: 'Олексій', role: 'Засновник', emoji: '👟' },
  { name: 'Марина',  role: 'Менеджер',  emoji: '📦' },
  { name: 'Дмитро',  role: 'Дизайнер',  emoji: '🎨' },
];

export default function AboutUs() {
  return (
    <Container className="my-5" style={{ maxWidth: 860 }}>

      {/* Hero */}
      <div style={{
        background: '#111',
        borderRadius: 20,
        padding: '52px 48px',
        marginBottom: 40,
        position: 'relative',
        overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute', top: -40, right: -40,
          width: 220, height: 220,
          background: '#e8ff00',
          borderRadius: '50%',
          opacity: 0.07,
        }} />
        <p style={{
          color: '#e8ff00', fontSize: 11, fontWeight: 800,
          letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: 12,
        }}>
          Про нас
        </p>
        <h1 style={{
          color: '#fff', fontSize: 36, fontWeight: 800,
          letterSpacing: '-0.03em', lineHeight: 1.2, marginBottom: 20,
          maxWidth: 480,
        }}>
          Sneakers Store — ваш магазин кросівок
        </h1>
        <p style={{
          color: '#aaa', fontSize: 15, lineHeight: 1.8, maxWidth: 560, margin: 0,
        }}>
          Ми допомагаємо знаходити ідеальне взуття для кожного — від спортивних тренувань до повсякденного стилю.
          Наша мета — зручність, якість та доступна ціна.
        </p>
      </div>

      {/* Stats */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
        gap: 16,
        marginBottom: 40,
      }}>
        {stats.map(s => (
          <div key={s.label} style={{
            background: '#fafafa',
            border: '1px solid #ebebeb',
            borderRadius: 14,
            padding: '24px 20px',
            textAlign: 'center',
          }}>
            <div style={{ fontSize: 28, fontWeight: 800, color: '#111', letterSpacing: '-0.02em' }}>
              {s.value}
            </div>
            <div style={{ fontSize: 13, color: '#888', marginTop: 4 }}>
              {s.label}
            </div>
          </div>
        ))}
      </div>

      {/* Mission */}
      <div style={{ marginBottom: 40 }}>
        <h2 style={{ fontSize: 20, fontWeight: 800, color: '#111', marginBottom: 14, letterSpacing: '-0.01em' }}>
          Наша місія
        </h2>
        <p style={{ color: '#555', fontSize: 15, lineHeight: 1.8, margin: 0 }}>
          Ми віримо, що хороше взуття змінює день. Тому ретельно обираємо кожну модель у нашому каталозі,
          щоб ви отримували лише перевірену якість від провідних брендів — Nike, Jordan, Adidas, Puma та New Balance.
          Швидка доставка по всій Україні та зручне повернення — наш стандарт сервісу.
        </p>
      </div>

      {/* Team */}
      <h2 style={{ fontSize: 20, fontWeight: 800, color: '#111', marginBottom: 16, letterSpacing: '-0.01em' }}>
        Наша команда
      </h2>
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: 16,
      }}>
        {team.map(p => (
          <div key={p.name} style={{
            background: '#fafafa',
            border: '1px solid #ebebeb',
            borderRadius: 14,
            padding: '28px 20px',
            textAlign: 'center',
          }}>
            <div style={{ fontSize: 36, marginBottom: 12 }}>{p.emoji}</div>
            <div style={{ fontWeight: 700, fontSize: 16, color: '#111' }}>{p.name}</div>
            <div style={{ fontSize: 13, color: '#999', marginTop: 4 }}>{p.role}</div>
          </div>
        ))}
      </div>

    </Container>
  );
}
