<script setup lang="ts">
// Ecossistema
import { ref } from 'vue';

// Types e Interfaces
import type { INovaTarefaPayload, ITarefa, TFiltroStatus } from './models/ITarefa';

// Services
import { CTarefaService } from './services/CTarefaService';

// Componentes
import BarraFiltros from './components/BarraFiltros.vue';
import CardResumo from './components/CardResumo.vue';
import CardTarefa from './components/CardTarefa.vue';
import CronometroEstudo from './components/CronometroEstudo.vue';
import FormularioTarefa from './components/FormularioTarefa.vue';

/**
 * ============================================================================
 * PAINEL PRINCIPAL (App.vue) — Orquestrador dos Desafios de Vue 3 + TypeScript
 * ============================================================================
 *
 * Leia o arquivo `README.md` na raiz do projeto para seguir os 8 desafios na ordem!
 *
 * Resumo dos TODOs neste arquivo:
 *  - DESAFIO 1: Carregar tarefas via `CTarefaService.buscarTodas()` dentro de `onMounted`.
 *  - DESAFIO 2: Passar props para os 3 `<CardResumo />` reutilizados no template.
 *  - DESAFIO 3: Criar `computed` para totais e para `tarefasFiltradas`.
 *  - DESAFIO 4: Renderizar `<CardTarefa />` com `v-for` + `:key` e ouvir os emits.
 *  - DESAFIO 5: Conectar `v-model:busca` e `v-model:status` em `<BarraFiltros />`.
 *  - DESAFIO 6: Criar template ref para `<FormularioTarefa />` e chamar `focarTitulo()`.
 *  - DESAFIO 7: Usar `provide(CHAVE_CONTEXTO_ESTUDO, ...)` para enviar `mostrarDicas` aos netos.
 *  - DESAFIO 8: Criar um `watch` observando `termoBusca` (ou `tarefas`) e controlar o `<CronometroEstudo />`.
 */

// Reativas
const tarefas = ref<ITarefa[]>([]);
const carregando = ref<boolean>(false);
const termoBusca = ref<string>('');
const filtroStatus = ref<TFiltroStatus>('todas');
const mostrarDicas = ref<boolean>(true);
const cronometroAtivo = ref<boolean>(false);
const ultimaMensagemLog = ref<string>('Nenhuma ação registrada ainda.');

// TODO 6 (defineExpose): Crie uma template ref tipada para o componente FormularioTarefa:
// const formularioRef = ref<InstanceType<typeof FormularioTarefa> | null>(null);

// TODO 3 (computed): Importe `computed` de `'vue'` e crie as propriedades computadas:
//  - totalTarefas: quantidade total de itens em `tarefas.value`
//  - totalConcluidas: quantidade de itens com `concluida === true`
//  - totalPendentes: quantidade de itens com `concluida === false`
//  - tarefasFiltradas: lista filtrada por `termoBusca` (título ou tópico) e `filtroStatus`

// Funções
/**
 * @description Carrega a lista inicial de tarefas usando o serviço mockado.
 */
async function carregarTarefas(): Promise<void> {
  carregando.value = true;
  try {
    tarefas.value = await CTarefaService.buscarTodas();
    ultimaMensagemLog.value = `${tarefas.value.length} tarefas carregadas do JSON mockado.`;
  } finally {
    carregando.value = false;
  }
}

/**
 * @description Alterna o status de conclusão de uma tarefa pelo seu ID.
 * @param pId Identificador da tarefa selecionada.
 */
function alternarConclusaoTarefa(pId: number): void {
  const tarefaEncontrada = tarefas.value.find((pItem) => pItem.id === pId);
  if (!tarefaEncontrada) return;

  tarefaEncontrada.concluida = !tarefaEncontrada.concluida;
  ultimaMensagemLog.value = `Tarefa #${pId} marcada como ${tarefaEncontrada.concluida ? 'concluída' : 'pendente'}.`;
}

/**
 * @description Remove uma tarefa da lista pelo seu ID.
 * @param pId Identificador da tarefa que será removida.
 */
function removerTarefa(pId: number): void {
  tarefas.value = tarefas.value.filter((pItem) => pItem.id !== pId);
  ultimaMensagemLog.value = `Tarefa #${pId} removida da lista.`;
}

/**
 * @description Cria uma nova tarefa usando o serviço mockado e adiciona ao topo da lista.
 * @param pPayload Dados vindos do evento `adicionar` do FormularioTarefa.
 */
async function adicionarTarefa(pPayload: INovaTarefaPayload): Promise<void> {
  const novaTarefa = await CTarefaService.criar(pPayload, tarefas.value);
  tarefas.value.unshift(novaTarefa);
  ultimaMensagemLog.value = `Nova tarefa "${novaTarefa.titulo}" adicionada.`;
}

/**
 * @description Alterna a visibilidade das dicas de estudo (usado no Desafio 7 — provide/inject).
 */
function alternarDicas(): void {
  mostrarDicas.value = !mostrarDicas.value;
}

/**
 * @description Aciona o método exposto pelo FormularioTarefa via defineExpose (Desafio 6).
 */
function focarFormulario(): void {
  // TODO 6: Substitua o alerta abaixo por `formularioRef.value?.focarTitulo();`
  ultimaMensagemLog.value = 'TODO 6: Conecte formularioRef e exponha focarTitulo() com defineExpose!';
}

