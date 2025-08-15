
import { FilaReserva } from '../singleton/FilaReserva.js';
import { ReservaStrategy } from './ReservaStrategy.js';

export class ReservaAprovacao  extends ReservaStrategy{
   reservar(reserva) {
        // Todas reservas são adicionadas no final da fila
        FilaReserva.getInstance().adicionarReserva(reserva);
        console.log(`Reserva de ${reserva.usuario.nome} adicionada para aprovação.`);
    }
}