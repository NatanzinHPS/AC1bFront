import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Produto } from '../produto/produto';

interface Produtos {
  id: number;
  nome: string;
  preco: number;
  descricao: string;
  emEstoque: boolean;
}

@Component({
  selector: 'app-produto-detalhe',
  standalone: false,
  templateUrl: './produto-detalhe.html',
  styleUrl: './produto-detalhe.css'
})

export class ProdutoDetalhe implements OnInit {
  produto: Produtos | undefined;
  
  produtos: Produtos[] = [
    { id: 1, nome: 'Notebook', preco: 3500.00, descricao: 'Notebook Dell', emEstoque: true },
    { id: 2, nome: 'Mouse', preco: 89.90, descricao: 'Mouse sem fio Logitech', emEstoque: true },
    { id: 3, nome: 'Teclado', preco: 350.00, descricao: 'Teclado mecânico RGB', emEstoque: false },
    { id: 4, nome: 'Monitor', preco: 899.00, descricao: 'Monitor LG 24 polegadas', emEstoque: true }
  ];

  constructor(private route: ActivatedRoute) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.produto = this.produtos.find(p => p.id === id);
  }
}

