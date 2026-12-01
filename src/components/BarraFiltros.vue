<script setup lang="ts">
// Ecossistema
import { ref } from 'vue';

// Types e Interfaces
import type { TFiltroStatus } from '../models/ITarefa';

/**
 * ============================================================================
 * DESAFIO 5 — Comunicação Bidirecional com defineModel (v-model)
 * ============================================================================
 *
 * OBJETIVO:
 * Permitir que o usuário digite um termo de busca e escolha um status de filtro,
 * mantendo os valores sincronizados automaticamente com o componente pai (App.vue).
 *
 * TODO 5.1: Substitua os `ref` locais abaixo por `defineModel`:
 *  - const busca = defineModel<string>('busca', { default: '' });
 *  - const status = defineModel<TFiltroStatus>('status', { default: 'todas' });
 *
 * TODO 5.2: No App.vue, conecte este componente passando:
 *           `<BarraFiltros v-model:busca="termoBusca" v-model:status="filtroStatus" />`
 *
 * TODO 5.3: Crie uma função `limparFiltros()` que redefine `busca.value = ''` e
 *           `status.value = 'todas'` ao clicar no botão "Limpar".
 *
 * DICA:
 * `defineModel` já cria internamente a prop e o emit `update:nomeDoModel` para você!
 * Quando terminar, você pode remover o import de `ref` se não for mais usado.
 */

// Reativas (temporárias — troque por defineModel no TODO 5.1)
const busca = ref<string>('');
const status = ref<TFiltroStatus>('todas');

// Funções
/**
 * @description Limpa os filtros de busca e status.
 */
function limparFiltros(): void {
  // TODO 5.3: Reatribua os valores padrão de `busca` e `status`.
  busca.value = '';
  status.value = 'todas';
}
</script>

<template>
  <section class="barra-filtros">
    <div class="barra-filtros__campo barra-filtros__campo--busca">
      <label for="filtro-busca">Buscar tarefa ou tópico</label>
      <input
        id="filtro-busca"
        v-model="busca"
        type="text"
        placeholder="Ex: defineProps, v-for, watch..."
      />
    </div>

    <div class="barra-filtros__campo">
      <label for="filtro-status">Status</label>
      <select id="filtro-status" v-model="status">
        <option value="todas">Todas</option>
        <option value="pendentes">Pendentes</option>
        <option value="concluidas">Concluídas</option>
      </select>
    </div>

    <button type="button" class="botao-secundario" @click="limparFiltros">
      Limpar filtros
    </button>
  </section>
</template>

<style scoped>
.barra-filtros {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  gap: 0.75rem;
  padding: 1rem;
  border-radius: 12px;
  background-color: var(--cor-superficie);
  border: 1px solid var(--cor-borda);
}

.barra-filtros__campo {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  min-width: 160px;
}

.barra-filtros__campo--busca {
  flex: 1;
  min-width: 220px;
}

.barra-filtros__campo label {
  font-size: 0.8rem;
  font-weight: 600;
  color: var(--cor-texto-suave);
}
</style>
