import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Pensamento } from '../pensamento';
import { PensamentoService } from '../pensamento.service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-editar-pensamento',
  imports: [FormsModule],
  templateUrl: './editar-pensamento.html',
  styleUrl: './editar-pensamento.css',
})
export class EditarPensamento implements OnInit {
  pensamento: Pensamento = {
    conteudo: '',
    autoria: '',
    modelo: 'modelo1',
  };

  constructor(
    private service: PensamentoService,
    private router: Router,
    private route: ActivatedRoute,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.service.buscarPorId(id).subscribe({
        next: (pensamento) => {
          this.pensamento = pensamento;
          this.cdr.detectChanges();
        },
        error: (erro) => {
          console.error('Erro ao buscar pensamento:', erro);
        }
      });
    }
  }

  editarPensamento() {
    this.service.editar(this.pensamento).subscribe({
      next: () => {
        this.router.navigate(['/listarPensamento']);
      },
      error: (erro) => {
        console.error('Erro ao editar pensamento:', erro);
      }
    });
  }

  cancelar() {
    this.router.navigate(['/listarPensamento']);
  }
}
