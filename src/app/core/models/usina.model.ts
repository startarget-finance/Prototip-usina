export interface Maquina {
  id: string;
  nome: string;
  link: string; // Link para foto ou pasta
}

export interface TipoEquipamento {
  id: string;
  nome: string;
  maquinas: Maquina[];
}

export interface Diagrama {
  id: string;
  nome: string;
  link: string; // Link para PDF ou pasta
}

export interface Usina {
  id: string;
  nome: string;
  equipamentos: {
    tipos: TipoEquipamento[];
  };
  diagramas: Diagrama[];
  projetosLink?: string;
  curvaCapabilidadeLink?: string;
  estudoEnergiaLink?: string;
}
