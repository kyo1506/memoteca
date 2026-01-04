import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { Pensamento } from '../pensamento';
import { PensamentoService } from '../pensamento.service';
import { PensamentoComponent } from '../pensamento/pensamento';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-listar-pensamento',
  imports: [PensamentoComponent, RouterModule],
  templateUrl: './listar-pensamento.html',
  styleUrl: './listar-pensamento.css',
})
export class ListarPensamento implements OnInit {
  listaPensamentos: Pensamento[] = [];

  constructor(
    private service: PensamentoService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.carregarPensamentos();
  }

  carregarPensamentos(): void {
    this.service.listar().subscribe({
      next: (listaPensamentos) => {
        this.listaPensamentos = listaPensamentos;
        this.cdr.detectChanges();
      },
      error: (erro) => {
        console.error('Erro ao listar pensamentos:', erro);
      }
    });
  }
}

