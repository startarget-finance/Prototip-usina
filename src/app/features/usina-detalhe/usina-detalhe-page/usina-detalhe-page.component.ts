import { Component, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { UsinasService } from '../../../core/services/usinas.service';

@Component({
  selector: 'app-usina-detalhe-page',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div *ngIf="usina()">
      <nav class="flex items-center text-sm text-slate-500 mb-6 font-medium" aria-label="Breadcrumb">
        <a routerLink="/" class="hover:text-blue-600 transition-colors flex items-center gap-1">Unidades</a>
        <svg class="w-4 h-4 mx-2 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path></svg>
        <span class="text-slate-800">{{ usina()?.nome }}</span>
      </nav>
      
      <h1 class="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-8">{{ usina()?.nome }}</h1>
      
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        <!-- Equipamentos -->
        <a [routerLink]="['/usina', usina()?.id, 'equipamentos']" class="group relative bg-white rounded-xl border border-slate-200 p-6 shadow-sm hover:shadow-lg hover:-translate-y-0.5 hover:border-indigo-400 transition-all block">
          <div class="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-lg flex items-center justify-center mb-5"><svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"></path><path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path></svg></div>
          <h2 class="text-lg font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">Inventário de Equipamentos</h2>
          <p class="text-slate-500 mt-2 text-sm leading-relaxed">Relação completa de geradores, transformadores, disjuntores e demais ativos operacionais.</p>
        </a>
        <!-- Diagramas -->
        <a [routerLink]="['/usina', usina()?.id, 'diagramas']" class="group relative bg-white rounded-xl border border-slate-200 p-6 shadow-sm hover:shadow-lg hover:-translate-y-0.5 hover:border-sky-400 transition-all block">
          <div class="w-12 h-12 bg-sky-50 text-sky-600 rounded-lg flex items-center justify-center mb-5"><svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9 17V7m0 10a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h2a2 2 0 012 2m0 10a2 2 0 002 2h2a2 2 0 002-2M9 7a2 2 0 012-2h2a2 2 0 012 2m0 10V7m0 10a2 2 0 002 2h2a2 2 0 002-2V7a2 2 0 00-2-2h-2a2 2 0 00-2 2"></path></svg></div>
          <h2 class="text-lg font-bold text-slate-900 group-hover:text-sky-600 transition-colors">Diagramas Tecnicos</h2>
          <p class="text-slate-500 mt-2 text-sm leading-relaxed">Bases de diagramas unifilares, lógica de proteção, controle e esquemáticos arquitetônicos.</p>
        </a>
        <!-- Projetos Executivos -->
        <a [href]="usina()?.projetosLink" target="_blank" class="group relative bg-white rounded-xl border border-slate-200 p-6 shadow-sm hover:shadow-lg hover:-translate-y-0.5 hover:border-amber-400 transition-all block">
          <div class="absolute top-5 right-5 text-slate-300 group-hover:text-amber-500"><svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"></path></svg></div>
          <div class="w-12 h-12 bg-amber-50 text-amber-600 rounded-lg flex items-center justify-center mb-5"><svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"></path></svg></div>
          <h2 class="text-lg font-bold text-slate-900 group-hover:text-amber-600 transition-colors">Projetos & As-Built</h2>
          <p class="text-slate-500 mt-2 text-sm leading-relaxed">Pasta com arquivos originais, manuais de fabricantes e desenhos civis ou eletromecânicos.</p>
        </a>
        <!-- Curva -->
         <a [href]="usina()?.curvaCapabilidadeLink" target="_blank" class="group relative bg-white rounded-xl border border-slate-200 p-6 shadow-sm hover:shadow-lg hover:-translate-y-0.5 hover:border-purple-400 transition-all block">
          <div class="absolute top-5 right-5 text-slate-300 group-hover:text-purple-500"><svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"></path></svg></div>
          <div class="w-12 h-12 bg-purple-50 text-purple-600 rounded-lg flex items-center justify-center mb-5"><svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z"></path></svg></div>
          <h2 class="text-lg font-bold text-slate-900 group-hover:text-purple-600 transition-colors">Curva de Capabilidade</h2>
          <p class="text-slate-500 mt-2 text-sm leading-relaxed">Documentação do ensaio de capabilidade dos geradores. (Limites PQ)</p>
        </a>
        <!-- Estudo -->
         <a [href]="usina()?.estudoEnergiaLink" target="_blank" class="group relative bg-white rounded-xl border border-slate-200 p-6 shadow-sm hover:shadow-lg hover:-translate-y-0.5 hover:border-emerald-400 transition-all block">
          <div class="absolute top-5 right-5 text-slate-300 group-hover:text-emerald-500"><svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"></path></svg></div>
          <div class="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-lg flex items-center justify-center mb-5"><svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg></div>
          <h2 class="text-lg font-bold text-slate-900 group-hover:text-emerald-600 transition-colors">Estudos de Energia</h2>
          <p class="text-slate-500 mt-2 text-sm leading-relaxed">Estudos de viabilidade, O&M, fator de capacidade e garantias físicas atreladas.</p>
        </a>
      </div>
    </div>
  `
})
export class UsinaDetalhePageComponent {
  route = inject(ActivatedRoute); usinasService = inject(UsinasService);
  usinaId = computed(() => this.route.snapshot.paramMap.get('id'));
  usina = computed(() => this.usinasService.getUsinaById(this.usinaId()!));
}