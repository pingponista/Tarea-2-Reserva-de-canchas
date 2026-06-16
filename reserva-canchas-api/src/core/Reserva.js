class Reserva {
    constructor(usuarioEmail, fecha, horas) {
        this.usuarioEmail = usuarioEmail;
        this.fecha = fecha;
        this.horas = horas;
        this.precioPorHora = 50; // Regla de negocio: S/ 50 la hora
    }

    calcularTotal() {
        return this.horas * this.precioPorHora;
    }
}

module.exports = Reserva;