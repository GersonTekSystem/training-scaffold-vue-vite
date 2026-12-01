// Types e Interfaces
import type { INovaTarefaPayload, ITarefa } from '../models/ITarefa';

// Outros
import tarefasMockadas from '../data/tarefas.json';

/**
 * @description Tempo padrão (em ms) para simular a latência de uma chamada HTTP real.
 */
const ATRASO_SIMULADO_MS = 600;

/**
 * @description Serviço responsável por simular chamadas de API usando os dados mockados em JSON.
 * Esta camada NÃO manipula estado de tela nem exibe alertas; apenas retorna Promises com os dados.
 */
export class CTarefaService {
  /**
   * @description Simula uma requisição GET para carregar a lista inicial de tarefas do arquivo JSON.
   * @param pAtrasoMs Tempo opcional de espera para simular latência de rede.
   * @returns Promise resolvida com uma cópia da lista de tarefas.
   */
  public static async buscarTodas(pAtrasoMs: number = ATRASO_SIMULADO_MS): Promise<ITarefa[]> {
    return new Promise((resolve) => {
      window.setTimeout(() => {
        // Clona o array e os objetos para evitar alterar o JSON importado diretamente em memória.
        const copiaTarefas = (tarefasMockadas as ITarefa[]).map((pTarefa) => ({ ...pTarefa }));
        resolve(copiaTarefas);
      }, pAtrasoMs);
    });
  }

  /**
   * @description Simula uma requisição POST para criar uma nova tarefa com ID único.
   * @param pPayload Dados preenchidos no formulário de criação.
   * @param pListaAtual Lista atual usada apenas para gerar o próximo ID incremental.
   * @returns Promise resolvida com a nova tarefa criada.
   */
  public static async criar(
    pPayload: INovaTarefaPayload,
    pListaAtual: ITarefa[],
  ): Promise<ITarefa> {
    return new Promise((resolve) => {
      window.setTimeout(() => {
        const maiorId = pListaAtual.reduce((pMaior, pItem) => Math.max(pMaior, pItem.id), 0);

        const novaTarefa: ITarefa = {
          id: maiorId + 1,
          titulo: pPayload.titulo.trim(),
          descricao: pPayload.descricao.trim(),
          topico: pPayload.topico.trim() || 'Vue.js',
          dificuldade: pPayload.dificuldade,
          concluida: false,
        };

        resolve(novaTarefa);
      }, 250);
    });
  }
}
