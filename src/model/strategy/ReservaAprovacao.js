
import { FilaReserva } from '../singleton/FilaReserva.js';

export class ReservaAprovacao {
   reservar(reserva) {
        // Todas reservas são adicionadas no final da fila
        FilaReserva.getInstance().adicionarReserva(reserva);
        console.log(`Reserva de ${reserva.usuario.nome} adicionada para aprovação automática.`);
    }
}