# StudyBoard — Projeto de Prática em Vue 3 + TypeScript

Projeto didático enxuto (**apenas Vue 3 + TypeScript**, sem Vue Router, Pinia ou bibliotecas de UI) criado para praticar os principais conceitos cobrados em provas de desenvolvimento web com **Single File Components (SFC)** e **Composition API (`<script setup>`)**.

O projeto já **compila e roda desde o início**, mas está propositalmente incompleto. Sua missão é resolver os **8 desafios** abaixo seguindo os comentários `TODO` em cada arquivo.

---

## Como rodar o projeto

```bash
npm install
npm run dev
```

Para validar se o TypeScript está sem erros enquanto você resolve os desafios:

```bash
npm run build
```

---

## Estrutura de pastas

```txt
src/
├── data/
│   └── tarefas.json                  # Dados mockados simulando um banco/API
├── models/
│   ├── ITarefa.ts                    # Interfaces e types das tarefas
│   └── IContextoEstudo.ts            # Interface e InjectionKey do provide/inject
├── services/
│   └── CTarefaService.ts             # Classe que simula requisições assíncronas ao JSON
├── components/
│   ├── CardResumo.vue                # Desafio 2 (defineProps + reaproveitamento)
│   ├── CardTarefa.vue                # Desafio 4 (defineProps, defineEmits, v-show)
│   ├── BarraFiltros.vue              # Desafio 5 (defineModel)
│   ├── FormularioTarefa.vue          # Desafio 6 (defineExpose + defineEmits)
│   ├── SeloDicaContexto.vue          # Desafio 7 (inject em componente neto)
│   └── CronometroEstudo.vue          # Desafio 8 (onMounted, onUpdated, onUnmounted, watch)
└── App.vue                           # Componente pai que orquestra tudo
```

---

## Roteiro de Desafios

### Desafio 1 — Service mockado, `onMounted` e diretivas `v-if` / `v-else`
- **Arquivos:** `src/App.vue`, `src/services/CTarefaService.ts`, `src/data/tarefas.json`
- **O que fazer:**
  1. Leia `CTarefaService.ts` para entender como ele simula uma chamada HTTP usando `Promise` + `setTimeout` sobre `tarefas.json`.
  2. No `App.vue`, importe `onMounted` de `'vue'` e chame `carregarTarefas()` assim que o componente for montado.
  3. Observe o `v-if` / `v-else-if` / `v-else` no template reagindo a `carregando` e `tarefas.length`.

---

### Desafio 2 — `defineProps` com Interface e Reaproveitamento de Componente
- **Arquivos:** `src/components/CardResumo.vue` e `src/App.vue`
- **O que fazer:**
  1. Em `CardResumo.vue`, crie `interface IProps` (`titulo: string`, `valor: number`, `destaque?: 'azul' | 'verde' | 'amarelo'`) e receba com `defineProps<IProps>()` (ou `withDefaults`).
  2. Exiba as props no template e aplique a classe dinâmica `:class`.
  3. Em `App.vue`, passe valores diferentes para os **3** `<CardResumo />` (Total, Concluídas e Pendentes).

---

### Desafio 3 — Propriedades Computadas (`computed`)
- **Arquivo:** `src/App.vue`
- **O que fazer:**
  1. Importe `computed` de `'vue'`.
  2. Crie `totalTarefas`, `totalConcluidas` e `totalPendentes` derivados de `tarefas.value`.
  3. Crie `tarefasFiltradas` filtrando por `termoBusca` (no `titulo` ou `topico`) e por `filtroStatus` (`'todas' | 'pendentes' | 'concluidas'`).
  4. Conecte os totais nos 3 `<CardResumo />`.

---

