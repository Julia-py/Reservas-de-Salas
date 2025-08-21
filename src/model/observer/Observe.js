/*Padrão Observer 
- Coloquei para atualizar a interface sempre que a lista de reservas
mudar. No ReservaViewModel mantém uma lista de observers e os notifica
sempre que houver alterações e manter tudo sicronizado.
- Em Reseva, cada "reserva" tem sua propria lista de observers idividual. */


export class Observe {
    constructor() {
        this.observers = [];
    }

    adicionarObserver(observer) {
        this.observers.push(observer);
    }

    removerObserver(observer) {
        this.observers = this.observers.filter(o => o !== observer);
    }

    notificar(evento, dados) {
        this.observers.forEach(observer => observer.update(evento, dados));
    }
}