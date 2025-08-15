import { FilaReserva } from '../singleton/FilaReserva.js';
import { ReservaStrategy } from './ReservaStrategy.js';


export class ReservaPrioridade extends ReservaStrategy {
    reservar(reserva) {
        // Professores têm prioridade → adiciona no início da fila
        if (reserva.usuario.tipo.toLowerCase() === 'professor') {
            FilaReserva.getInstance().adicionarNoInicio(reserva);
            console.log(`Reserva do professor ${reserva.usuario.nome} adicionada com prioridade!`);
        } else {
            FilaReserva.getInstance().adicionarReserva(reserva);
            console.log(`Reserva do aluno ${reserva.usuario.nome} adicionada na fila normal.`);
        }
    }
}

