const { IVA_RATE } = require('../constants/impuestos');

class ImpuestoService {
  static calcularConIVA(total) {
    return total * (1 + IVA_RATE);
  }
}

module.exports = ImpuestoService;
