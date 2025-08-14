// MainTerminal.js
import readline from 'readline';
import { ReservaViewModel } from './viewmodel/ReservaViewModel.js';
import { Usuario } from './model/entidades/Usuario.js';
import { Reserva } from './model/entidades/Reserva.js';
import { SalaFactory } from './model/factory/SalaFactory.js';
import { ReservaObserver } from './model/observer/ReservaObserver.js';
import { ReservaPrioridade } from './model/strategy/ReservaPrioridade.js';
import { ReservaAprovacao } from './model/strategy/ReservaAprovacao.js';

//falta implementar o decorator
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

const viewModel = new ReservaViewModel();
const salaFactory = new SalaFactory();

function exibirMenu() {
  console.log('\n===== Sistema de Reservas de Salas =====');
  console.log('1. Criar Reserva');
  console.log('2. Aprovar Reserva');
  console.log('3. Sair');
  rl.question('Escolha uma opção: ', (opcao) => {
    switch (opcao) {
      case '1': criarReserva(); break;
      case '2': console.log("Função aprovar..."); exibirMenu(); break;
      case '3': rl.close(); break;
      default: console.log('Opção inválida!'); exibirMenu();
    }
  });


// Função para criar uma nova reserva
function criarReserva() {
  rl.question('Nome do usuário: ', (nome) => {
    rl.question('Tipo de usuário (aluno/professor): ', (tipo) => {
      rl.question('Tipo de sala (auditorio/laboratorio/sala de aula): ', (tipoSala) => {
        rl.question('Data (DD/MM): ', (data) => {
          rl.question('Período (manhã/tarde/noite): ', (periodo) => {
            try {
              const usuario = new Usuario(nome, tipo.toLowerCase());
              const sala = salaFactory.criarSala(tipoSala.toLowerCase());

              // Cria a reserva pelo ViewModel (estratégia aplicada internamente)
              viewModel.criarReserva(usuario, sala, periodo, data);

              console.log(`Reserva criada com sucesso para ${nome} na ${sala.getDescricao()}`);
            } catch (error) {
              console.error(`Erro ao criar reserva: ${error.message}`);
            }

            exibirMenu();
          });
        });
      });
    });
  });
}
}


