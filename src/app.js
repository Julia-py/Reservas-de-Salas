import { ReservaViewModel } from './viewmodel/ReservaViewModel.js';
import { ReservaView } from './view/ReservaView.js';

document.addEventListener('DOMContentLoaded', () => {
  const reservaVM = new ReservaViewModel();
  const reservaView = new ReservaView(reservaVM);

  // Apenas para testar se o container do admin está acessível
  const adminContainer = document.getElementById("admin-reservas-container");
  adminContainer.innerHTML = "<p>Carregou certinho!</p>";

  // Inicializa a interface mostrando reservas atuais (se houver)
  reservaView.update(reservaVM.getFilaReservas());
});
