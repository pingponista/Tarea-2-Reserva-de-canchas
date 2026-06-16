const express = require('express');
const Reserva = require('./src/core/Reserva');
const GestorDeReservas = require('./src/core/GestorDeReservas');
const { RepositorioMock, NotificadorMock, PagoTarjetaMock, PagoEfectivoMock } = require('./src/implementaciones/Mocks');

const app = express();
app.use(express.json());

const bdMemoria = new RepositorioMock();
const simuladorEmail = new NotificadorMock();

// [DIP] Inversión de Dependencias: Inyectamos las dependencias al orquestador.
const gestorDeReservas = new GestorDeReservas(bdMemoria, simuladorEmail);

// [SRP] Responsabilidad Única: Este controlador (endpoint) tiene la única responsabilidad 
// de manejar la petición HTTP y formatear la respuesta. No contiene lógica de negocio.
app.post('/api/reservar', (req, res) => {
    try {
        const { email, fecha, horas, metodoPago } = req.body;

        //Creamos la entidad pura de negocio
        const nuevaReserva = new Reserva(email, fecha, horas);

        // [OCP] Abierto / Cerrado: El sistema está abierto para extensión. Si agregamos más métodos de pago,
        // solo instanciamos la nueva clase aquí, sin modificar la lógica interna del GestorDeReservas.
        let estrategiaPago;
        if (metodoPago === 'Tarjeta') {
            estrategiaPago = new PagoTarjetaMock();
        } else if (metodoPago === 'Efectivo') {
            estrategiaPago = new PagoEfectivoMock();
        } else {
            return res.status(400).json({ error: "Método de pago no válido." });
        }

        // [LSP] Sustitución de Liskov: Le pasamos "estrategiaPago" al procesador.
        // El Gestor asume que cualquier subclase que le pasemos se comportará correctamente 
        // ejecutando "procesarPago()" sin alterar el programa.
        const resultado = gestorDeReservas.procesar(nuevaReserva, estrategiaPago);

        res.status(201).json(resultado);

    } catch (error) {
        res.status(400).json({
            estado: "Error",
            mensaje: error.message
        });
    }
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`🚀 API de Reservas corriendo en http://localhost:${PORT}`);
    console.log(`Arquitectura SOLID aplicada. Simuladores activados.`);
});