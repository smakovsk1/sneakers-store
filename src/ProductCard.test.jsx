import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import ProductCard from '../Components/ProductCard';

const defaultProps = {
  id: 1,
  brand: 'Nike',
  title: 'Nike ZOOM VOMERO 5',
  image: '/test-image.png',
  rating: 4,
  price: 9.99,
};

const renderCard = (props = {}) =>
  render(
    <MemoryRouter>
      <ProductCard {...defaultProps} {...props} />
    </MemoryRouter>
  );

describe('ProductCard', () => {
  test('відображає назву товару', () => {
    renderCard();
    expect(screen.getByText('Nike ZOOM VOMERO 5')).toBeInTheDocument();
  });

  test('відображає бренд', () => {
    renderCard();
    expect(screen.getByText('Nike')).toBeInTheDocument();
  });

  test('відображає ціну', () => {
    renderCard();
    expect(screen.getByText('$9.99')).toBeInTheDocument();
  });

  test('відображає правильну кількість зірок', () => {
    renderCard({ rating: 3 });
    const stars = screen.getAllByText('★');
    expect(stars).toHaveLength(5);
  });

  test('посилання веде на сторінку продукту', () => {
    renderCard({ id: 42 });
    const links = screen.getAllByRole('link');
    const productLinks = links.filter(l => l.getAttribute('href') === '/product/42');
    expect(productLinks.length).toBeGreaterThan(0);
  });

  test('кнопка "Детальніше" присутня', () => {
    renderCard();
    expect(screen.getByText(/Детальніше/i)).toBeInTheDocument();
  });

  test('зображення рендериться з правильним alt', () => {
    renderCard();
    const img = screen.getByAltText('Nike ZOOM VOMERO 5');
    expect(img).toBeInTheDocument();
  });
});
