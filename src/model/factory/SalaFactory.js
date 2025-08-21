/* - Padrão Factory
- Usei para criar os tipos de salas "sala de aula,auditorio,laboratorio" 
com "Sala factory e ISalaFactory(interface) para fabricar as salas
assim centraliza a criacão os objetos, assim, não precisa criar varios 
espalhados pelo sistema. */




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