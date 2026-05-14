const Carrito = require('../src/models/Carrito');

describe('R3 - Calcular total del carrito', () => {
  test('retorna 0 cuando el carrito está vacío', () => {
    const carrito = new Carrito();
    expect(carrito.calcularTotal()).toBe(0);
  });

  test('calcula el total con un solo producto', () => {
    const carrito = new Carrito();
    carrito.agregarProducto('Leche', 5000, 2);
    expect(carrito.calcularTotal()).toBe(10000);
  });

  test('calcula el total con múltiples productos', () => {
    const carrito = new Carrito();
    carrito.agregarProducto('Arroz', 10000, 1);
    carrito.agregarProducto('Aceite', 2500, 4);
    carrito.agregarProducto('Pasta', 8000, 2);
    expect(carrito.calcularTotal()).toBe(36000);
  });

  test('lanza error si el precio es negativo', () => {
    const carrito = new Carrito();
    expect(() => carrito.agregarProducto('X', -1000, 1)).toThrow('Precio inválido');
  });

  test('lanza error si la cantidad es menor a 1', () => {
    const carrito = new Carrito();
    expect(() => carrito.agregarProducto('X', 5000, 0)).toThrow('Cantidad inválida');
  });
});
