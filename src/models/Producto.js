class Producto {
  constructor(nombre, precio, cantidad) {
    if (precio < 0) throw new Error('Precio inválido');
    if (cantidad < 1) throw new Error('Cantidad inválida');
    this.nombre = nombre;
    this.precio = precio;
    this.cantidad = cantidad;
  }

  subtotal() {
    return this.precio * this.cantidad;
  }
}

module.exports = Producto;
