const Producto = require('./Producto');
const ImpuestoService = require('../services/ImpuestoService');

class Carrito {
  constructor() {
    this.productos = [];
  }

  agregarProducto(nombre, precio, cantidad) {
    const producto = new Producto(nombre, precio, cantidad);
    this.productos.push(producto);
  }

  calcularTotal() {
    return this.productos.reduce((total, p) => total + p.subtotal(), 0);
  }

  calcularTotalConIVA() {
    return ImpuestoService.calcularConIVA(this.calcularTotal());
  }
}

module.exports = Carrito;
