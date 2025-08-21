import { Reserva } from '../model/entidades/Reserva.js';
import { ReservaPrioridade } from '../model/strategy/ReservaPrioridade.js';
import { ReservaStrategy } from '../model/strategy/ReservaStrategy.js';
import { ReservaAprovacao } from '../model/strategy/ReservaAprovacao.js';
import { FilaReserva } from '../model/singleton/FilaReserva.js';
import { ReservaView } from '../view/ReservaView.js';


export class ReservaViewModel {
    constructor() {
        this.observers = [];
        
    }

    adicionarObserver(observer) {
        this.observers.push(observer);
    }

    notificarObservers() {
        const fila = FilaReserva.getInstance();
        const reservas = fila.getReservas();
        this.observers.forEach(obs => obs.update(reservas));
    }

    criarReserva(usuario, sala, periodo, data) {
        const reserva = new Reserva(usuario, sala, periodo, data);
        const fila = FilaReserva.getInstance();
        


        // Estratégia: professores têm prioridade
        let strategy;
        if (usuario.tipo.toLowerCase() === 'professor') {
            strategy = new ReservaPrioridade();
        } else {
            strategy = new ReservaAprovacao();
        }

        //chama apnas 'reservar' da strategy
        strategy.reservar(reserva, fila);
        this.notificarObservers();
    }

   
    aprovarReserva(index) {
        const fila = FilaReserva.getInstance();
        const reservas = fila.getReservas();
        if (reservas[index]) {
            reservas[index].aprovar();
            this.notificarObservers();
        }
    }

    
    cancelarReserva(index) {
        const fila = FilaReserva.getInstance();
        const reservas = fila.getReservas();
        if (reservas[index]) {
            reservas[index].reprovar();
            this.notificarObservers();
        }
    }
    

    listarReservas () {
        const fila = FilaReserva.getInstance();
        return fila.getReservas().map((r, i) => 
            `${i + 1}. ${r.usuario.nome} - ${r.sala.getDescricao()} - ${r.estado.constructor.name.replace('Reserva',' ')}`
        ); 
            
    }

    getFilaReservas() {
        return FilaReserva.getInstance().getReservas();
    }

}   

