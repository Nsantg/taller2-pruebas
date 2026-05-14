const Carrito = require('../src/models/Carrito');

describe('R6 - Calcular total con impuestos (IVA 19%)', () => {
  test('aplica IVA del 19% sobre el total del carrito', () => {
    const carrito = new Carrito();
    carrito.agregarProducto('Arroz', 10000, 1);
    expect(carrito.calcularTotalConIVA()).toBe(11900);
  });

  test('el total con IVA es mayor que el total sin IVA', () => {
    const carrito = new Carrito();
    carrito.agregarProducto('Aceite', 5000, 2);
    expect(carrito.calcularTotalConIVA()).toBeGreaterThan(carrito.calcularTotal());
  });

  test('retorna 0 con IVA cuando el carrito está vacío', () => {
    const carrito = new Carrito();
    expect(carrito.calcularTotalConIVA()).toBe(0);
  });

  test('calcula IVA correctamente con múltiples productos', () => {
    const carrito = new Carrito();
    carrito.agregarProducto('Leche', 2000, 3);
    carrito.agregarProducto('Pan', 1500, 2);
    // total = 6000 + 3000 = 9000 → con IVA = 9000 * 1.19 = 10710
    expect(carrito.calcularTotalConIVA()).toBe(10710);
  });
});
