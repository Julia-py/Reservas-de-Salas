import { Reserva } from '../model/entidades/Reserva.js';

import { ReservaPrioridade } from '../model/strategy/ReservaPrioridade.js';
import { ReservaStrategy } from '../model/strategy/ReservaStrategy.js';

import { FilaReserva } from '../model/singleton/FilaReserva.js';


export class ReservaViewModel {
    constructor() {
        this.reservas = [];
        this.observers = [];
    }

    adicionarObserver(observer) {
        this.observers.push(observer);
    }

    notificarObservers() {
        this.observers.forEach(obs => obs.update(this.reservas));
    }

    criarReserva(usuario, sala, periodo, data) {
        const reserva = new Reserva(usuario, sala, periodo, data);

        // Estratégia: professores têm prioridade
        let strategy;
        if (usuario.tipo === 'professor') {
            strategy = new ReservaPrioridade();
            strategy.adicionarComPrioridade(FilaReservas, reserva);
        } else {
            strategy = new ReservaStrategy();
            strategy.adicionarNaFila(FilaReservas, reserva);
        }

        this.reservas.push(reserva);
        this.notificarObservers();
    }

    aprovarReserva(index) {
        const reserva = this.reservas[index];
        if (reserva) {
            reserva.aprovar();
            this.notificarObservers();
        }
    }

    cancelarReserva(index) {
        const reserva = this.reservas[index];
        if (reserva) {
            reserva.cancelar();
            this.notificarObservers();
        }
    }

    processarFila() {
        FilaReserva.processarFila();
        this.notificarObservers();
    }

    listarReservas() {
        return this.reservas.map((r, i) => 
            `${i + 1}. ${r.usuario.nome} - ${r.sala.getDescricao()} - ${r.status}`
        );
    }
}
