export class ReservaView {
    constructor(viewModel) {
        this.viewModel = viewModel;

        // Referências aos elementos HTML
        this.form = document.getElementById('reserva-form');
        this.nomeInput = document.getElementById('usuario-nome');
        this.tipoInput = document.getElementById('usuario-tipo');
        this.salaInput = document.getElementById('tipo-sala');
        this.periodoInput = document.getElementById('periodo');
        this.dataInput = document.getElementById('data');
        this.reservasContainer = document.getElementById('reservas-container');

        // Ligar eventos
        this.form.addEventListener('submit', (e) => {
            e.preventDefault();
            this.criarReserva();
        });

        // Atualizar lista inicial
        this.viewModel.subscribe(() => this.renderReservas());
    }

    criarReserva() {
        const dados = {
            nome: this.nomeInput.value,
            tipoUsuario: this.tipoInput.value,
            tipoSala: this.salaInput.value,
            periodo: this.periodoInput.value,
            data: this.dataInput.value,
            estrategia: this.estrategiaInput.value
        };

        try {
            this.viewModel.criarReserva(dados);
            this.form.reset();
        } catch (error) {
            alert(`Erro: ${error.message}`);
        }
    }

    renderReservas() {
        this.reservasContainer.innerHTML = ''; // limpa lista

        const reservas = this.viewModel.getReservas();
        reservas.forEach(r => {
            const card = document.createElement('div');
            card.classList.add('reserva-card');

            card.innerHTML = `
                <strong>Usuário:</strong> ${r.usuario.nome} (${r.usuario.tipo})<br>
                <strong>Sala:</strong> ${r.sala.getDescricao()}<br>
                <strong>Período:</strong> ${r.periodo}<br>
                <strong>Data:</strong> ${r.data}<br>
                <strong>Status:</strong> ${r.estado.constructor.name.replace('Reserva','')}
            `;

            this.reservasContainer.appendChild(card);
        });
    }
}
