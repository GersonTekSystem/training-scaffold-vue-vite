<script setup lang="ts">
/**
 * ============================================================================
 * DESAFIO 7 — Comunicação em profundidade com provide e inject
 * ============================================================================
 *
 * CONTEXTO NA ÁRVORE DO DOM:
 *   App.vue (avô)  --->  CardTarefa.vue (pai)  --->  SeloDicaContexto.vue (neto)
 *
 * OBJETIVO:
 * Receber o estado `mostrarDicas` e a função `alternarDicas` diretamente do `App.vue`
 * SEM precisar passar props pelo `CardTarefa.vue` (evitando "prop drilling").
 *
 * TODO 7.1: Importe `inject` de `'vue'` e `CHAVE_CONTEXTO_ESTUDO` de `'../models/IContextoEstudo'`.
 *
 * TODO 7.2: Busque o contexto com:
 *           `const contextoEstudo = inject(CHAVE_CONTEXTO_ESTUDO);`
 *
 * TODO 7.3: No <template>, use `v-if="contextoEstudo?.mostrarDicas.value"` para exibir
 *           a caixinha de dica apenas quando o modo de dicas estiver ativado no App.vue.
 *
 * TODO 7.4 (Bônus): No botão "Ocultar dicas", chame `contextoEstudo?.alternarDicas()`
 *           para provar que um componente neto também consegue atualizar o estado do avô!
 */

// Types e Interfaces
/**
 * @property {string} topico - Nome do tópico de Vue associado à tarefa.
 */
interface IProps {
  topico: string;
}

// Props
const props = defineProps<IProps>();
</script>

<template>
  <!-- TODO 7.3: Controle a exibição desta caixa usando v-if com o valor vindo do inject -->
  <div class="selo-dica">
    <span>
      <strong>Dica (Desafio 7 — provide/inject):</strong>
      revise a documentação oficial de <code>{{ props.topico }}</code>.
    </span>

    <!-- TODO 7.4: Adicione @click="contextoEstudo?.alternarDicas()" -->
    <button type="button" class="selo-dica__botao">Ocultar dicas</button>
  </div>
</template>

<style scoped>
.selo-dica {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  margin-top: 0.75rem;
  padding: 0.6rem 0.8rem;
  border-radius: 8px;
  font-size: 0.82rem;
  background-color: #eff6ff;
  border: 1px dashed #93c5fd;
  color: #1e40af;
}

.selo-dica__botao {
  background: transparent;
  border: 1px solid #93c5fd;
  color: #1e40af;
  border-radius: 6px;
  padding: 0.2rem 0.5rem;
  font-size: 0.75rem;
  cursor: pointer;
}

.selo-dica__botao:hover {
  background-color: #dbeafe;
}
</style>
