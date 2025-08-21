# Sistema de Reservas de Salas

Este projeto implementa um sistema de reservas de salas utilizando diversos padrões de projeto em JavaScript.

## Padrões de Projeto Implementados

1. **Singleton**: Implementado na classe `FilaReserva` para garantir uma única instância da fila de reservas.
2. **Factory**: Implementado na classe `SalaFactory` para criar diferentes tipos de salas.
3. **Observer**: Implementado nas classes `Observe` e `ReservaObserver` para notificar sobre mudanças de estado nas reservas.
4. **State**: Implementado nas classes `ReservaState`, `ReservaPendente`, `ReservaAprovada`e`ReservaCancelada` para gerenciar os diferentes estados de uma reserva.
5. **Strategy**: Implementado nas classes `ReservaStrategy`, `ReservaAprovacao` e `ReservaPrioridade` para definir diferentes estratégias de reserva.


## Estrutura do Projeto

```
src/
├── app.js                      # Ponto de entrada da aplicação para a interface HTML
├── main.js                     # Página principal para executar o sistema via terminal
├── index.html                  # Página HTML básica da interface
├── style.css                   # Estilos CSS para a interface
├── model/                      #  Contém os modelos e implementações dos padrões de projeto
│   ├── entidades/              # Entidades básicas (Sala, Reserva, Usuario)
│   │   ├── ISala.js            # Interface para Sala
│   │   ├── Sala.js             # Interface TypeScript para Sala
│   │   ├── Reserva.js          # Implementação de reservas (Observer + State)
│   │   └── Usuario.js          # Implementação de usuários
│   ├── factory/                # Implementação do padrão Factory
│   │   ├── ISalaFactory.js     # Interface para a fábrica de salas
│   │   ├── SalaFactory.js      # Fabrica factory
│   │   ├── Laboratorio.js      # Sala do tipo laboratório
│   │   ├── SalaAula.js         # Sala de aula
│   │   └── Auditorio.js        # Auditório                
│   ├── observer/               # Implementação do padrão Observer
│   │   ├── Observe.js          # Classe base de observador
│   │   └── ReservaObserver.js  # Observer específico para reservas
│   ├── singleton/              # Implementação do padrão Singleton
│   │   └── FilaReserva.js      # Gerencia a fila global de reservas
│   ├── state/                  # Implementação do padrão State
│   │   ├── ReservaAprovada.js  # Estado "Aprovada" de uma reserva
│   │   ├── ReservaCancelada.js # Estado "Cancelada" de uma reserva
│   │   ├── ReservaPendente.js   # Estado inicial "Pendente" 
│   │   └── ReservaState.js     # Interface base para estados
│   └── strategy/               # Implementação do padrão Strategy
│   │   ├── ReservaAprovacao.js # Estratégia de aprovação automática
│   │   ├── ReservaPrioridade.js   # Estratégia para professores terem prioridade
│   │   └── ReservaStrategy.js     # Interface base de estratégia
├── view/                       # Visualizações
│   └── ReservaView.js     # Responsável por atualizar a interface e receber eventos do usuário
└── viewmodel/                  # ViewModels (MVVM)
    └── ReservaViewModel.js     # Intermediário entre View e Model, aplica as estratégias e notifica observers
```

## Arquivos JavaScript

Este projeto contém arquivos JavaScript (`.js`). Os arquivos são os originais do projeto e contêm definições de tipos e interfaces. 

## Como Executar

1. Certifique-se de ter o Node.js instalado (versão 14 ou superior)
2. Clone este repositório
3. Execute os seguintes comandos:

```bash
Projetos ADS\Reservas de Salas> 
node src/main.js
```

## Funcionalidades

- Criar reservas de salas
- Aprovar reservas
- Cancelar reservas
- Listar reservas 
- Sair

## Regras de Negócio

1.Tipos de Usuário

- O sistema possui dois tipos de usuários: Professor e Aluno.
- Professores têm prioridade na reserva de salas, podendo inserir reservas no início da fila.
- Alunos têm reservas adicionadas normalmente no final da fila.

2.Tipos de Sala

- Existem diferentes tipos de sala disponíveis: Sala de Aula, Laboratório e Auditório.
- As salas são criadas utilizando o padrão Factory, facilitando a manutenção e extensão.

3.Gerenciamento de Reservas

- Cada reserva possui os seguintes atributos:
- Usuário que está fazendo a reserva

4.Sala reservada

- Período da reserva (horário)
- Data da reserva

5.Estado da reserva (Pendente, Aprovada, Cancelada)

- As reservas iniciam no estado Pendente.

6.Estados da Reserva (Padrão State)

- Pendente: Reserva aguardando aprovação.
- Aprovada: Reserva confirmada.
- Cancelada: Reserva removida ou negada.

7.Fila de Reservas (Singleton)

- Todas as reservas são armazenadas em uma fila única (FilaReserva), garantindo consistência em todo o sistema.
- Professores têm prioridade e podem ser inseridos no início da fila.
- Alunos são adicionados no final da fila.

8.Processamento de Reservas

- O sistema permite processar a fila de reservas, aprovando as reservas pendentes.
- O processamento segue a ordem da fila, respeitando a prioridade dos professores.

9.Observadores (Observer)

- Qualquer alteração na lista de reservas ou no estado de uma reserva notifica automaticamente a interface ou outros sistemas observadores.
- Mantém a interface sincronizada sem necessidade de refresh manual.

10.Estratégias de Inserção (Strategy)

- ReservaPrioridade: Utilizada para reservas de professores, insere no início da fila.
- ReservaAprovacao: Utilizada para reservas de alunos, insere no final da fila.
- A estratégia permite trocar a lógica de inserção sem alterar o código do ViewModel.

11. Video de execução
- aplicações web
<video controls src="/Videos/Gravando 2025-08-20 211741.mp4" title="Title"></video>

- via terminal
<video controls src="/Videos/Gravação de Tela 2025-08-20 215541.mp4" title="Title"></video>

