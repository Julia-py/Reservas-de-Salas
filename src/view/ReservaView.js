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

        // Eventos do formulário
        this.form.addEventListener('submit', (e) => {
            e.preventDefault();
            this.criarReserva();
        });

        // Observador para atualizar a interface
        this.viewModel.adicionarObserver(this);
    }

    criarReserva() {
        const nome = this.nomeInput.value;
        const tipoUsuario = this.tipoInput.value;
        const tipoSala = this.salaInput.value;
        const periodo = this.periodoInput.value;
        const data = this.dataInput.value;

        try {
            this.viewModel.criarReserva({ nome, tipo: tipoUsuario }, { getDescricao: () => tipoSala }, periodo, data);
            this.form.reset();
        } catch (error) {
            alert(`Erro: ${error.message}`);
        }
    }

    update(reservas) {
        this.renderReservas(reservas);
    }

    renderReservas(reservas) {
        this.reservasContainer.innerHTML = '';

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