### Desafio 4 — `v-for`, `v-show`, `defineProps` e `defineEmits`
- **Arquivos:** `src/components/CardTarefa.vue` e `src/App.vue`
- **O que fazer:**
  1. Em `CardTarefa.vue`, declare `interface IProps` recebendo `tarefa: ITarefa` com `defineProps`.
  2. Declare `defineEmits` para os eventos `alternarConclusao` e `remover`, enviando o `id` da tarefa.
  3. Conecte os dados da tarefa no template, a classe condicional `card-tarefa--concluida`, e observe o `v-show` na descrição.
  4. Em `App.vue`, substitua o `<CardTarefa />` único por um `v-for="tarefa in tarefasFiltradas"` com `:key="tarefa.id"`, passando `:tarefa="tarefa"` e ouvindo `@alternar-conclusao` e `@remover`.

> **Dica de prova:** `v-if` adiciona/remove o elemento do DOM; `v-show` mantém o elemento no DOM e alterna apenas `display: none`.

---

### Desafio 5 — Comunicação Bidirecional com `defineModel`
- **Arquivos:** `src/components/BarraFiltros.vue` e `src/App.vue`
- **O que fazer:**
  1. Em `BarraFiltros.vue`, substitua os `ref` locais `busca` e `status` por `defineModel<string>('busca', { default: '' })` e `defineModel<TFiltroStatus>('status', { default: 'todas' })`.
  2. Em `App.vue`, conecte `v-model:busca="termoBusca"` e `v-model:status="filtroStatus"`.
  3. Teste digitar na busca e trocar o status: a lista filtrada do Desafio 3 deve reagir instantaneamente!

---

### Desafio 6 — `defineExpose` + Template Ref
- **Arquivos:** `src/components/FormularioTarefa.vue` e `src/App.vue`
- **O que fazer:**
  1. Em `FormularioTarefa.vue`, declare `defineEmits` para o evento `adicionar` (`INovaTarefaPayload`) e emita-o em `enviarFormulario()`.
  2. Exponha `focarTitulo` e `limparFormulario` com `defineExpose({ focarTitulo, limparFormulario })`.
  3. Em `App.vue`, adicione `ref="formularioRef"` e `@adicionar="adicionarTarefa"` no `<FormularioTarefa />`.
  4. Na função `focarFormulario()` do `App.vue`, chame `formularioRef.value?.focarTitulo()`.

> **Dica de prova:** No `<script setup>`, tudo é privado por padrão. O pai só consegue chamar métodos de um filho via template ref se o filho usar `defineExpose`.

---

### Desafio 7 — `provide` e `inject` (Evitando Prop Drilling)
- **Arquivos:** `src/models/IContextoEstudo.ts`, `src/App.vue`, `src/components/SeloDicaContexto.vue`
- **Árvore de componentes:** `App.vue` (avô) → `CardTarefa.vue` (pai) → `SeloDicaContexto.vue` (neto)
- **O que fazer:**
  1. Em `App.vue`, use `provide(CHAVE_CONTEXTO_ESTUDO, { mostrarDicas, alternarDicas })`.
  2. Em `SeloDicaContexto.vue`, use `inject(CHAVE_CONTEXTO_ESTUDO)` para controlar a exibição da dica com `v-if` e permitir que o botão interno chame `alternarDicas()`.
  3. Note que `CardTarefa.vue` **não** precisou receber nem repassar `mostrarDicas` por prop!

---

### Desafio 8 — Lifecycle Hooks (`onMounted`, `onUpdated`, `onUnmounted`) e `watch`
- **Arquivos:** `src/components/CronometroEstudo.vue` e `src/App.vue`
- **O que fazer:**
  1. Em `CronometroEstudo.vue`, inicie um `window.setInterval` no `onMounted` para incrementar `segundos` a cada 1 segundo.
  2. Limpe o intervalo no `onUnmounted` com `window.clearInterval` (teste clicar em "Montar/Desmontar cronômetro" no topo e acompanhe no Console do DevTools!).
  3. Use `onUpdated` para observar re-renderizações e `watch(segundos, ...)` para exibir um aviso motivacional a cada 10 segundos.
  4. Em `App.vue`, adicione um `watch` observando `termoBusca` para atualizar `ultimaMensagemLog`.
