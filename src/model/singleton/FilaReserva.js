/* - Usei o Padrão Singleton "FilaReserva" para manter uma unica instancia acessivel
 pelo método estatico getInstance().
- Assim, usei para garantir que a fila de reservas seja unica para ser usada
onde fosse preciso, pois evita incosistencias ao manipular.  */


export class FilaReserva {
    constructor() {
        if (FilaReserva.instance) {
            return FilaReserva.instance;
        }
        this.reservas = [];
        FilaReserva.instance = this;
    }

    adicionarReserva(reserva) {
        this.reservas.push(reserva);
        console.log(`Reserva adicionada na fila: ${reserva.sala.getDescricao()} - ${reserva.usuario.nome}`);
    }

    adicionarNoInicio(reserva) {
        this.reservas.unshift(reserva);
        console.log(`Reserva adicionada no início da fila: ${reserva.sala.getDescricao()} - ${reserva.usuario.nome}`);
    }

    removerReserva(index) {
        if (index >= 0 && index < this.reservas.length) {
            const removida = this.reservas.splice(index, 1)[0];
            console.log(`Reserva removida: ${removida.sala.getDescricao()} - ${removida.usuario.nome}`);
        } else {
            console.log("Índice inválido para exclusão.");
        }
    }

    getReservas() {
        return this.reservas;
    }
    
    static getInstance() {
        if (!FilaReserva.instance) {
            FilaReserva.instance = new FilaReserva();
        }
        return FilaReserva.instance;
    }
}
