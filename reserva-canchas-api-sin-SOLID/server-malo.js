const express = require('express');
const app = express();
app.use(express.json());

// =========================================================
// LA "CLASE DIOS": Hace absolutamente todo
// =========================================================

// [SRP] VIOLACIÓN DE RESPONSABILIDAD ÚNICA: Esta clase tiene múltiples razones para cambiar[cite: 23].
// Mezcla el almacenamiento, la lógica de negocio y el formateo de respuestas web en un solo lugar[cite: 25].
class SistemaDeReservas {
    constructor() {
        // [DIP] VIOLACIÓN DE INVERSIÓN DE DEPENDENCIAS: El sistema depende directamente de una 
        // implementación concreta (un array en memoria) en lugar de una abstracción[cite: 33, 34].
        this.reservasGuardadas = []; 
    }

    // [SRP] VIOLACIÓN: Mezcla la lógica de negocio pura con la manipulación 
    // directa de la interfaz de usuario web (los objetos req y res de Express)[cite: 25].
    procesarReserva(req, res) {
        const { email, fecha, horas, metodoPago } = req.body;

        try {
            // 1. Acceso a Datos acoplado
            console.log(`[BD] Buscando disponibilidad para ${fecha}...`);
            const ocupado = this.reservasGuardadas.some(r => r.fecha === fecha);
            
            if (ocupado) {
                return res.status(400).json({ error: "La cancha ya está reservada." });
            }

            // 2. Lógica de Negocio (Si cambia el precio, hay que modificar esta clase)
            const precioPorHora = 50;
            const total = horas * precioPorHora;

            // 3. Procesamiento de Pagos
            // [OCP] VIOLACIÓN ABIERTO/CERRADO: Si agregamos un método de pago nuevo, estamos obligados 
            // a modificar esta función agregando más "else if", en lugar de estar cerrado a modificaciones[cite: 27].
            if (metodoPago === 'Tarjeta') {
                console.log(`[Pago] Cobrando S/ ${total} a la tarjeta...`);
            } else if (metodoPago === 'Efectivo') {
                console.log(`[Pago] Registrando deuda de S/ ${total} en caja...`);
            } else {
                return res.status(400).json({ error: "Método de pago no válido." });
            }

            // 4. Persistencia directa
            this.reservasGuardadas.push({ email, fecha, horas, total });
            console.log(`[BD] Reserva guardada exitosamente.`);

            // 5. Notificaciones directas
            // [DIP] VIOLACIÓN: En lugar de depender de una interfaz "Notificador", 
            // depende de una implementación directa y "hardcodeada" aquí mismo[cite: 34].
            console.log(`[Email] Enviando correo a ${email}: Confirmación por S/ ${total}`);

            // 6. Respuesta HTTP
            return res.status(201).json({
                estado: "Exitoso",
                mensaje: "Reserva procesada en el monolito.",
                totalAPagar: total
            });

        } catch (error) {
            return res.status(500).json({ error: "Error interno del servidor" });
        }
    }
}

const sistemaMalo = new SistemaDeReservas();

// El endpoint delega todo a un solo método que requiere saber de HTTP (req, res)
app.post('/api/reservar-malo', (req, res) => {
    sistemaMalo.procesarReserva(req, res);
});

app.listen(3001, () => {
    console.log("⚠️ API Monolito (SIN SOLID) corriendo en http://localhost:3001");
});