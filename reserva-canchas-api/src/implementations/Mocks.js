// Simula la conexión a una Base de Datos en memoria
class RepositorioMock {
    constructor() {
        this.reservas = []; // Actuará como nuestra tabla de base de datos temporal
    }

    verificarDisponibilidad(fecha) {
        console.log(`[Base de Datos] Verificando disponibilidad para: ${fecha}`);
        // Si ya existe una reserva con esa fecha, devuelve falso
        const ocupado = this.reservas.some(r => r.fecha === fecha);
        return !ocupado; 
    }

    guardar(reserva) {
        this.reservas.push(reserva);
        console.log(`[Base de Datos] Reserva guardada con éxito en la memoria local.`);
    }
}

// Simula el envío de un correo electrónico
class NotificadorMock {
    enviar(destinatario, mensaje) {
        console.log(`[Simulador Email] Enviando a -> ${destinatario}`);
        console.log(`[Simulador Email] Mensaje -> ${mensaje}`);
    }
}

class PagoTarjetaMock {
    procesarPago(monto) {
        console.log(`[Simulador Tarjeta] Procesando cobro virtual de S/ ${monto}.`);
    }
}

class PagoEfectivoMock {
    procesarPago(monto) {
        console.log(`[Simulador Efectivo] Registrando pago pendiente de S/ ${monto} en caja.`);
    }
}

module.exports = { RepositorioMock, NotificadorMock, PagoTarjetaMock, PagoEfectivoMock };