import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ToastController } from '@ionic/angular';
import { DataService, Usuario } from '../services/data.service';

@Component({
  selector: 'app-cadastro-usuario',
  templateUrl: './cadastro-usuario.page.html',
  styleUrls: ['./cadastro-usuario.page.scss'],
  standalone: false,
})
export class CadastroUsuarioPage implements OnInit {
  nome: string = '';
  usuario: string = '';
  senha: string = '';

  constructor(
    private router: Router,
    private dataService: DataService,
    private toastCtrl: ToastController
  ) { }

  ngOnInit() {
  }

  get usuarios() {
    return this.dataService.usuarios;
  }

  async salvar() {
    if (this.nome && this.usuario && this.senha) {
      const novoUsuario: Usuario = {
        nome: this.nome,
        usuario: this.usuario,
        senha: this.senha
      };

      this.dataService.adicionar(this.dataService.usuarios, novoUsuario);
      this.limparCampos();
      await this.showToast('Usuário cadastrado com sucesso!');
    }
  }

  async excluir(index: number) {
    this.dataService.remover(this.dataService.usuarios, index);
    await this.showToast('Usuário removido!');
  }

  limparCampos() {
    this.nome = '';
    this.usuario = '';
    this.senha = '';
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
