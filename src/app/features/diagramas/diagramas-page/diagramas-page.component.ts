import { Component, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { UsinasService } from '../../../core/services/usinas.service';

@Component({
  selector: 'app-diagramas-page',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div *ngIf="usina()">
      <nav class="flex items-center text-sm text-slate-500 mb-6 font-medium whitespace-nowrap overflow-x-auto" aria-label="Breadcrumb">
        <a routerLink="/" class="hover:text-blue-600 transition-colors">Unidades</a>
        <svg class="w-4 h-4 mx-2 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path></svg>
        <a [routerLink]="['/usina', usina()?.id]" class="hover:text-blue-600 transition-colors">{{ usina()?.nome }}</a>
        <svg class="w-4 h-4 mx-2 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path></svg>
        <span class="text-slate-800">Acervo Bibliográfico</span>
      </nav>
      
      <div class="mb-8 border-b border-slate-200 pb-5">
        <h1 class="text-3xl font-extrabold text-slate-900">Diagramas Técnicos</h1>
        <p class="text-base text-slate-500 mt-2 font-medium">Bases de projeto, esquemas unifilares elétricos, lógicos e plantas corporativas.</p>
      </div>
      
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        <div *ngFor="let diag of diagramas()" class="bg-white rounded-xl border border-slate-200 shadow-sm hover:shadow-lg hover:-translate-y-1 hover:border-sky-400 transition-all flex flex-col group overflow-hidden">
          <div class="p-6 flex-grow">
            <div class="w-12 h-12 rounded-lg bg-sky-50 text-sky-600 flex items-center justify-center mb-5 group-hover:bg-sky-100 group-hover:scale-110 transition-all">
              <svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>
            </div>
            <h2 class="text-lg font-bold text-slate-900 group-hover:text-blue-700 transition-colors leading-tight mb-3">{{ diag.nome }}</h2>
            <div class="flex gap-2 mt-4">
              <span class="px-2.5 py-1 bg-slate-100 text-slate-500 text-[10px] font-extrabold rounded-md uppercase tracking-wider border border-slate-200">PDF</span>
              <span class="px-2.5 py-1 bg-slate-100 text-slate-500 text-[10px] font-extrabold rounded-md uppercase tracking-wider border border-slate-200">DWG</span>
            </div>
          </div>
          <div class="px-6 py-4 bg-slate-50 border-t border-slate-100 mt-auto">
             <a [href]="diag.link" target="_blank"
               class="w-full flex justify-center items-center gap-2 px-4 py-2.5 bg-blue-700 text-white text-sm font-bold rounded-lg hover:bg-blue-800 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-600 transition-all">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"></path></svg>
              Acessar Repositório Drive
            </a>
          </div>
        </div>
        
        <div *ngIf="diagramas().length === 0" class="col-span-full py-16 flex flex-col items-center justify-center bg-slate-50 rounded-2xl border-2 border-dashed border-slate-300 text-slate-500">
           <svg class="w-12 h-12 text-slate-300 mb-4" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M5 19a2 2 0 01-2-2V7a2 2 0 012-2h4l2 2h4a2 2 0 012 2v1M5 19h14a2 2 0 002-2v-5a2 2 0 00-2-2H9a2 2 0 00-2 2v5a2 2 0 01-2 2z"></path></svg>
          <p class="font-bold text-lg text-slate-700">Acervo vazio</p>
          <p class="text-sm text-slate-500 mt-1">Nenhum diagrama foi referenciado ainda na base documental.</p>
        </div>
      </div>
    </div>
  `
})
export class DiagramasPageComponent {
  route = inject(ActivatedRoute); usinasService = inject(UsinasService);
  usinaId = computed(() => this.route.snapshot.paramMap.get('id'));
  usina = computed(() => this.usinasService.getUsinaById(this.usinaId()!));
  diagramas = computed(() => this.usinasService.getDiagramas(this.usinaId()!));
}