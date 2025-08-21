/*Padrão State 
- Para implementar o Controle do estado da reserva 
(Pendente, Aprovada, Cancelada)
assim o comportamento mude de acordo com o estado
 atual da reserva. */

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

