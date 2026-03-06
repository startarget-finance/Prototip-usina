import { Component, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { UsinasService } from '../../../core/services/usinas.service';

@Component({
  selector: 'app-usinas-page',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
      <div>
        <h1 class="text-3xl font-extrabold text-slate-900 tracking-tight">Painel de Operações</h1>
        <p class="mt-2 text-slate-500 text-sm font-medium">Visão executiva das unidades geradoras e status operacional.</p>
      </div>
      <div class="relative w-full md:w-80">
        <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <svg class="h-5 w-5 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
        <input 
          type="text" 
          (input)="updateSearch($event)"
          class="block w-full pl-10 pr-3 py-2.5 border border-slate-300 rounded-lg leading-5 bg-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 sm:text-sm transition-shadow font-medium shadow-sm"
          placeholder="Buscar usina por nome..."
        >
      </div>
    </div>

    <!-- Grid -->
    <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
      <a *ngFor="let usina of filteredUsinas()" [routerLink]="['/usina', usina.id]"
         class="group bg-white rounded-xl border border-slate-200 p-5 shadow-sm hover:shadow-lg hover:-translate-y-1 hover:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-all flex flex-col items-start cursor-pointer relative overflow-hidden">
        <div class="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-600 to-sky-500 opacity-0 group-hover:opacity-100 transition-opacity"></div>
        <div class="flex items-center justify-between w-full mb-5">
          <div class="w-12 h-12 bg-slate-50 border border-slate-100 rounded-lg flex items-center justify-center group-hover:bg-blue-50 group-hover:text-blue-700 transition-colors shadow-inner">
            <svg class="h-6 w-6 text-slate-400 group-hover:text-blue-600 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
            </svg>
          </div>
          <span class="inline-flex items-center px-2.5 py-1 rounded-md text-[10px] uppercase font-bold tracking-wider bg-emerald-50 text-emerald-700 border border-emerald-200 shadow-sm">
            <span class="w-1.5 h-1.5 rounded-full bg-emerald-500 mr-1.5 animate-pulse"></span> Operação
          </span>
        </div>
        <h2 class="text-lg font-extrabold text-slate-800">{{ usina.nome }}</h2>
        <div class="w-full flex items-center justify-between mt-4 border-t border-slate-100 pt-4">
          <span class="text-xs text-slate-400 font-semibold">{{ usina.equipamentos.tipos.length }} Setores</span>
          <span class="text-sm flex items-center gap-1 font-bold text-slate-400 group-hover:text-blue-600 transition-colors">Detalhes &rarr;</span>
        </div>
      </a>
      
      <div *ngIf="filteredUsinas().length === 0" class="col-span-full py-16 text-center border-2 border-dashed border-slate-200 rounded-xl bg-slate-50">
        <svg class="h-12 w-12 text-slate-300 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
        <p class="mt-4 text-slate-500 font-semibold">Nenhuma usina encontrada com este nome.</p>
      </div>
    </div>
  `
})
export class UsinasPageComponent { 
  private usinasService = inject(UsinasService);
  usinas = this.usinasService.getUsinas.bind(this.usinasService);
  searchTerm = signal('');

  filteredUsinas = computed(() => {
    const term = this.searchTerm().toLowerCase();
    const all = this.usinas();
    if (!term) return all;
    return all.filter(u => u.nome.toLowerCase().includes(term));
  });

  updateSearch(event: Event) {
    const input = event.target as HTMLInputElement;
    this.searchTerm.set(input.value);
  }
}