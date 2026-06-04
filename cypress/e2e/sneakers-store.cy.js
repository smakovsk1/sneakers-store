// cypress/e2e/sneakers-store.cy.js
// Запуск: npx cypress open  або  npx cypress run

describe('Sneakers Store — E2E', () => {

  beforeEach(() => {
    cy.visit('http://localhost:3000');
  });

  // ── Каталог ────────────────────────────────────────────────────────────────
  describe('Каталог', () => {
    it('завантажує головну сторінку та показує картки товарів', () => {
      cy.get('.card').should('have.length.greaterThan', 0);
    });

    it('фільтрує за брендом Nike', () => {
      cy.get('select').first().select('Nike');
      cy.get('.card').each(($card) => {
        cy.wrap($card).contains('Nike');
      });
    });

    it('сортує за зростанням ціни', () => {
      cy.get('select').eq(1).select('price-asc');
      cy.get('.card').then(($cards) => {
        const prices = [];
        $cards.each((_, card) => {
          const text = card.innerText;
          const match = text.match(/\$(\d+\.\d+)/);
          if (match) prices.push(parseFloat(match[1]));
        });
        for (let i = 1; i < prices.length; i++) {
          expect(prices[i]).to.be.gte(prices[i - 1]);
        }
      });
    });

    it('пошук знаходить товари', () => {
      cy.get('input[type="text"]').type('Nike');
      cy.get('button').contains('Search').click();
      cy.get('.card').should('have.length.greaterThan', 0);
      cy.contains('Результати пошуку').should('exist');
    });

    it('скидає фільтри', () => {
      cy.get('select').first().select('Nike');
      cy.contains('Скинути фільтри').click();
      cy.get('select').first().should('have.value', 'Всі');
    });
  });

  // ── Сторінка товару ────────────────────────────────────────────────────────
  describe('Сторінка товару', () => {
    it('переходить на сторінку товару при кліку', () => {
      cy.get('.card').first().find('a').first().click();
      cy.url().should('include', '/product/');
    });

    it('показує назву, ціну та кнопку кошика', () => {
      cy.visit('http://localhost:3000/product/1');
      cy.contains('Nike ZOOM VOMERO 5').should('exist');
      cy.contains('$9.99').should('exist');
      cy.contains('Додати в кошик').should('exist');
    });

    it('додає товар до кошика', () => {
      cy.visit('http://localhost:3000/product/1');
      cy.contains('Додати в кошик').click();
      cy.contains('✓ Додано в кошик').should('exist');
      // Лічильник у хедері
      cy.get('nav').contains('1').should('exist');
    });
  });

  // ── Кошик ──────────────────────────────────────────────────────────────────
  describe('Кошик', () => {
    beforeEach(() => {
      cy.visit('http://localhost:3000/product/1');
      cy.contains('Додати в кошик').click();
    });

    it('показує доданий товар у кошику', () => {
      cy.visit('http://localhost:3000/cart');
      cy.contains('Nike ZOOM VOMERO 5').should('exist');
    });

    it('змінює кількість товару', () => {
      cy.visit('http://localhost:3000/cart');
      cy.contains('+').click();
      cy.contains('2').should('exist');
    });

    it('видаляє товар із кошика', () => {
      cy.visit('http://localhost:3000/cart');
      cy.contains('×').click();
      cy.contains('Кошик порожній').should('exist');
    });

    it('очищає кошик', () => {
      cy.visit('http://localhost:3000/cart');
      cy.contains('Очистити').click();
      cy.contains('Кошик порожній').should('exist');
    });

    it('переходить до оформлення замовлення', () => {
      cy.visit('http://localhost:3000/cart');
      cy.contains('Оформити замовлення').click();
      cy.url().should('include', '/order');
    });
  });

  // ── Навігація ──────────────────────────────────────────────────────────────
  describe('Навігація', () => {
    it('переходить на Order & delivery', () => {
      cy.contains('Order & delivery').click();
      cy.url().should('include', '/order');
      cy.contains('Як зробити замовлення').should('exist');
    });

    it('переходить на About Us', () => {
      cy.contains('About Us').click();
      cy.url().should('include', '/about');
      cy.contains('Sneakers Store').should('exist');
    });

    it('перемикає вкладки Order/Delivery', () => {
      cy.visit('http://localhost:3000/order');
      cy.contains('Delivery').click();
      cy.contains('Нова Пошта').should('exist');
    });
  });
});
