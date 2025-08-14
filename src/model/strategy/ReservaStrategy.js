// Interface para estratégias de reserva
export class ReservaStrategy {
    reservar(reserva) {
        throw new Error("Método reservar deve ser implementado pelas subclasses");
    }
}