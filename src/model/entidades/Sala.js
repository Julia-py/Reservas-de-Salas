/* - Classe generica para as opções de salas*/
export class Sala {
    constructor(tipo) {
        this.tipo = tipo;
    }

    getDescricao() {
        return ` ${this.tipo} `;
    }
}