// TODO 7 (provide/inject): Importe `provide` de `'vue'` e `CHAVE_CONTEXTO_ESTUDO` de
// `'./models/IContextoEstudo'`, e disponibilize o contexto para toda a árvore de filhos:
// provide(CHAVE_CONTEXTO_ESTUDO, {
//   mostrarDicas,
//   alternarDicas,
// });

// TODO 8 (watch): Importe `watch` de `'vue'` e observe `termoBusca` para atualizar
// `ultimaMensagemLog.value` sempre que o usuário digitar uma busca.

// TODO 1 (Lifecycle — onMounted): Importe `onMounted` de `'vue'` e chame `carregarTarefas()`
// automaticamente quando o App.vue for montado na tela!

// Referências mantidas abaixo apenas para o TypeScript não acusar funções ainda não usadas
// antes de você completar os TODOs. Remova esta linha quando conectar os eventos no template!
void [carregarTarefas, alternarConclusaoTarefa, removerTarefa, adicionarTarefa, termoBusca, filtroStatus];
</script>

<template>
  <div class="pagina">
    <header class="cabecalho">
      <div>
        <h1>StudyBoard — Prática de Vue 3 + TypeScript</h1>
        <p class="subtitulo">
          Complete os desafios seguindo os comentários <code>TODO</code> nos arquivos e o guia no
          <code>README.md</code>.
        </p>
      </div>

      <div class="cabecalho__acoes">
        <button type="button" class="botao-secundario" @click="alternarDicas">
          {{ mostrarDicas ? 'Ocultar dicas (provide)' : 'Mostrar dicas (provide)' }}
        </button>

        <button type="button" class="botao-secundario" @click="cronometroAtivo = !cronometroAtivo">
          {{ cronometroAtivo ? 'Desmontar cronômetro (v-if)' : 'Montar cronômetro (v-if)' }}
        </button>

        <button type="button" class="botao-primario" @click="focarFormulario">
          Focar formulário (defineExpose)
        </button>
      </div>
    </header>

    <p class="barra-log">
      <strong>Log de eventos:</strong> {{ ultimaMensagemLog }}
    </p>

    <!-- DESAFIO 8: Este componente é montado e desmontado do DOM com v-if -->
    <CronometroEstudo v-if="cronometroAtivo" />

    <!--
      DESAFIO 2: Reaproveitamento de componente + defineProps.
      Após declarar as props em CardResumo.vue e os computeds do Desafio 3,
      passe :titulo, :valor e destaque para cada um dos 3 cards abaixo!
    -->
    <section class="grade-resumo">
      <CardResumo />
      <CardResumo />
      <CardResumo />
    </section>

    <!--
      DESAFIO 6: Adicione ref="formularioRef" e @adicionar="adicionarTarefa"
    -->
    <FormularioTarefa />

    <!--
      DESAFIO 5: Conecte v-model:busca="termoBusca" e v-model:status="filtroStatus"
    -->
    <BarraFiltros />

    <!--
      DESAFIO 1 e DESAFIO 4: Diretivas v-if / v-else-if / v-else e v-for com :key
      1) Mostre o bloco de "Carregando..." quando `carregando` for true (v-if).
      2) Mostre o estado vazio quando a lista filtrada estiver vazia (v-else-if).
      3) Renderize a lista de `<CardTarefa />` usando `v-for="tarefa in tarefasFiltradas"`
         e `:key="tarefa.id"`, passando `:tarefa="tarefa"` e ouvindo
         `@alternar-conclusao="alternarConclusaoTarefa"` e `@remover="removerTarefa"`.
    -->
    <section class="lista-tarefas">
      <div v-if="carregando" class="estado-vazio">
        Carregando tarefas do JSON mockado...
      </div>

      <div v-else-if="tarefas.length === 0" class="estado-vazio">
        <p>Nenhuma tarefa carregada ainda.</p>
        <small>
          Dica do Desafio 1: chame <code>carregarTarefas()</code> dentro de <code>onMounted</code>
          no <code>App.vue</code>!
        </small>
      </div>

      <div v-else class="lista-tarefas__itens">
        <!-- TODO 4: Substitua este card único por um v-for percorrendo tarefasFiltradas -->
        <CardTarefa />
      </div>
    </section>
  </div>
</template>

<style scoped>
.pagina {
  max-width: 960px;
  margin: 0 auto;
  padding: 2rem 1.25rem 4rem;
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}

.cabecalho {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  justify-content: space-between;
  gap: 1rem;
}

.cabecalho h1 {
  margin: 0;
  font-size: 1.6rem;
}

.subtitulo {
  margin: 0.35rem 0 0;
  color: var(--cor-texto-suave);
  font-size: 0.95rem;
}

.cabecalho__acoes {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.barra-log {
  margin: 0;
  padding: 0.65rem 1rem;
  border-radius: 8px;
  background-color: #f1f5f9;
  border: 1px solid var(--cor-borda);
  font-size: 0.875rem;
  color: var(--cor-texto-suave);
}

.grade-resumo {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 0.85rem;
}

.lista-tarefas__itens {
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
}

.estado-vazio {
  text-align: center;
  padding: 2.25rem 1.25rem;
  border-radius: 12px;
  background-color: var(--cor-superficie);
  border: 1px dashed var(--cor-borda);
  color: var(--cor-texto-suave);
}

.estado-vazio p {
  margin: 0 0 0.35rem;
  font-weight: 600;
  color: var(--cor-texto);
}
</style>
