class GestorDeReservas {
    // Recibe las dependencias inyectadas. No sabe si es MySQL o un Mock.
    constructor(repositorio, notificador) {
        this.repositorio = repositorio;
        this.notificador = notificador;
    }

    procesar(reserva, metodoPago) {
        if (!this.repositorio.verificarDisponibilidad(reserva.fecha)) {
            throw new Error(`La cancha ya está reservada para la fecha ${reserva.fecha}.`);
        }

        const total = reserva.calcularTotal();

        // Ejecutamos los procesos delegando las responsabilidades
        metodoPago.procesarPago(total);
        this.repositorio.guardar(reserva);
        this.notificador.enviar(reserva.usuarioEmail, `Tu reserva está confirmada. Total pagado: S/ ${total}.`);
        
        return {
            estado: "Exitoso",
            mensaje: "Reserva procesada correctamente",
            detalles: reserva
        };
    }
}

module.exports = GestorDeReservas;