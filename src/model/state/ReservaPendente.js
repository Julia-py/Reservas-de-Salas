import { ReservaState } from './ReservaState.js';
import { ReservaAprovada } from './ReservaAprovada.js';
import { ReservaCancelada } from './ReservaCancelada.js';

export class ReservaPendente extends ReservaState {
    aprovar() {
        console.log(`Reserva aprovada: ${this.reserva.usuario.nome} - ${this.reserva.sala.getDescricao()}`);
        this.reserva.setEstado(new ReservaAprovada(this.reserva));
        this.reserva.status = 'aprovada';
    }

    cancelar() {
        console.log(`Reserva cancelada: ${this.reserva.usuario.nome} - ${this.reserva.sala.getDescricao()}`);
        this.reserva.setEstado(new ReservaCancelada(this.reserva));
        this.reserva.status = 'cancelada';
    }
}
