import { Component, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { UsinasService } from '../../../core/services/usinas.service';

@Component({
  selector: 'app-maquinas-page',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div *ngIf="usina()">
      <nav class="flex items-center text-sm text-slate-500 mb-6 font-medium whitespace-nowrap overflow-x-auto" aria-label="Breadcrumb">
        <a routerLink="/" class="hover:text-blue-600 transition-colors">Unidades</a>
        <svg class="w-4 h-4 mx-2 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path></svg>
        <a [routerLink]="['/usina', usina()?.id]" class="hover:text-blue-600 transition-colors">{{ usina()?.nome }}</a>
        <svg class="w-4 h-4 mx-2 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path></svg>
        <a [routerLink]="['/usina', usina()?.id, 'equipamentos']" class="hover:text-blue-600 transition-colors">Equipamentos</a>
        <svg class="w-4 h-4 mx-2 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path></svg>
        <span class="text-slate-800">{{ tipoNome() }}</span>
      </nav>
      
      <div class="mb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4 py-3">
        <div>
          <h1 class="text-3xl font-extrabold text-slate-900 border-l-4 border-indigo-600 pl-4 py-1">Relação Técnica: {{ tipoNome() }}</h1>
          <p class="text-base text-slate-500 mt-3 pl-5">Gerenciamento e rastreabilidade de documentações, data sheets e as-built.</p>
        </div>
        <div class="flex items-center bg-white text-indigo-800 px-4 py-2 rounded-lg text-sm font-bold shadow-sm border border-indigo-100">
          Total Ativos de Operação: {{ maquinas().length }}
        </div>
      </div>
      
      <div class="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden mt-6">
        <div class="overflow-x-auto">
          <table class="w-full text-left border-collapse">
            <thead>
              <tr class="bg-slate-50 border-b border-slate-200 text-[11px] uppercase tracking-wider text-slate-500 font-extrabold">
                <th class="px-6 py-4">ID de Patrimônio</th>
                <th class="px-6 py-4">Ativo e Descrição Nominal</th>
                <th class="px-6 py-4 text-right">Repositório de Arquivos</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100">
              <tr *ngFor="let maquina of maquinas()" class="hover:bg-slate-50 transition-colors">
                <td class="px-6 py-5 whitespace-nowrap">
                  <span class="font-mono text-xs text-slate-700 font-bold bg-slate-100 px-3 py-1.5 rounded-md border border-slate-200 shadow-sm">
                    SYS-{{ maquina.id | uppercase }}
                  </span>
                </td>
                <td class="px-6 py-5 whitespace-nowrap">
                  <div class="text-sm font-extrabold text-slate-900">{{ maquina.nome }}</div>
                </td>
                <td class="px-6 py-5 whitespace-nowrap text-right">
                  <a [href]="maquina.link" target="_blank"
                     class="inline-flex items-center justify-center gap-2 px-5 py-2.5 border border-slate-300 text-xs font-bold rounded-lg text-slate-700 bg-white hover:bg-slate-50 hover:border-slate-400 hover:text-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-blue-500 transition-all shadow-sm">
                    <svg class="h-4 w-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"></path></svg>
                    Acessar Arquivos da Pasta
                  </a>
                </td>
              </tr>
              <tr *ngIf="maquinas().length === 0">
                <td colspan="3" class="px-6 py-16 text-center">
                  <svg class="w-12 h-12 text-slate-300 mx-auto mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"></path></svg>
                  <p class="text-slate-500 font-semibold text-lg">Nenhum equipamento registrado</p>
                  <p class="text-slate-400 text-sm mt-1">Este setor ainda não possui ativos catalogados no sistema.</p>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `
})
export class MaquinasPageComponent {
  route = inject(ActivatedRoute); usinasService = inject(UsinasService);
  usinaId = computed(() => this.route.snapshot.paramMap.get('id'));
  tipoId = computed(() => this.route.snapshot.paramMap.get('tipoId'));
  usina = computed(() => this.usinasService.getUsinaById(this.usinaId()!));
  tipoNome = computed(() => { const tipos = this.usinasService.getTiposEquipamento(this.usinaId()!); return tipos.find(t => t.id === this.tipoId())?.nome || ''; });
  maquinas = computed(() => this.usinasService.getMaquinasPorTipo(this.usinaId()!, this.tipoId()!));
}