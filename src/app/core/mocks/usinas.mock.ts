import { Usina } from '../models/usina.model';

export const USINAS_MOCK: Usina[] = Array.from({ length: 14 }, (_, i) => ({
  id: `usina-${i + 1}`,
  nome: `Usina ${i + 1}`,
  equipamentos: {
    tipos: [
      {
        id: 'geradores',
        nome: 'Geradores',
        maquinas: [
          { id: 'maq-1', nome: 'Máquina 1', link: 'https://google.com/drive/maq1' },
          { id: 'maq-2', nome: 'Máquina 2', link: 'https://google.com/drive/maq2' },
          { id: 'maq-3', nome: 'Máquina 3', link: 'https://google.com/drive/maq3' },
        ]
      },
      {
        id: 'transformadores',
        nome: 'Transformadores',
        maquinas: [
          { id: 'transf-1', nome: 'Transformador 1', link: 'https://google.com/drive/transf1' },
          { id: 'transf-2', nome: 'Transformador 2', link: 'https://google.com/drive/transf2' },
        ]
      },
      {
        id: 'disjuntores',
        nome: 'Disjuntores',
        maquinas: [
          { id: 'disj-1', nome: 'Disjuntor 1', link: 'https://google.com/drive/disj1' }
        ]
      },
      {
        id: 'reles',
        nome: 'Relés',
        maquinas: [
          { id: 'rele-1', nome: 'Relé 1', link: 'https://google.com/drive/rele1' }
        ]
      }
    ]
  },
  diagramas: [
    { id: 'unifilar-manobra', nome: 'Unifilar Manobra', link: 'https://google.com/drive/unifilar-manobra' },
    { id: 'unifilar-protecao', nome: 'Unifilar Proteção', link: 'https://google.com/drive/unifilar-protecao' },
    { id: 'servico-auxiliar', nome: 'Serviço Auxiliar', link: 'https://google.com/drive/servico-auxiliar' },
    { id: 'supervisorio', nome: 'Supervisório', link: 'https://google.com/drive/supervisorio' },
  ],
  projetosLink: 'https://google.com/drive/projetos',
  curvaCapabilidadeLink: 'https://google.com/drive/curva',
  estudoEnergiaLink: 'https://google.com/drive/estudos'
}));
