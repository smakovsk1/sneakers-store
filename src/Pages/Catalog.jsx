import React from 'react';
import { useSearchParams } from 'react-router-dom';
import { Container, Row, Col, Pagination, Form, Button } from 'react-bootstrap';
import ProductCard from '../Components/ProductCard';
import products from '../data/products';

const ITEMS_PER_PAGE = 15;
const BRANDS = ['Всі', 'Nike', 'Jordan', 'Adidas', 'Puma', 'New Balance'];

export default function Catalog() {
  const [searchParams, setSearchParams] = useSearchParams();
  const currentPage = Number(searchParams.get('page') || 1);
  const search = searchParams.get('search') || '';

  const [selectedBrand, setSelectedBrand] = React.useState('Всі');
  const [sortBy, setSortBy] = React.useState('default');
  const [minRating, setMinRating] = React.useState(0);

  let filtered = products
    .filter((p) => selectedBrand === 'Всі' || p.brand === selectedBrand)
    .filter((p) => p.rating >= minRating)
    .filter((p) =>
      p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.description.toLowerCase().includes(search.toLowerCase())
    );

  if (sortBy === 'price-asc') filtered = [...filtered].sort((a, b) => parseFloat(a.price) - parseFloat(b.price));
  if (sortBy === 'price-desc') filtered = [...filtered].sort((a, b) => parseFloat(b.price) - parseFloat(a.price));
  if (sortBy === 'rating') filtered = [...filtered].sort((a, b) => b.rating - a.rating);

  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);
  const start = (currentPage - 1) * ITEMS_PER_PAGE;
  const currentProducts = filtered.slice(start, start + ITEMS_PER_PAGE);

  const goToPage = (page) => {
    setSearchParams({ page, ...(search && { search }) });
    window.scrollTo(0, 0);
  };

  const resetFilters = () => {
    setSelectedBrand('Всі');
    setSortBy('default');
    setMinRating(0);
    setSearchParams({ page: 1 });
  };

  return (
    <Container className="my-4">

      {/* Фільтри */}
      <Row className="mb-3 g-2 align-items-end">
        <Col xs={12} sm={4} md={3}>
          <Form.Label style={{ fontSize: 13, color: '#555' }}>Бренд</Form.Label>
          <Form.Select value={selectedBrand} onChange={(e) => { setSelectedBrand(e.target.value); setSearchParams({ page: 1, ...(search && { search }) }); }}>
            {BRANDS.map((b) => <option key={b}>{b}</option>)}
          </Form.Select>
        </Col>
        <Col xs={12} sm={4} md={3}>
          <Form.Label style={{ fontSize: 13, color: '#555' }}>Сортування</Form.Label>
          <Form.Select value={sortBy} onChange={(e) => { setSortBy(e.target.value); setSearchParams({ page: 1, ...(search && { search }) }); }}>
            <option value="default">За замовчуванням</option>
            <option value="price-asc">Ціна: від низької</option>
            <option value="price-desc">Ціна: від високої</option>
            <option value="rating">За рейтингом</option>
          </Form.Select>
        </Col>
        <Col xs={12} sm={4} md={3}>
          <Form.Label style={{ fontSize: 13, color: '#555' }}>Мін. рейтинг: {minRating}★</Form.Label>
          <Form.Range min={0} max={5} value={minRating} onChange={(e) => { setMinRating(Number(e.target.value)); setSearchParams({ page: 1, ...(search && { search }) }); }} />
        </Col>
        <Col xs={12} md={3} className="d-flex align-items-end">
          <Button variant="outline-danger" className="w-100" onClick={resetFilters}>Скинути фільтри</Button>
        </Col>
      </Row>

      <p style={{ fontSize: 13, color: '#777' }}>
        {search && <span>Результати пошуку: <strong>"{search}"</strong> — </span>}
        Знайдено: {filtered.length} товарів
      </p>

      {currentProducts.length === 0 ? (
        <p className="text-center text-muted my-5">Нічого не знайдено</p>
      ) : (
        <Row xs={1} sm={2} md={3} className="g-0 border">
          {currentProducts.map((p) => (
            <Col key={p.id} className="border">
              <ProductCard {...p} />
            </Col>
          ))}
        </Row>
      )}

      {totalPages > 1 && (
        <Pagination className="mt-4 justify-content-center">
          <Pagination.Prev onClick={() => goToPage(Math.max(currentPage - 1, 1))} disabled={currentPage === 1} />
          {Array.from({ length: totalPages }, (_, i) => (
            <Pagination.Item key={i + 1} active={currentPage === i + 1} onClick={() => goToPage(i + 1)}>
              {i + 1}
            </Pagination.Item>
          ))}
          <Pagination.Next onClick={() => goToPage(Math.min(currentPage + 1, totalPages))} disabled={currentPage === totalPages} />
        </Pagination>
      )}
    </Container>
  );
}