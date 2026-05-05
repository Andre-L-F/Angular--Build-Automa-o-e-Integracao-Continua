export interface Tarefa {
  id: number;
  titulo: string;
  descricao: string;
  categoria: 'Trabalho' | 'Pessoal' | 'Estudos' | 'Outros';
  prioridade: 'Alta' | 'Média' | 'Baixa';
  concluida: boolean;
  dataCriacao: Date;
  dataConclusao?: Date;
}