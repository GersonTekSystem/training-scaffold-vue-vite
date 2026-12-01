<script setup lang="ts">
// Ecossistema
import { ref } from 'vue';

// Types e Interfaces
import type { INovaTarefaPayload, TNivelDificuldade } from '../models/ITarefa';

/**
 * ============================================================================
 * DESAFIO 6 — defineExpose + Template Ref + defineEmits
 * ============================================================================
 *
 * OBJETIVO:
 * 1) Permitir o cadastro de uma nova tarefa emitindo o evento `adicionar` para o pai.
 * 2) Expor os métodos `focarTitulo` e `limparFormulario` usando `defineExpose`
 *    para que o componente pai (`App.vue`) possa chamá-los via `ref` de template!
 *
 * TODO 6.1: Declare o `defineEmits` para emitir o evento `adicionar` com `INovaTarefaPayload`:
 * ```ts
 * type TEmits = {
 *   adicionar: [pPayload: INovaTarefaPayload];
 * };
 * const emit = defineEmits<TEmits>();
 * ```
 *
 * TODO 6.2: Complete a função `enviarFormulario()`:
 *  - Valide se `titulo.value.trim()` não está vazio.
 *  - Emita o evento `adicionar` passando o objeto `INovaTarefaPayload`.
 *  - Chame `limparFormulario()`.
 *
 * TODO 6.3: Exponha `focarTitulo` e `limparFormulario` usando `defineExpose`:
 * ```ts
 * defineExpose({
 *   focarTitulo,
 *   limparFormulario,
 * });
 * ```
 *
 * DICA:
 * No Vue 3 `<script setup>`, tudo é privado por padrão! Sem `defineExpose`,
 * o componente pai não consegue enxergar nem chamar nenhum método interno do filho.
 */

// Reativas
const inputTituloRef = ref<HTMLInputElement | null>(null);
const titulo = ref<string>('');
const topico = ref<string>('');
const dificuldade = ref<TNivelDificuldade>('basico');
const descricao = ref<string>('');
const mensagemErro = ref<string>('');

// Funções
/**
 * @description Coloca o foco do cursor no campo de título do formulário.
 */
function focarTitulo(): void {
  inputTituloRef.value?.focus();
}

/**
 * @description Reseta todos os campos do formulário para o estado inicial.
 */
function limparFormulario(): void {
  titulo.value = '';
  topico.value = '';
  dificuldade.value = 'basico';
  descricao.value = '';
  mensagemErro.value = '';
}

/**
 * @description Valida os dados e envia o payload da nova tarefa ao componente pai.
 */
function enviarFormulario(): void {
  if (!titulo.value.trim()) {
    mensagemErro.value = 'Informe um título para a tarefa antes de adicionar.';
    focarTitulo();
    return;
  }

  const payload: INovaTarefaPayload = {
    titulo: titulo.value,
    topico: topico.value || 'Vue.js',
    dificuldade: dificuldade.value,
    descricao: descricao.value || 'Sem descrição adicional.',
  };

  // TODO 6.2: Substitua este console.log por `emit('adicionar', payload);`
  console.log('TODO 6.2 — Emita este payload para o App.vue:', payload);
  limparFormulario();
}

// TODO 6.3: Chame `defineExpose({ focarTitulo, limparFormulario })` aqui embaixo.
</script>

<template>
  <form class="formulario-tarefa" @submit.prevent="enviarFormulario">
    <h2>Nova tarefa de estudo</h2>

    <div class="formulario-tarefa__grade">
      <div class="campo">
        <label for="novo-titulo">Título *</label>
        <input
          id="novo-titulo"
          ref="inputTituloRef"
          v-model="titulo"
          type="text"
          placeholder="Ex: Praticar computed e watch"
        />
      </div>

      <div class="campo">
        <label for="novo-topico">Tópico</label>
        <input
          id="novo-topico"
          v-model="topico"
          type="text"
          placeholder="Ex: Composition API"
        />
      </div>

      <div class="campo">
        <label for="nova-dificuldade">Dificuldade</label>
        <select id="nova-dificuldade" v-model="dificuldade">
          <option value="basico">Básico</option>
          <option value="intermediario">Intermediário</option>
          <option value="avancado">Avançado</option>
        </select>
      </div>
    </div>

    <div class="campo">
      <label for="nova-descricao">Descrição</label>
      <textarea
        id="nova-descricao"
        v-model="descricao"
        rows="2"
        placeholder="Anote o que você precisa praticar..."
      ></textarea>
    </div>

    <p v-if="mensagemErro" class="mensagem-erro">{{ mensagemErro }}</p>

    <div class="formulario-tarefa__acoes">
      <button type="submit" class="botao-primario">Adicionar tarefa</button>
      <button type="button" class="botao-secundario" @click="limparFormulario">Limpar</button>
    </div>
  </form>
</template>

<style scoped>
.formulario-tarefa {
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: 1.25rem;
  border-radius: 12px;
  background-color: var(--cor-superficie);
  border: 1px solid var(--cor-borda);
}

.formulario-tarefa h2 {
  margin: 0;
  font-size: 1.1rem;
}

.formulario-tarefa__grade {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 0.75rem;
}

.campo {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
}

.campo label {
  font-size: 0.8rem;
  font-weight: 600;
  color: var(--cor-texto-suave);
}

.formulario-tarefa__acoes {
  display: flex;
  gap: 0.5rem;
}

.mensagem-erro {
  margin: 0;
  font-size: 0.85rem;
  color: #dc2626;
}
</style>
