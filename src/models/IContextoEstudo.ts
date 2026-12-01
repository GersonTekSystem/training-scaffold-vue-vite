// Ecossistema
import type { InjectionKey, Ref } from 'vue';

/**
 * @description Contrato compartilhado via provide/inject para preferências visuais de estudo.
 * @property {Ref<boolean>} mostrarDicas - Define se os selos com dicas extras ficam visíveis nos componentes filhos/netos.
 * @property {() => void} alternarDicas - Alterna a visibilidade das dicas de estudo.
 */
export interface IContextoEstudo {
  mostrarDicas: Ref<boolean>;
  alternarDicas: () => void;
}

/**
 * @description Chave tipada usada pelo provide e inject para garantir segurança de tipos no TypeScript.
 */
export const CHAVE_CONTEXTO_ESTUDO: InjectionKey<IContextoEstudo> = Symbol('CHAVE_CONTEXTO_ESTUDO');
