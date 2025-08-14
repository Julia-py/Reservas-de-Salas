import { Sala } from '../entidades/Sala.js';
/* - Subclasse da SalaFactory*/
export class SalaAula extends Sala {
    constructor (tipo) {
        super (tipo);
    }
}