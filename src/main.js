import readline from 'readline';
import { ReservaViewModel } from './viewmodel/ReservaViewModel.js';
import { ReservaView } from './view/ReservaView.js';
import { SalaFactory } from './model/factory/SalaFactory.js';
import { Usuario } from './model/entidades/Usuario.js';

// Instâncias
const viewModel = new ReservaViewModel();
const salaFactory = new SalaFactory();

// Terminal
const rl = readline.createInterface({ input: process.stdin, output: process.stdout });

function exibirMenu() {
    console.log('\n===== Sistema de Reservas de Salas =====');
    console.log('1. Criar Reserva');
    console.log('2. Aprovar Reserva');
    console.log('3. Cancelar Reserva');
    console.log('4. Listar Reservas');
    console.log('5. Sair');

    rl.question('Escolha uma opção: ', opcao => {
        switch (opcao) {
            case '1': criarReservaTerminal(); break;
            case '2': aprovarReservaTerminal(); break;
            case '3': cancelarReservaTerminal(); break;
            case '4': listarReservasTerminal(); break;
            case '5': rl.close(); break;
            default: console.log('Opção inválida'); exibirMenu();
        }
    });
}

// Funções do terminal
function criarReservaTerminal() {
    rl.question('Nome: ', nome => {
        rl.question('Tipo (aluno/professor): ', tipo => {
            rl.question('Tipo de sala (Laboratorio, Sala de Aula, Auditorio): ', salaTipo => {
                rl.question('Período (Manhã, Tarde, Noite): ', periodo => {
                    rl.question('Data (00/00/0000): ', data => {
                        const usuario = new Usuario(nome, tipo);
                        const sala = salaFactory.criarSala(salaTipo);
                        viewModel.criarReserva(usuario, sala, periodo, data);
                        exibirMenu();
                    });
                });
            });
        });
    });
}

function aprovarReservaTerminal() {
    rl.question('Index da reserva: ', i => {
        viewModel.aprovarReserva(parseInt(i)-1);
        exibirMenu();
    });
}

function cancelarReservaTerminal() {
    rl.question('Index da reserva: ', i => {
        viewModel.cancelarReserva(parseInt(i)-1);
        exibirMenu();
    });
}

function listarReservasTerminal() {
    console.log('======== Reservas ========')
    console.log(viewModel.listarReservas().join('\n'));
    exibirMenu();
}


// Iniciar terminal
exibirMenu();

