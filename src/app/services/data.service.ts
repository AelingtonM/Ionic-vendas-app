import { Injectable } from '@angular/core';

export interface Usuario {
  nome: string;
  usuario: string;
  senha: string;
}

export interface Produto {
  nome: string;
  preco: number;
  quantidade: number;
}

export interface Cliente {
  nome: string;
  cpf: string;
  telefone: string;
}

export interface Venda {
  cliente: string;
  produto: string;
  quantidade: number;
  valorUnitario: number;
  valorTotal: number;
}

export interface ContaReceber {
  cliente: string;
  descricao: string;
  valor: number;
  vencimento: string;
  status: 'Pendente' | 'Pago';
}

@Injectable({
  providedIn: 'root'
})
export class DataService {
  public usuarios: Usuario[] = [];
  public produtos: Produto[] = [];
  public clientes: Cliente[] = [];
  public vendas: Venda[] = [];
  public contas: ContaReceber[] = [];

  constructor() {}

  // Métodos Genéricos de Manipulação
  adicionar<T>(lista: T[], item: T): void {
    lista.unshift(item);
  }

  remover<T>(lista: T[], index: number): void {
    lista.splice(index, 1);
  }

  // Métodos de Relatório
  getTotalProdutos() { return this.produtos.length; }
  getTotalClientes() { return this.clientes.length; }
  getTotalVendas() { return this.vendas.length; }
  getTotalReceber() {
    return this.contas.reduce((acc, curr) => acc + curr.valor, 0);
  }
}
