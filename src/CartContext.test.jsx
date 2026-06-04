import { renderHook, act } from '@testing-library/react';
import { CartProvider, useCart } from '../context/CartContext';

const wrapper = ({ children }) => <CartProvider>{children}</CartProvider>;

const mockProduct = { id: 1, title: 'Nike Test', price: '9.99', image: '', brand: 'Nike', rating: 4 };
const mockProduct2 = { id: 2, title: 'Adidas Test', price: '14.99', image: '', brand: 'Adidas', rating: 3 };

describe('CartContext', () => {
  test('початково кошик порожній', () => {
    const { result } = renderHook(() => useCart(), { wrapper });
    expect(result.current.items).toHaveLength(0);
    expect(result.current.totalCount).toBe(0);
    expect(result.current.totalPrice).toBe(0);
  });

  test('addToCart додає товар', () => {
    const { result } = renderHook(() => useCart(), { wrapper });
    act(() => { result.current.addToCart(mockProduct); });
    expect(result.current.items).toHaveLength(1);
    expect(result.current.items[0].qty).toBe(1);
    expect(result.current.totalCount).toBe(1);
  });

  test('addToCart збільшує qty при повторному доданні', () => {
    const { result } = renderHook(() => useCart(), { wrapper });
    act(() => { result.current.addToCart(mockProduct); });
    act(() => { result.current.addToCart(mockProduct); });
    expect(result.current.items).toHaveLength(1);
    expect(result.current.items[0].qty).toBe(2);
    expect(result.current.totalCount).toBe(2);
  });

  test('removeFromCart видаляє товар', () => {
    const { result } = renderHook(() => useCart(), { wrapper });
    act(() => { result.current.addToCart(mockProduct); });
    act(() => { result.current.removeFromCart(1); });
    expect(result.current.items).toHaveLength(0);
  });

  test('updateQty змінює кількість', () => {
    const { result } = renderHook(() => useCart(), { wrapper });
    act(() => { result.current.addToCart(mockProduct); });
    act(() => { result.current.updateQty(1, 5); });
    expect(result.current.items[0].qty).toBe(5);
    expect(result.current.totalCount).toBe(5);
  });

  test('clearCart очищає кошик', () => {
    const { result } = renderHook(() => useCart(), { wrapper });
    act(() => { result.current.addToCart(mockProduct); });
    act(() => { result.current.addToCart(mockProduct2); });
    act(() => { result.current.clearCart(); });
    expect(result.current.items).toHaveLength(0);
    expect(result.current.totalCount).toBe(0);
  });

  test('totalPrice рахує вірно', () => {
    const { result } = renderHook(() => useCart(), { wrapper });
    act(() => { result.current.addToCart(mockProduct); });   // 9.99
    act(() => { result.current.addToCart(mockProduct2); });  // 14.99
    act(() => { result.current.addToCart(mockProduct); });   // qty=2, ще 9.99
    // 9.99*2 + 14.99 = 34.97
    expect(result.current.totalPrice).toBeCloseTo(34.97, 2);
  });

  test('useCart кидає помилку без CartProvider', () => {
    // renderHook без wrapper — має кинути
    expect(() => {
      renderHook(() => useCart());
    }).toThrow('useCart must be used inside CartProvider');
  });
});
