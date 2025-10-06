import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Home } from './components/home/home';
import { Produto } from './components/produto/produto';
import { ProdutoDetalhe } from './components/produto-detalhe/produto-detalhe';
import { Sobre } from './components/sobre/sobre';

const routes: Routes = [
  { path: '', redirectTo: '/home', pathMatch: 'full' },
  { path: 'home', component: Home },
  { path: 'produtos', component: Produto },
  { path: 'produto-detalhe/:id', component: ProdutoDetalhe },
  { path: 'sobre', component: Sobre }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
