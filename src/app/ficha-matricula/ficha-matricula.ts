import { Component, ViewChild } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-ficha-matricula',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './ficha-matricula.html',
  styleUrl: './ficha-matricula.css'
})
export class FichaMatriculaComponent {

  @ViewChild('formMatricula') formMatricula!: NgForm;

  aluno = {
    nome: '',
    email: '',
    idade: null as number | null,
    senha: '',
    confirmarSenha: '',
    genero: '',
    cidade: '',
    termos: false
  };

  dadosCadastrados: any = null;

  senhasConferem(): boolean {
    return this.aluno.senha === this.aluno.confirmarSenha;
  }

  cadastrar(form: any): void {
    if (form.valid && this.senhasConferem()) {
      this.dadosCadastrados = { ...this.aluno };
    }
  }

  enviar(): void {
    console.log('Formulário enviado com sucesso!', this.dadosCadastrados);
    // Aqui você pode fazer uma chamada HTTP para enviar os dados para o servidor
    alert('Formulário enviado com sucesso!');
    this.resetarFormulario();
  }

  resetarFormulario(): void {
    this.aluno = {
      nome: '',
      email: '',
      idade: null,
      senha: '',
      confirmarSenha: '',
      genero: '',
      cidade: '',
      termos: false
    };
    this.dadosCadastrados = null;
    if (this.formMatricula) {
      this.formMatricula.resetForm();
    }
  }
}