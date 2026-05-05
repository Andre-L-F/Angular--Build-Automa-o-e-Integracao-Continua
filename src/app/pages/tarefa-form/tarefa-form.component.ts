import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-tarefa-form',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './tarefa-form.html',
  styleUrls: ['./tarefa-form.css'],
})
export class TarefaFormComponent {

  tarefa = {
    titulo: '',
    descricao: '',
    categoria: 'Trabalho',
    prioridade: 'Média',
    concluida: false
  };

  salvar() {
    console.log('Tarefa salva:', this.tarefa);
  }
}