/*- Aplique o padrão State na logica de controlar os status das revervas */
export class ReservaState {
    constructor(reserva) {
        this.reserva = reserva;
    }

    aprovar() {
         throw new Error("Metodo implementado na ReservaAprovada.")
    }

    cancelar() {
         throw new Error("Metodo implementado na ReservaCancelada.")
    }

    
}

