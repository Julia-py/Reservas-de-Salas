# Sistema de Reservas de Salas

Este projeto implementa um sistema de reservas de salas utilizando diversos padrões de projeto em JavaScript e TypeScript.

## Padrões de Projeto Implementados

1. **Singleton**: Implementado na classe `FilaReserva` para garantir uma única instância da fila de reservas.
2. **Factory**: Implementado na classe `SalaFactory` para criar diferentes tipos de salas.
3. **Observer**: Implementado nas classes `Observe` e `ReservaObserver` para notificar sobre mudanças de estado nas reservas.
4. **State**: Implementado nas classes `ReservaState`, `ReservaPendente`, `ReservaAprovada`e `ReservaCancelada` e para gerenciar os diferentes estados de uma reserva.
5. **Strategy**: Implementado nas classes `ReservaStrategy`, `ReservaAprovacao` e `ReservaPrioridade` para definir diferentes estratégias de reserva.
6. **Decorator**: Implementado para adicionar recursos adicionais às salas.

## Estrutura do Projeto

```
src/
├── app.js                 # Ponto de entrada da aplicação
├── index.html             # Página HTML básica
├── style.css              # Estilos CSS
├── model/                 # Modelos e implementações dos padrões
│   ├── decorator/         # Implementação do padrão Decorator
│   ├── entidades/         # Entidades básicas (Sala, Reserva, Usuario)
│   │   ├── ISala.js       # Interface JavaScript para Sala
│   │   ├── ISala.ts       # Interface TypeScript para Sala
│   │   ├── Sala.js        # Implementação JavaScript de Sala
│   │   └── Sala.ts        # Implementação TypeScript de Sala
│   ├── factory/           # Implementação do padrão Factory
│   │   ├── ISalaFactory.js # Interface JavaScript para SalaFactory
│   │   ├── ISalaFactory.ts # Interface TypeScript para SalaFactory
│   │   ├── SalaFactory.js  # Implementação JavaScript de SalaFactory
│   │   └── SalaFactory.ts  # Implementação TypeScript de SalaFactory
│   ├── observer/          # Implementação do padrão Observer
│   ├── singleton/         # Implementação do padrão Singleton
│   ├── state/             # Implementação do padrão State
│   └── strategy/          # Implementação do padrão Strategy
├── view/                  # Visualizações
└── viewmodel/             # ViewModels (MVVM)
    └── ReservaViewModel.js # ViewModel para Reservas
```

## Arquivos JavaScript

Este projeto contém arquivos JavaScript (`.js`). Os arquivos são os originais do projeto e contêm definições de tipos e interfaces. 

## Como Executar

1. Certifique-se de ter o Node.js instalado (versão 14 ou superior)
2. Clone este repositório
3. Execute os seguintes comandos:

```bash
cd "Reservas de Salas"
npm start
```

## Funcionalidades

- Criar reservas de salas
- Aprovar reservas
- Cancelar reservas
- Listar reservas pendentes

## Regras de Negócio

- Professores têm prioridade sobre alunos nas reservas
- Reservas podem estar em diferentes estados: pendente, aprovada, cancelada ou concluída