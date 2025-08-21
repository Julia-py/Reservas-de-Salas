/* Escolhi o padrão Strategy, para lidar com as formas de reservas,
criando uma interface "ReservaStrategy" e estrategias concretas 
"ReservaPrioridade e ReservaAprovação" parar permitir alterar o comportamento
de inserção na fila de reservas, que aplica um comportamento diferente para
professores e alunos. */
export class ReservaStrategy {
    reservar(reserva) {
        throw new Error("Método reservar deve ser implementado pelas subclasses");
    }
}