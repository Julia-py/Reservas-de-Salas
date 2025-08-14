import { Observe } from './Observe.js';

export class ReservaObserver extends Observe {
    constructor(nome = 'Sistema') {
        super();
        this.nome = nome;
    }

    update(evento, dados) {
        console.log(`[${this.nome}] Notificação recebida: ${evento}`);
        if (dados)
            console.log("Detalhes: ", dados);
    }
}