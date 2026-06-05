import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ToastController } from '@ionic/angular';
import { DataService, Cliente } from '../services/data.service';

@Component({
  selector: 'app-cadastro-cliente',
  templateUrl: './cadastro-cliente.page.html',
  styleUrls: ['./cadastro-cliente.page.scss'],
  standalone: false,
})
export class CadastroClientePage implements OnInit {
  nome: string = '';
  cpf: string = '';
  telefone: string = '';

  constructor(
    private router: Router,
    private dataService: DataService,
    private toastCtrl: ToastController
  ) { }

  ngOnInit() {
  }

  get clientes() {
    return this.dataService.clientes;
  }

  async salvar() {
    if (this.nome && this.cpf && this.telefone) {
      const novoCliente: Cliente = {
        nome: this.nome,
        cpf: this.cpf,
        telefone: this.telefone
      };

      this.dataService.adicionar(this.dataService.clientes, novoCliente);
      this.limparCampos();
      await this.showToast('Cliente cadastrado com sucesso!');
    }
  }

  async excluir(index: number) {
    this.dataService.remover(this.dataService.clientes, index);
    await this.showToast('Cliente removido!');
  }

  limparCampos() {
    this.nome = '';
    this.cpf = '';
    this.telefone = '';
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
