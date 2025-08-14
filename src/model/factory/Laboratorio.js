import { Sala } from '../entidades/Sala.js';

/* - Subclasse da SalaFactory*/

export class Laboratorio extends Sala {
    constructor (tipo) {
        super(tipo);
    }
}