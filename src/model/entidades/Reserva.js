import {ReservaPendente} from '../state/ReservaPendente.js';
/* - Aqui fiz para ser as reservas, quem vai fazer, o horario, o dia,
o periodo, status, data.*/


export class Reserva {
    constructor(usuario, sala, periodo,data) {
        this.usuario = usuario;
        this.sala = sala;
        this.periodo = periodo;
        this.data = data;
        this.status = 'pendente'; 
        this.estado = new ReservaPendente(this); 
        this.observers = []; //Padrão Observe
    }

    setEstado(novoEstado) {
        this.estado = novoEstado;
        this.notificarObservers();
    }

    aprovar() {
        this.estado.aprovar(this);
    }

    reprovar() {
        this.estado.cancelar(this);
    }

    adicionarObserver(observer) {
        this.observers.push(observer);
    }

    notificarObservers() {
        this.observers.forEach(obs => obs.update(this));
    }

    
}


    