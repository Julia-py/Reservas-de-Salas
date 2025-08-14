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