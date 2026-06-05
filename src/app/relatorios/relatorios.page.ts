import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { DataService } from '../services/data.service';

@Component({
  selector: 'app-relatorios',
  templateUrl: './relatorios.page.html',
  styleUrls: ['./relatorios.page.scss'],
  standalone: false,
})
export class RelatoriosPage implements OnInit {
  constructor(
    private router: Router,
    private dataService: DataService
  ) { }

  ngOnInit() {
  }

  get totalProdutos() { return this.dataService.getTotalProdutos(); }
  get totalClientes() { return this.dataService.getTotalClientes(); }
  get totalVendas() { return this.dataService.getTotalVendas(); }
  get totalReceber() { return this.dataService.getTotalReceber(); }

  voltar() {
    this.router.navigate(['/menu']);
  }
}
