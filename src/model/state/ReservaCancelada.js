import { ReservaState } from './ReservaState.js';


export class ReservaCancelada extends ReservaState {
    aprovar() {
        console.log("❌ Não é possível aprovar uma reserva cancelada.");
    }

    cancelar() {
        console.log("⚠️ A reserva já está cancelada.");
    }

    concluir() {
        console.log("❌ Não é possível concluir uma reserva cancelada.");
    }
}