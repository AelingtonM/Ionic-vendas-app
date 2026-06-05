import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ToastController } from '@ionic/angular';
import { DataService, Venda } from '../services/data.service';

@Component({
  selector: 'app-venda',
  templateUrl: './venda.page.html',
  styleUrls: ['./venda.page.scss'],
  standalone: false,
})
export class VendaPage implements OnInit {
  cliente: string = '';
  produto: string = '';
  quantidade: number | null = null;
  valor: number | null = null;
  totalVenda: number = 0;

  constructor(
    private router: Router,
    private dataService: DataService,
    private toastCtrl: ToastController
  ) { }

  ngOnInit() {
  }

  get vendas() {
    return this.dataService.vendas;
  }

  calcularTotal() {
    if (this.quantidade !== null && this.valor !== null) {
      this.totalVenda = this.quantidade * this.valor;
    } else {
      this.totalVenda = 0;
    }
  }

  async salvar() {
    if (this.cliente && this.produto && this.quantidade !== null && this.valor !== null) {
      const novaVenda: Venda = {
        cliente: this.cliente,
        produto: this.produto,
        quantidade: this.quantidade!,
        valorUnitario: this.valor!,
        valorTotal: this.quantidade * this.valor
      };

      this.dataService.adicionar(this.dataService.vendas, novaVenda);
      this.limparCampos();
      await this.showToast('Venda registrada com sucesso!');
    }
  }

  async excluir(index: number) {
    this.dataService.remover(this.dataService.vendas, index);
    await this.showToast('Venda removida!');
  }

  limparCampos() {
    this.cliente = '';
    this.produto = '';
    this.quantidade = null;
    this.valor = null;
    this.totalVenda = 0;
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
