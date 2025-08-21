export class ReservaView {
    constructor(viewModel) {
        this.viewModel = viewModel;

        // Elementos do formulário
        this.form = document.getElementById('reserva-form');
        this.nomeInput = document.getElementById('usuario-nome');
        this.tipoInput = document.getElementById('usuario-tipo');
        this.salaInput = document.getElementById('tipo-sala');
        this.periodoInput = document.getElementById('periodo');
        this.dataInput = document.getElementById('data');

        // Containers
        this.reservasContainer = document.getElementById('reservas-container');
        this.adminContainer = document.getElementById('admin-reservas-container');
        this.adminBox = document.querySelector('.admin-only');

        // Botão administrador
        this.btnAdmin = document.getElementById('btn-admin');
        this.isAdminActive = false; // começa sem botões

        this.btnAdmin.addEventListener('click', () => {
            this.isAdminActive = !this.isAdminActive;

            this.btnAdmin.textContent = this.isAdminActive 
                ? 'Ocultar Botões de Aprovação' 
                : 'Mostrar Botões de Aprovação';

            // sempre renderiza de novo a lista (com ou sem botões)
            this.renderAdminReservas(this.viewModel.getFilaReservas());
        });

        // Eventos do formulário
        this.form.addEventListener('submit', (e) => {
            e.preventDefault();
            this.criarReserva();
        });

        // Preview
        this.nomeInput.addEventListener("input", () => this.renderPreview());
        this.salaInput.addEventListener("change", () => this.renderPreview());

        // Observer
        this.viewModel.adicionarObserver(this);
    }

    criarReserva() {
        const nome = this.nomeInput.value;
        const tipoUsuario = this.tipoInput.value;
        const tipoSala = this.salaInput.value;
        const periodo = this.periodoInput.value;
        const data = this.dataInput.value;

        try {
            this.viewModel.criarReserva(
                { nome, tipo: tipoUsuario },
                { getDescricao: () => tipoSala },
                periodo,
                data
            );
            this.form.reset();
            this.renderPreview();
        } catch (error) {
            alert(`Erro: ${error.message}`);
        }
    }

    update(reservas) {
       this.renderReservas(reservas);
       this.renderAdminReservas(reservas);
    }

    renderReservas(reservas) {
        this.reservasContainer.innerHTML = '';
        if (reservas.length === 0) {
            this.reservasContainer.innerHTML = '<p>Nenhuma reserva ainda.</p>';
            return;
        }

        reservas.forEach((r) => {
            const card = document.createElement('div');
            card.classList.add('reserva-card');
            card.innerHTML = `
                <strong>Usuário:</strong> ${r.usuario.nome} (${r.usuario.tipo})<br>
                <strong>Sala:</strong> ${r.sala.getDescricao()}<br>
                <strong>Período:</strong> ${r.periodo}<br>
                <strong>Data:</strong> ${r.data}<br>
                <strong>Status:</strong> ${r.estado?.constructor.name.replace('Reserva','') || 'Pendente'}
            `;
            this.reservasContainer.appendChild(card);
        });
    }

    renderAdminReservas(reservas) {
        this.adminContainer.innerHTML = '';

        if (reservas.length === 0) {
            this.adminContainer.innerHTML = '<p>Nenhuma reserva ainda.</p>';
            return;
        }

        reservas.forEach((r, idx) => {
            const card = document.createElement('div');
            card.classList.add('reserva-card');

            // status formatado
            const status = r.estado?.constructor.name.replace('Reserva','') || 'Pendente';

            card.innerHTML = `
                <strong>Usuário:</strong> ${r.usuario.nome} (${r.usuario.tipo})<br>
                <strong>Sala:</strong> ${r.sala.getDescricao()}<br>
                <strong>Período:</strong> ${r.periodo}<br>
                <strong>Data:</strong> ${r.data}<br>
                <strong>Status:</strong> ${status}<br>
            `;

            // Só adiciona os botões se admin estiver ativo
            if (this.isAdminActive) {
                const btnAprovar = document.createElement('button');
                btnAprovar.textContent = "Aprovar";
                btnAprovar.classList.add("aprovar-btn");
                btnAprovar.onclick = () => this.viewModel.aprovarReserva(idx);

                const btnReprovar = document.createElement('button');
                btnReprovar.textContent = "Reprovar";
                btnReprovar.classList.add("reprovar-btn");
                btnReprovar.onclick = () => this.viewModel.cancelarReserva(idx);

                card.appendChild(btnAprovar);
                card.appendChild(btnReprovar);
            }

            this.adminContainer.appendChild(card);
        });
    }

    renderPreview() {
        const nome = this.nomeInput.value || "—";
        const sala = this.salaInput.value || "—";

        let preview = document.getElementById("preview-card");
        if (!preview) {
            preview = document.createElement("div");
            preview.id = "preview-card";
            preview.classList.add("reserva-card");
            this.reservasContainer.prepend(preview);
        }

        preview.innerHTML = `
            <em>Pré-visualização</em><br>
            <strong>Usuário:</strong> ${nome}<br>
            <strong>Sala:</strong> ${sala}
        `;
    }
}
