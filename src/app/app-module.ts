import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Home } from './components/home/home';
import { Produto } from './components/produto/produto';
import { ProdutoDetalhe } from './components/produto-detalhe/produto-detalhe';
import { Sobre } from './components/sobre/sobre';

@NgModule({
  declarations: [
    App,
    Home,
    Produto,
    ProdutoDetalhe,
    Sobre
  ],
  imports: [
    BrowserModule,
    AppRoutingModule
  ],
  providers: [
    provideBrowserGlobalErrorListeners()
  ],
  bootstrap: [App]
})
export class AppModule { }
