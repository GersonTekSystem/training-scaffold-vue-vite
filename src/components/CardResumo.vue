<script setup lang="ts">
/**
 * ============================================================================
 * DESAFIO 2 — defineProps com Interface + Reaproveitamento de Componente
 * ============================================================================
 *
 * OBJETIVO:
 * Este componente será reutilizado 3 vezes no App.vue para exibir:
 *  1) Total de tarefas
 *  2) Tarefas concluídas
 *  3) Tarefas pendentes
 *
 * TODO 2.1: Declare uma interface chamada `IProps` com os atributos:
 *  - titulo: string
 *  - valor: number
 *  - destaque?: 'azul' | 'verde' | 'amarelo'  (opcional)
 *
 * TODO 2.2: Receba as props usando `withDefaults(defineProps<IProps>(), { destaque: 'azul' })`
 *           ou apenas `const props = defineProps<IProps>()`.
 *
 * TODO 2.3: No <template> abaixo, substitua os textos fixos pelos valores recebidos em `props`.
 *
 * DICA:
 * ```ts
 * interface IProps {
 *   titulo: string;
 *   valor: number;
 *   destaque?: 'azul' | 'verde' | 'amarelo';
 * }
 *
 * const props = withDefaults(defineProps<IProps>(), {
 *   destaque: 'azul',
 * });
 * ```
 */

// Placeholder temporário apenas para o componente renderizar antes do desafio ser feito.
// Remova estas constantes quando implementar `defineProps`.
const TITULO_PLACEHOLDER = 'Desafio 2: defina props';
const VALOR_PLACEHOLDER = 0;
</script>

<template>
  <!-- TODO 2.3: Aplique a classe dinâmica :class="`card-resumo--${props.destaque}`" -->
  <article class="card-resumo card-resumo--azul">
    <span class="card-resumo__titulo">{{ TITULO_PLACEHOLDER }}</span>
    <strong class="card-resumo__valor">{{ VALOR_PLACEHOLDER }}</strong>
  </article>
</template>

<style scoped>
.card-resumo {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  padding: 1rem 1.25rem;
  border-radius: 12px;
  background-color: var(--cor-superficie);
  border: 1px solid var(--cor-borda);
  border-left: 4px solid var(--cor-primaria);
}

.card-resumo--azul {
  border-left-color: #3b82f6;
}

.card-resumo--verde {
  border-left-color: #10b981;
}

.card-resumo--amarelo {
  border-left-color: #f59e0b;
}

.card-resumo__titulo {
  font-size: 0.85rem;
  color: var(--cor-texto-suave);
}

.card-resumo__valor {
  font-size: 1.75rem;
  line-height: 1.1;
  color: var(--cor-texto);
}
</style>
