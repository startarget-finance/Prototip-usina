import { Injectable, signal } from '@angular/core';
import { Usina } from '../models/usina.model';
import { USINAS_MOCK } from '../mocks/usinas.mock';

@Injectable({
  providedIn: 'root'
})
export class UsinasService {
  private usinas = signal<Usina[]>(USINAS_MOCK);

  getUsinas() {
    return this.usinas();
  }

  getUsinaById(id: string): Usina | undefined {
    return this.usinas().find(u => u.id === id);
  }

  getTiposEquipamento(usinaId: string) {
    const usina = this.getUsinaById(usinaId);
    return usina?.equipamentos.tipos || [];
  }

  getMaquinasPorTipo(usinaId: string, tipoEquipamentoId: string) {
    const tipos = this.getTiposEquipamento(usinaId);
    return tipos.find(t => t.id === tipoEquipamentoId)?.maquinas || [];
  }

  getDiagramas(usinaId: string) {
    const usina = this.getUsinaById(usinaId);
    return usina?.diagramas || [];
  }
}
