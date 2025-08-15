import { ReservaViewModel } from './viewmodel/ReservaViewModel.js';
import { ReservaView } from './view/ReservaView.js';
import { Usuario } from './model/entidades/Usuario.js';
import { SalaFactory } from './model/factory/SalaFactory.js';

const viewModel = new ReservaViewModel();
const salaFactory = new SalaFactory();

// Conectar View ao ViewModel
new ReservaView(viewModel, salaFactory, Usuario);
