import { ReservaCancelada } from './ReservaCancelada.js';
import { ReservaState } from './ReservaState.js';

export class ReservaAprovada extends ReservaState {
    aprovar() {
        console.log('A reserva já está aprovada.');
    }

    cancelar() {
        console.log(`Reserva aprovada sendo cancelada: ${this.reserva.usuario.nome}`);
        this.reserva.setEstado(new ReservaCancelada(this.reserva));
        this.reserva.status = 'cancelada';
    }
}