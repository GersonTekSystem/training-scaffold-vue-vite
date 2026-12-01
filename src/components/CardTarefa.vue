<script setup lang="ts">
// Ecossistema
import { ref } from 'vue';

// Componentes
import SeloDicaContexto from './SeloDicaContexto.vue';

/**
 * ============================================================================
 * DESAFIO 4 — defineProps, defineEmits e Diretivas (v-show, :class, @click)
 * ============================================================================
 *
 * OBJETIVO:
 * Receber uma tarefa do componente pai (App.vue), exibir seus dados, alternar a
 * visualização da descrição com `v-show` e avisar o pai quando o usuário clicar
 * em "Concluir/Reabrir" ou "Remover".
 *
 * TODO 4.1: Importe `ITarefa` de `'../models/ITarefa'` e declare `interface IProps`:
 * ```ts
 * interface IProps {
 *   tarefa: ITarefa;
 * }
 * const props = defineProps<IProps>();
 * ```
 *
 * TODO 4.2: Declare os eventos emitidos com `defineEmits`:
 * ```ts
 * type TEmits = {
 *   alternarConclusao: [pId: number];
 *   remover: [pId: number];
 * };
 * const emit = defineEmits<TEmits>();
 * ```
 *
 * TODO 4.3: No <template>:
 *  - Troque os textos placeholder pelos atributos de `props.tarefa`.
 *  - Aplique `:class="{ 'card-tarefa--concluida': props.tarefa.concluida }"` no `<article>`.
 *  - Use `v-show="detalhesVisiveis"` no parágrafo de descrição.
 *    (Pergunta de prova: qual a diferença entre `v-show` e `v-if` no DOM?)
 *  - Nos botões de ação, emita `emit('alternarConclusao', props.tarefa.id)` e
 *    `emit('remover', props.tarefa.id)`.
 */

// Reativas
const detalhesVisiveis = ref<boolean>(false);

// Funções
/**
 * @description Alterna a visibilidade da descrição detalhada da tarefa.
 */
function alternarDetalhes(): void {
  detalhesVisiveis.value = !detalhesVisiveis.value;
}
</script>

<template>
  <!-- TODO 4.3: Adicione :class="{ 'card-tarefa--concluida': props.tarefa.concluida }" -->
  <article class="card-tarefa">
    <div class="card-tarefa__cabecalho">
      <div>
        <span class="badge-topico">Tópico (TODO 4)</span>
        <h3 class="card-tarefa__titulo">Título da tarefa (substitua usando props.tarefa)</h3>
      </div>

      <span class="badge-dificuldade">basico</span>
    </div>

    <!--
      TODO 4.3: Aplique v-show="detalhesVisiveis" neste parágrafo e exiba props.tarefa.descricao.
      Inspecione o elemento no DevTools do navegador para ver o `display: none` em ação!
    -->
    <p v-show="detalhesVisiveis" class="card-tarefa__descricao">
      Descrição detalhada da tarefa aparecerá aqui quando você conectar `props.tarefa.descricao`.
    </p>

    <div class="card-tarefa__acoes">
      <button type="button" class="botao-secundario" @click="alternarDetalhes">
        {{ detalhesVisiveis ? 'Esconder detalhes' : 'Ver detalhes (v-show)' }}
      </button>

      <!-- TODO 4.3: Conecte @click para emitir 'alternarConclusao' -->
      <button type="button" class="botao-primario">Concluir</button>

      <!-- TODO 4.3: Conecte @click para emitir 'remover' -->
      <button type="button" class="botao-perigo">Remover</button>
    </div>

    <!-- Componente neto usado no Desafio 7 (provide/inject). Passe :topico="props.tarefa.topico" -->
    <SeloDicaContexto topico="Vue 3" />
  </article>
</template>

<style scoped>
.card-tarefa {
  padding: 1.1rem 1.25rem;
  border-radius: 12px;
  background-color: var(--cor-superficie);
  border: 1px solid var(--cor-borda);
  transition: border-color 0.2s ease, opacity 0.2s ease;
}

.card-tarefa--concluida {
  opacity: 0.75;
  border-color: #10b981;
}

.card-tarefa--concluida .card-tarefa__titulo {
  text-decoration: line-through;
  color: var(--cor-texto-suave);
}

.card-tarefa__cabecalho {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 0.75rem;
}

.card-tarefa__titulo {
  margin: 0.35rem 0 0;
  font-size: 1.05rem;
}

.card-tarefa__descricao {
  margin: 0.75rem 0 0;
  font-size: 0.92rem;
  color: var(--cor-texto-suave);
  line-height: 1.5;
}

.card-tarefa__acoes {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-top: 0.9rem;
}

.badge-topico {
  display: inline-block;
  font-size: 0.75rem;
  font-weight: 600;
  padding: 0.15rem 0.55rem;
  border-radius: 999px;
  background-color: #e0e7ff;
  color: #3730a3;
}

.badge-dificuldade {
  font-size: 0.75rem;
  text-transform: uppercase;
  font-weight: 700;
  padding: 0.2rem 0.5rem;
  border-radius: 6px;
  background-color: #f3f4f6;
  color: #4b5563;
}
</style>
