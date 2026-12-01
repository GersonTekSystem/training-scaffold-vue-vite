<script setup lang="ts">
// Ecossistema
import { computed, ref } from 'vue';

/**
 * ============================================================================
 * DESAFIO 8 — Lifecycle Hooks (onMounted, onUpdated, onUnmounted) e watch
 * ============================================================================
 *
 * OBJETIVO:
 * Este componente é montado e desmontado pelo `App.vue` usando `v-if`.
 * Ele serve para praticar o ciclo de vida completo de um componente Vue!
 *
 * TODO 8.1: Importe `onMounted`, `onUpdated`, `onUnmounted` e `watch` de `'vue'`.
 *
 * TODO 8.2: No `onMounted`:
 *  - Inicie um `window.setInterval` que soma +1 em `segundos.value` a cada 1000ms.
 *  - Guarde o ID retornado em uma variável `let idIntervalo: number | undefined;`
 *  - Registre uma mensagem no console (ex: `[CronometroEstudo] Montado!`).
 *
 * TODO 8.3: No `onUnmounted`:
 *  - Limpe o temporizador com `window.clearInterval(idIntervalo)`.
 *  - Registre no console `[CronometroEstudo] Desmontado e intervalo limpo!`.
 *  (Pergunta de prova: o que acontece se esquecermos de limpar o setInterval no onUnmounted?)
 *
 * TODO 8.4: No `onUpdated`:
 *  - Observe quando o DOM do componente é atualizado após uma mudança reativa.
 *
 * TODO 8.5: Crie um `watch(segundos, (pNovoValor) => { ... })`:
 *  - A cada 10 segundos (`pNovoValor > 0 && pNovoValor % 10 === 0`), atualize
 *    `mensagemMarco.value` com um aviso motivacional (ex: `Você já estudou ${pNovoValor}s seguidos!`).
 */

// Reativas
const segundos = ref<number>(0);
const mensagemMarco = ref<string>('Inicie o intervalo no onMounted para ver o cronômetro rodar.');

// Computadas
const tempoFormatado = computed<string>(() => {
  const minutos = Math.floor(segundos.value / 60)
    .toString()
    .padStart(2, '0');
  const segundosRestantes = (segundos.value % 60).toString().padStart(2, '0');
  return `${minutos}:${segundosRestantes}`;
});

// Funções
/**
 * @description Zera o contador de segundos do cronômetro.
 */
function zerarCronometro(): void {
  segundos.value = 0;
  mensagemMarco.value = 'Cronômetro zerado!';
}
</script>

<template>
  <section class="cronometro">
    <div class="cronometro__info">
      <span class="cronometro__rotulo">Cronômetro de Estudo (Desafio 8 — Lifecycle & Watch)</span>
      <strong class="cronometro__tempo">{{ tempoFormatado }}</strong>
      <small class="cronometro__marco">{{ mensagemMarco }}</small>
    </div>

    <button type="button" class="botao-secundario" @click="zerarCronometro">Zerar</button>
  </section>
</template>

<style scoped>
.cronometro {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 1rem 1.25rem;
  border-radius: 12px;
  background-color: #ecfdf5;
  border: 1px solid #a7f3d0;
}

.cronometro__info {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.cronometro__rotulo {
  font-size: 0.8rem;
  font-weight: 600;
  color: #065f46;
}

.cronometro__tempo {
  font-size: 1.6rem;
  font-variant-numeric: tabular-nums;
  color: #047857;
}

.cronometro__marco {
  color: #065f46;
}
</style>
