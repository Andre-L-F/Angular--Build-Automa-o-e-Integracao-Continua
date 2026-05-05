import { Component } from '@angular/core';
import { TarefaService } from '../../services/tarefa.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.html'
})
export class DashboardComponent {

  constructor(public service: TarefaService) {}

  get total() {
    return this.service.listar().length;
  }

  get pendentes() {
    return this.service.listar().filter(t => !t.concluida).length;
  }

  get concluidas() {
    return this.service.listar().filter(t => t.concluida).length;
  }
}