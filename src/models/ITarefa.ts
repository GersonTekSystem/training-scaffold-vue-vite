/**
 * @description Níveis de dificuldade possíveis para uma tarefa de estudo.
 */
export type TNivelDificuldade = 'basico' | 'intermediario' | 'avancado';

/**
 * @description Opções de filtro por status de conclusão das tarefas.
 */
export type TFiltroStatus = 'todas' | 'pendentes' | 'concluidas';

/**
 * @description Contrato principal de uma tarefa de estudo carregada do JSON.
 * @property {number} id - Identificador único da tarefa.
 * @property {string} titulo - Título curto do tópico de estudo.
 * @property {string} descricao - Explicação detalhada do que praticar.
 * @property {string} topico - Conceito de Vue.js relacionado à tarefa.
 * @property {TNivelDificuldade} dificuldade - Nível de dificuldade estimado.
 * @property {boolean} concluida - Indica se a tarefa já foi concluída.
 */
export interface ITarefa {
  id: number;
  titulo: string;
  descricao: string;
  topico: string;
  dificuldade: TNivelDificuldade;
  concluida: boolean;
}

/**
 * @description Dados necessários para criar uma nova tarefa pelo formulário.
 * @property {string} titulo - Título curto da nova tarefa.
 * @property {string} descricao - Descrição do que estudar.
 * @property {string} topico - Conceito principal associado.
 * @property {TNivelDificuldade} dificuldade - Nível de dificuldade escolhido.
 */
export interface INovaTarefaPayload {
  titulo: string;
  descricao: string;
  topico: string;
  dificuldade: TNivelDificuldade;
}
