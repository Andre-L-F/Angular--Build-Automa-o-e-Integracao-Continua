import { Injectable } from '@angular/core';
import { Tarefa } from '../models/tarefa.model';

@Injectable({
  providedIn: 'root'
})
export class TarefaService {

  private tarefas: Tarefa[] = [
    {
      id: 1,
      titulo: "Estudar Angular",
      descricao: "Revisar Data Binding",
      categoria: "Estudos",
      prioridade: "Alta",
      concluida: false,
      dataCriacao: new Date("2024-04-20")
    },
    {
      id: 2,
      titulo: "Fazer compras",
      descricao: "Arroz, feijão, café",
      categoria: "Pessoal",
      prioridade: "Média",
      concluida: true,
      dataCriacao: new Date("2024-04-21"),
      dataConclusao: new Date("2024-04-22")
    }
  ];

  listar(): Tarefa[] {
    return this.tarefas;
  }

  adicionar(tarefa: Tarefa) {
    this.tarefas.push(tarefa);
  }

  atualizar(tarefa: Tarefa) {
    const index = this.tarefas.findIndex(t => t.id === tarefa.id);
    if (index !== -1) this.tarefas[index] = tarefa;
  }

  deletar(id: number) {
    this.tarefas = this.tarefas.filter(t => t.id !== id);
  }

  buscarPorId(id: number): Tarefa | undefined {
    return this.tarefas.find(t => t.id === id);
  }

  alternarConcluida(id: number) {
    const tarefa = this.tarefas.find(t => t.id === id);
    if (tarefa) {
      tarefa.concluida = !tarefa.concluida;
      tarefa.dataConclusao = tarefa.concluida ? new Date() : undefined;
    }
  }
}