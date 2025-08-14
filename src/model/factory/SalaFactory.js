import { ISalaFactory } from './ISalaFactory.js';
import { SalaAula } from './SalaAula.js';
import { Auditorio } from './Auditorio.js';
import { Laboratorio } from './Laboratorio.js';

export class SalaFactory extends ISalaFactory {
    criarSala(tipo) {
        switch (tipo.toLowerCase()) {
            case "sala de aula":
                return new SalaAula(tipo);
            case "auditorio":
                return new Auditorio(tipo);
            case "laboratorio":
                return new Laboratorio(tipo);
            default:
                throw new Error(`Tipo de sala '${tipo}' não reconhecido.`);
        }
    }
}