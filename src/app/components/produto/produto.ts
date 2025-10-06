import { Component } from '@angular/core';

interface Produtos {
  id: number;
  nome: string;
  preco: number;
  descricao: string;
  emEstoque: boolean;
}
@Component({
  selector: 'app-produto',
  standalone: false,
  templateUrl: './produto.html',
  styleUrl: './produto.css'
})
export class Produto {
  produtos: Produtos[] = [
    { id: 1, nome: 'Notebook', preco: 3500.00, descricao: 'Notebook Dell', emEstoque: true },
    { id: 2, nome: 'Mouse', preco: 89.90, descricao: 'Mouse sem fio Logitech', emEstoque: true },
    { id: 3, nome: 'Teclado', preco: 350.00, descricao: 'Teclado mecânico RGB', emEstoque: false },
    { id: 4, nome: 'Monitor', preco: 899.00, descricao: 'Monitor LG 24 polegadas', emEstoque: true }
  ];
}
