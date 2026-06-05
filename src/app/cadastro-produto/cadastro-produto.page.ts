import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ToastController } from '@ionic/angular';
import { DataService, Produto } from '../services/data.service';

@Component({
  selector: 'app-cadastro-produto',
  templateUrl: './cadastro-produto.page.html',
  styleUrls: ['./cadastro-produto.page.scss'],
  standalone: false,
})
export class CadastroProdutoPage implements OnInit {
  nome: string = '';
  preco: number | null = null;
  quantidade: number | null = null;

  constructor(
    private router: Router,
    private dataService: DataService,
    private toastCtrl: ToastController
  ) { }

  ngOnInit() {
  }

  get produtos() {
    return this.dataService.produtos;
  }

  async salvar() {
    if (this.nome && this.preco !== null && this.quantidade !== null) {
      const novoProduto: Produto = {
        nome: this.nome,
        preco: this.preco!,
        quantidade: this.quantidade!
      };

      this.dataService.adicionar(this.dataService.produtos, novoProduto);
      this.limparCampos();
      await this.showToast('Produto cadastrado com sucesso!');
    }
  }

  async excluir(index: number) {
    this.dataService.remover(this.dataService.produtos, index);
    await this.showToast('Produto removido!');
  }

  limparCampos() {
    this.nome = '';
    this.preco = null;
    this.quantidade = null;
  }

  voltar() {
    this.router.navigate(['/menu']);
  }

  async showToast(msg: string) {
    const toast = await this.toastCtrl.create({
      message: msg,
      duration: 2000,
      position: 'bottom',
      color: 'dark'
    });
    await toast.present();
  }
}
