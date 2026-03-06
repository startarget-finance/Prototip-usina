import { Component, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { UsinasService } from '../../../core/services/usinas.service';

@Component({
  selector: 'app-equipamentos-page',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div *ngIf="usina()">
      <nav class="flex items-center text-sm text-slate-500 mb-6 font-medium whitespace-nowrap overflow-x-auto" aria-label="Breadcrumb">
        <a routerLink="/" class="hover:text-blue-600 transition-colors">Unidades</a>
        <svg class="w-4 h-4 mx-2 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path></svg>
        <a [routerLink]="['/usina', usina()?.id]" class="hover:text-blue-600 transition-colors">{{ usina()?.nome }}</a>
        <svg class="w-4 h-4 mx-2 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path></svg>
        <span class="text-slate-800">Classes de Ativos</span>
      </nav>
      <div class="mb-8 border-b border-slate-200 pb-5">
        <h1 class="text-3xl font-extrabold text-slate-900">Categorias de Instalações</h1>
        <p class="text-base text-slate-500 mt-2">Classificação de maquinário e módulos para verificação técnica.</p>
      </div>
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        <a *ngFor="let tipo of equipamentos()" [routerLink]="['/usina', usina()?.id, 'equipamentos', tipo.id]" 
           class="group flex flex-col justify-between bg-white rounded-xl border border-slate-200 p-6 shadow-sm hover:shadow-lg hover:-translate-y-1 hover:border-indigo-400 transition-all cursor-pointer">
          <div class="flex items-center justify-between mb-5">
            <div class="w-12 h-12 rounded-xl bg-slate-50 border border-slate-100 text-slate-600 flex items-center justify-center group-hover:bg-indigo-50 group-hover:text-indigo-600 transition-colors">
              <svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"></path></svg>
            </div>
            <div class="bg-indigo-50 text-indigo-700 text-xs font-bold px-2.5 py-1.5 rounded-lg border border-indigo-100 shadow-inner group-hover:bg-indigo-600 group-hover:text-white transition-colors">
               {{ tipo.maquinas.length }} Itens Registrados
            </div>
          </div>
          <div>
            <h2 class="text-xl font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">{{ tipo.nome }}</h2>
            <div class="flex items-center text-sm text-slate-500 mt-2 font-medium">
              Abrir relação tabular <svg class="w-4 h-4 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg>
            </div>
          </div>
        </a>
      </div>
    </div>
  `
})
export class EquipamentosPageComponent {
  route = inject(ActivatedRoute); usinasService = inject(UsinasService);
  usinaId = computed(() => this.route.snapshot.paramMap.get('id'));
  usina = computed(() => this.usinasService.getUsinaById(this.usinaId()!));
  equipamentos = computed(() => this.usinasService.getTiposEquipamento(this.usinaId()!));
}