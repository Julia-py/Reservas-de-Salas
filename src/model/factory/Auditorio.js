import { Sala } from '../entidades/Sala.js';

/* - Subclasse da SalaFactory*/

export class Auditorio extends Sala {
    constructor(tipo) {
        super (tipo);
    }
}