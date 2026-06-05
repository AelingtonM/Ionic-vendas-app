import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ToastController } from '@ionic/angular';
import { DataService, ContaReceber } from '../services/data.service';

@Component({
  selector: 'app-receber',
  templateUrl: './receber.page.html',
  styleUrls: ['./receber.page.scss'],
  standalone: false,
})
export class ReceberPage implements OnInit {
  cliente: string = '';
  descricao: string = '';
  valor: number | null = null;
  vencimento: string = '';
  status: 'Pendente' | 'Pago' = 'Pendente';

  constructor(
    private router: Router,
    private dataService: DataService,
    private toastCtrl: ToastController
  ) { }

  ngOnInit() {
  }

  get contas() {
    return this.dataService.contas;
  }

  async salvar() {
    if (this.cliente && this.descricao && this.valor !== null && this.vencimento) {
      const novaConta: ContaReceber = {
        cliente: this.cliente,
        descricao: this.descricao,
        valor: this.valor!,
        vencimento: this.vencimento,
        status: this.status
      };

      this.dataService.adicionar(this.dataService.contas, novaConta);
      this.limparCampos();
      await this.showToast('Conta lançada com sucesso!');
    }
  }

  async excluir(index: number) {
    this.dataService.remover(this.dataService.contas, index);
    await this.showToast('Conta removida!');
  }

  limparCampos() {
    this.cliente = '';
    this.descricao = '';
    this.valor = null;
    this.vencimento = '';
    this.status = 'Pendente';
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
