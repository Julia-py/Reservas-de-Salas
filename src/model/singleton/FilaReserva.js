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

    processarFila() {
        console.log("Processando fila de reservas...");
        while (this.reservas.length > 0) {
            const r = this.reservas.shift();
            r.aprovar(); 
            console.log(`Reserva aprovada: ${r.sala.getDescricao()} - ${r.usuario.nome}`);
        }
    }

    
    static getInstance() {
        if (!FilaReserva.instance) {
            FilaReserva.instance = new FilaReserva();
        }
        return FilaReserva.instance;
    }
}
