# Relatório de Avaliação Pedagógica — BioLab 2.0 · Expedição Molecular

**Escopo:** qualidade de ensino das 32 aulas, coerência dos 32 laboratórios (minigames), exercícios de fixação, revisão e critérios de avaliação.
**Método:** extração estática e execução controlada de `src/main.js` (harness em Node com DOM/localStorage simulados), gerando um inventário de aulas, missões, questões, quizzes, tarefas práticas, badges e módulos. As referências de linha dos achados correspondem à versão avaliada; as correções aplicadas e suas localizações atuais estão na seção 5.
**Data:** 07/12/2026
**Status:** achados A1–A6 e B1–B4 corrigidos; C1 documentado; C2/C3 sem alteração (decisão de design). Ver seção 5.

---

## 1. Sumário executivo

O conteúdo conceitual é, em geral, correto e bem escrito, e a estrutura de 9 módulos / 32 aulas / 32 laboratórios está internamente consistente (badges, contadores e README batem). Os problemas encontrados são sobretudo de **alinhamento entre proposta, conteúdo e avaliação** — não de erro factual grave.

Pontos mais críticos:

1. **Critério de aprovação contradiz a interface em 20 dos 32 laboratórios.** A tela diz 70%, mas com 3 questões 2/3 = 66,7%, então é preciso acertar 100%.
2. **As estrelas são praticamente inalcançáveis em faixas intermediárias:** 2 estrelas é impossível em 27 dos 32 laboratórios; em 20 deles, passar já garante 3 estrelas.
3. **A revisão embaralha questões que têm numeração fixa no texto** ("1.", "2."), exibindo "3." antes de "1.".
4. **Duas missões do Módulo 1 prometem menos do que cobram:** `cell-organelles` anuncia 4 solicitações e cobra 5; `cell-nucleus` restringe o objetivo ao percurso núcleo→poros→citoplasma, mas cobra DNA mitocondrial.
5. **O Módulo 3 tem questões com 2 opções**, tornando várias etapas adivinháveis por eliminação trivial.

---

## 2. Achados confirmados

### 2.1. Severidade ALTA

#### A1. Aprovação exige 100% em 20 laboratórios, embora a UI prometa 70%
- **Evidência:** `src/main.js:3768`
  ```js
  const passed = pct >= 70 && mg.idx+1 === mg.qs.length && mg.lives > 0;
  ```
  A distribuição de questões por laboratório é: 20 labs com 3 questões, 7 com 4, 4 com 5 e 1 com 7 (total 32).
- **Cálculo:** com 3 questões, 2 acertos = 66,7% < 70 → só passa com 3/3 (100%). Isso afeta **20 dos 32 laboratórios** (todos os Módulos 4 a 9, exceto `yeast-blast`, além de partes dos Módulos 2 e 3).
- **Impacto:** o aluno que domina 2 de 3 conceitos é reprovado, e a mensagem "É necessário acertar pelo menos 70%…" fica factualmente incorreta. Gera frustração e retrabalho justamente em labs curtos.
- **Correção sugerida:** ou alinhar o critério ao número de questões (ex.: `Math.ceil(qs.length * 0.7)`), ou exibir o número real de acertos necessários ("acerte 3 de 3"), ou elevar os labs de 3 para 4–5 questões.

#### A2. Faixas de estrelas geram resultados impossíveis
- **Evidência:** `src/main.js:3769`
  ```js
  const stars = passed ? pct === 100 ? 3 : pct >= 80 ? 2 : 1 : 0;
  ```
- **Cálculo por tamanho:**
  | Questões | Notas que passam | Estrelas possíveis | Problema |
  |---|---|---|---|
  | 3 | 3/3 = 100% | 0 ou 3 | **2 estrelas impossível**; passar = 3 estrelas |
  | 4 | 3/4 = 75%, 4/4 = 100% | 0, 1 ou 3 | **2 estrelas impossível** |
  | 5 | 4/5 = 80%, 5/5 = 100% | 0, 2 ou 3 | 1 estrela impossível |
  | 7 | 5/7 = 71%, 6/7 = 86%, 7/7 | 0, 1, 2 ou 3 | ok |
- **Impacto:** a economia de estrelas não diferencia desempenho em 27/32 labs; em 20 labs "passar" e "gabaritar" dão o mesmo resultado, esvaziando a recompensa.
- **Correção sugerida:** definir bandas proporcionais ao número de questões (ex.: 1★ = passar, 2★ = ≥80% ou perdeu ≤1, 3★ = 100%) ou usar estrelas fixas por poucas questões.

#### A3. Revisão embaralha questões com numeração fixa
- **Evidência:** `src/main.js:4419`
  ```js
  activeReview = mgShuffle(pool);
  ```
  O pool mistura questões de várias aulas e de vários pontos da mesma aula. Várias questões carregam a numeração no próprio texto:
  - `dna-rna-compare`: Q1–Q6 começam com "1.", "2." … "6." (Q7 não numerada).
  - `yeast-blast`: Q1–Q3 começam com "1.", "2.", "3." (Q4 não numerada).
- **Impacto:** a revisão pode mostrar "3. …" antes de "1. …", sugerindo uma ordem que não existe. É o mesmo defeito já corrigido no início do laboratório, mas ainda presente na revisão.
- **Correção sugerida:** (a) remover a numeração do texto das questões e numerar apenas na renderização; ou (b) não embaralhar quando o texto começa com dígito + ponto; ou (c) renderizar a revisão em ordem estável por aula.

#### A4. `cell-organelles` promete 4 solicitações, cobra 5 e o objetivo não cobre a 5ª
- **Evidência:**
  - Brief: "Quatro solicitações chegaram à central…" — `src/main.js:551`
  - Objetivo: "Relacionar produção de ATP, síntese proteica, produção de lipídios e encaminhamento de moléculas." — `src/main.js:551`
  - Descrição do minigame: "Atenda às 4 solicitações…" — `src/main.js:3216`
  - Laboratório tem **5 questões**: as 4 solicitações + Q5 "Uma célula precisa degradar material… Qual organela…?" (lisossomo).
- **Impacto:** a missão anuncia uma tarefa e cobra outra; o lisossomo aparece sem estar no objetivo nem na descrição, quebrando a contrato pedagógico.
- **Correção sugerida:** atualizar brief/goal/gameDesc para "cinco solicitações" incluindo degradação por lisossomo, ou remover a Q5 do lab.

#### A5. `cell-nucleus` restringe o objetivo, mas cobra DNA mitocondrial
- **Evidência:**
  - Objetivo: "Reconhecer o núcleo, os poros nucleares e o citoplasma no percurso geral do mRNA." — `src/main.js:550`
  - Q4: "Qual organela pode possuir DNA próprio além do núcleo?" → mitocôndria.
- **Impacto:** a Q4 é um conteúdo válido (e está no corpo da aula), mas foge do objetivo declarado e do título "Rota do mensageiro". O aluno é avaliado por algo que a missão não anuncia.
- **Correção sugerida:** ampliar o objetivo ("…e reconhecer que mitocôndrias também possuem DNA") ou mover a Q4 para outra missão/quiz.

#### A6. Módulo 3 tem questões com 2–3 opções (adivinhação trivial)
- **Evidência:** distribuição de opções por módulo:
  | Módulo | Média de opções | Mínimo |
  |---|---|---|
  | 1 | 4,45 | 3 |
  | 2 | 4,80 | 4 |
  | **3** | **2,85** | **2** |
  | 4–9 | 4,00 | 4 |
  Exemplos: `nucleotide` Q2 tem 2 opções (Ribose/Desoxirribose); `dna-structure` Q1 tem 2 (Paralela/Antiparalela); `dna-rna-compare` Q1–Q6 têm todas 2 opções (DNA/RNA).
- **Causa:** o padding de alternativas (`MOD1_EXTRA_OPTS`) cobre Módulos 1–2, e `V29_DISTRACTORS` cobre Módulos 4–9; o Módulo 3 não recebe nenhum dos dois.
- **Impacto:** etapas de 2 opções têm 50% de acerto por chute; a avaliação deixa de medir compreensão. Em `dna-rna-compare` isso é agravado porque o formato "DNA ou RNA" é binário por natureza — mas então a nota deveria considerar tentativas/erros, não só a escolha.
- **Correção sugerida:** adicionar distratores plausíveis ao Módulo 3 (mínimo 4 opções), ou reformular `dna-rna-compare` como tarefa de classificação com feedback e critério próprio, não como múltipla escolha binária.

---

### 2.2. Severidade MÉDIA

#### B1. Questões anexadas (`V29_NEW`) não atualizam a proposta da missão
- **Evidência:**
  - `V29_NEW` é anexado depois do padding (`src/main.js:3354`), então acrescenta questões sem revisar descrição/objetivo.
  - `dna-rna-compare`: gameDesc "Classifique rapidamente cada evidência molecular entre DNA e RNA!" — `src/main.js:3317` —, mas a Q7 acrescentada é "ACGT → AGT é exemplo de:" (mutação/deleção), fora do escopo DNA-vs-RNA.
  - `yeast-blast`: objetivo "Avaliar cobertura e identidade em conjunto", mas a Q4 anexada cobra valor E.
- **Impacto:** a última questão de cada lab parece "colada" e introduz um conceito não sinalizado; o aluno não sabe que a missão mudou de assunto.
- **Correção sugerida:** atualizar gameDesc/objetivo para incluir o novo tópico, ou mover essas questões para o quiz de fixação/revisão.

#### B2. Numeração inconsistente dentro da mesma missão
- **Evidência:**
  - `dna-rna-compare`: Q1–Q6 numeradas, Q7 sem número.
  - `yeast-blast`: Q1–Q3 numeradas, Q4 sem número.
- **Impacto:** quebra visual e reforça a sensação de "questão extra" fora do roteiro; combinado com A3, agrava a confusão de ordem.
- **Correção sugerida:** numerar todas ou nenhuma; preferencialmente remover a numeração do texto e gerar no render.

#### B3. Atividades de estudo não cobrem o que o laboratório cobra
- **Evidência (modo estudo vs. lab):**
  | Aula | Atividade de estudo | Questões no lab | Lacuna |
  |---|---|---|---|
  | `nucleotide` | 2 perguntas (`nu1`, `nu2`) | 4 | faltam Q3 (DNA vs RNA) e Q4 (sem fosfato) |
  | `dna-structure` | sintetizador + 1 pergunta de orientação | 5 | faltam C–G, complementar, reverso complementar e replicação semiconservativa |
  | `cell-nucleus` | 3 etapas | 4 | falta Q4 (DNA mitocondrial) |
  | `cell-organelles` | matching com mito, ribossomo, RER, REL, Golgi | 5 | **não inclui lisossomo**, que é a Q5 do lab |
  | `dna-regions` | 3 perguntas | 4 | falta a Q4 anexada (splicing/íntrons) |
  | `gene-expression` | 3 perguntas | 5 | faltam as 2 questões anexadas (transcrição, códon de parada) |
- **Impacto:** o "Exercício de Fixação (Opcional)" deixa de preparar para o lab; o aluno é surpreendido por conteúdos não praticados. Em `cell-organelles`, a atividade de estudo ensina um conjunto e o lab cobra outro.
- **Correção sugerida:** derivar a atividade de estudo de `lesson.gameQs` (como já ocorre nos Módulos 4–9 via `renderStudyPractice`), ou atualizar manualmente as atividades dos Módulos 1–3 para espelhar o lab.

#### B4. Tarefas práticas (`V29_PRACTICE`) repetem questões do laboratório
- **Evidência:** várias tarefas de fixação são quase idênticas a uma questão do lab:
  | Aula | Tarefa prática | Questão do lab |
  |---|---|---|
  | `dna-structure` | "Digite o reverso complementar de 5′–ATGCCA–3′." (resposta TGGCAT) | Q4: "Qual é o reverso complementar de 5′–ATGCCA–3′?" |
  | `dna-regions` | "Durante o splicing, quais regiões são removidas…?" (íntrons) | Q4 anexada: mesma pergunta |
  | `dna-rna-compare` | "ACGT → AGT representa qual tipo de alteração?" (deleção) | Q7 anexada: mesma pergunta |
  | `seq-assembly` | "Una ACGT e GTTA… Digite o contig." (ACGTTA) | mesma montagem |
  | `data-exercise` | "Qual identificador descreve a amostra biológica?" (BioSample) | mesma pergunta |
  | `libs-intro` | "Associe uma tarefa à biblioteca…" (pandas) | mesma associação |
  | `libs-script` | "len(seq[150:250])…" (100) | mesma conta |
- **Impacto:** a atividade opcional perde a função de preparação e vira "gabarito antecipado" do lab, reduzindo o valor formativo e inflando a sensação de domínio.
- **Correção sugerida:** transformar a prática em pré-requisito conceitual genuíno (ex.: `dna-structure` praticar pareamento A–T/C–G antes de pedir o reverso complementar) e reservar a questão equivalente para o lab.

---

### 2.3. Severidade BAIXA

#### C1. Código morto na atividade de estudo de `dna-rna-compare`
- **Evidência:** `src/main.js:2559` usa `${lesson.gameQs ? '' : ...}`. Como `dna-rna-compare` tem `gameQs` e **não** tem gate, no modo estudo o fluxo retorna antes em `renderStudyPractice` (`src/main.js:1967`); o ramo só é usado no cartão de preparação do lab. As 6 afirmações fixas nunca aparecem no estudo.
- **Impacto:** manutenção confusa; se alguém adicionar gate à aula, a atividade de estudo fica vazia.
- **Correção sugerida:** remover o ramo morto ou usar as afirmações como fallback explícito.

#### C2. Revisão amostra poucas questões por aula
- **Evidência:** `src/main.js:4418` — em `final` usa `slice(0,1)` e nos módulos usa `slice(0,2)` questões por aula.
- **Impacto:** a "revisão final" cobre ~1 questão por aula (32 no total), podendo deixar de fora justamente as questões anexadas e os conceitos mais difíceis.
- **Correção sugerida:** amostragem estratificada ou cobertura de todas as aulas com prioridade para erros registrados.

#### C3. `cell-intro` tem 3 opções por design
- **Evidência:** modo figura (`gameFigure`), opções mapeadas para regiões da imagem (`src/main.js:3719` valida `membrane/cytoplasm/nucleus/mito/golgi`).
- **Impacto:** não é defeito; a limitação de opções é intencional. Registrado para não ser confundido com A6.

---

## 3. O que está consistente (pontos fortes)

- **Contagem estrutural correta:** 9 módulos, 32 aulas, 32 laboratórios, 11 badges; os totais por módulo nos badges batem com a quantidade de aulas (`first-step`, `cell-master`, `gene-decoder`, `helix-builder`, `molecular-master`, `seq-analyst`, `yeast-hunter`, `zika-tracker`, `data-hunter`, `tool-master`, `code-biologist`).
- **Gabaritos válidos:** todas as respostas de quiz e minigame existem entre as opções; não há opções duplicadas nem questões duplicadas.
- **Fatos científicos verificados corretamente:** acessos `NM_001179927.1` (ACT1 parcial), `NR_111007.1` (ITS de S. cerevisiae CBS 1171), `AJ229059.1` (ITS de S. paradoxus CBS 432), `GSE68022` → `PRJNA281544`/`SRP057417`, `KJ776791.1/.2`, e `1YAG` cadeia A = actina de levedura.
- **Contadores da UI** (`0/32`, `0 XP`, total de badges) coerentes com o conteúdo.
- **Progressão conceitual** dos Módulos 1→9 é clara e bem graduada.
- **Correção anterior validada:** o laboratório não começa mais na questão "2."; `restoreMission` descarta sessões antigas com ordem embaralhada.

---

## 4. Recomendações priorizadas

| Prioridade | Ação | Achados |
|---|---|---|
| P0 | Alinhar aprovação ao nº de questões ou exibir "acerte X de Y" | A1 |
| P0 | Recalibrar bandas de estrelas por tamanho de lab | A2 |
| P0 | Parar de embaralhar questões numeradas na revisão (ou remover numeração do texto) | A3, B2 |
| P1 | Atualizar brief/goal/gameDesc de `cell-organelles` (5 solicitações + lisossomo) e `cell-nucleus` (DNA mitocondrial) | A4, A5 |
| P1 | Adicionar distratores ao Módulo 3 (mín. 4 opções) ou redesenhar `dna-rna-compare` | A6 |
| P1 | Atualizar proposta das missões que receberam `V29_NEW` (`dna-rna-compare`, `yeast-blast`) | B1 |
| P2 | Fazer atividades de estudo dos Módulos 1–3 espelharem o lab | B3 |
| P2 | Reescrever tarefas práticas para não antecipar a resposta do lab | B4 |
| P3 | Remover código morto de `dna-rna-compare` e revisar amostragem da revisão final | C1, C2 |

---

## 5. Correções aplicadas

Todas as correções foram feitas em `src/main.js`, preservando o estilo do código e sem regravar o conteúdo das aulas.

### 5.1. Critérios de avaliação (A1, A2)

- **Aprovação proporcional:** `mgFinish` agora calcula `need = passNeed(total)` com `passNeed(total) = Math.max(1, Math.round(total * 0.7))` e aprova com `correct >= need`. Assim, labs de 3 questões passam com 2/3 (66,7%), sem exigir 100%.
- **Estrelas por desempenho:** `starsFor(correct, total, passed)` → **3★** com gabarito, **2★** com no máximo 1 erro e **1★** quando aprovado com mais erros. Com isso, **2★ deixou de ser impossível**; a única faixa que pode não ocorrer é 1★ em labs com apenas dois resultados aprovados possíveis (ex.: 3 questões: 2/3 ou 3/3), o que é inevitável.
- **UI coerente:** `renderMissionReady` e a tela de resultado exibem "mínimo de X de Y acertos" / "pelo menos X de Y questões", em vez de "70%".
- Localização atual: helpers em `src/main.js:4412-4417`, `mgFinish` em `src/main.js:3837-3859`, `renderMissionReady` em `src/main.js:4460-4466`.

### 5.2. Numeração e revisão (A3, B2)

- **Normalização na renderização:** o helper `stripQNum` remove prefixos `1.`, `2.` etc. dos enunciados em todos os pontos de exibição: minigame (`3711`), feedback de erros (`3835`), exercício de fixação (`4469`) e revisão espaçada (`4501`).
- A ordem passa a ser comunicada apenas por etapa/posição; a revisão continua embaralhando sem sugerir uma sequência falsa.

### 5.3. Coerência das missões (A4, A5, B1)

- **`cell-organelles`:** brief/goal/gameDesc/hint/okMsg passam a anunciar **5 solicitações**, incluindo degradação por lisossomo.
- **`cell-nucleus`:** objetivo/descrição/dica/feedback passam a incluir explicitamente o **DNA mitocondrial**.
- **`dna-rna-compare`:** descrição e objetivo incluem **substituições e deleções** (variações de sequência).
- **`yeast-blast`:** objetivo inclui o **valor E**.

### 5.4. Distratores do Módulo 3 (A6)

- `MOD1_EXTRA_OPTS` foi estendido para `nucleotide`, `dna-structure`, `rna-structure` e `dna-rna-compare`. Todas as questões do Módulo 3 agora têm **no mínimo 4 opções**:
  - `nucleotide`: 5, 4, 4, 4
  - `dna-structure`: 4, 5, 5, 4, 4
  - `rna-structure`: 5, 5, 5, 5
  - `dna-rna-compare`: 4 em todas as 7 questões
- Em `dna-rna-compare`, o formato DNA/RNA foi mantido, mas recebeu os distratores "Ambas as moléculas" e "Nenhuma das duas", eliminando o chute de 50%.

### 5.5. Alinhamento estudo ↔ laboratório (B3)

Atividades de estudo dos Módulos 1–3 passaram a espelhar o que o lab cobra:

| Aula | Acréscimo no estudo |
|---|---|
| `cell-nucleus` | etapa `cn4` (DNA mitocondrial) |
| `cell-organelles` | pergunta `or5` (lisossomo) |
| `dna-regions` | pergunta `dr4` (splicing/íntrons) |
| `nucleotide` | perguntas `nu3` (DNA vs RNA) e `nu4` (nucleosídeo) |
| `dna-structure` | perguntas `ds-cg`, `ds-rev` e `ds-semi` |

- `gene-expression` já é coberta por `renderStudyPractice` (exibe todas as questões do lab no estudo).
- As verificações correspondentes em `handleVerifyActivity` foram atualizadas para exigir as novas chaves.

### 5.6. Práticas aplicadas sem gabarito antecipado (B4)

`V29_PRACTICE` foi reescrito para usar a mesma habilidade em outro contexto/sequência:

| Aula | Nova prática |
|---|---|
| `dna-structure` | reverso complementar de 5′–GATTAC–3′ → `GTAATC` |
| `dna-rna-compare` | ACGT → ACCT (substituição) |
| `seq-assembly` | TTAC + ACGG → `TTACGG` |
| `data-exercise` | identificador de projeto → `BioProject` |
| `libs-intro` | alinhamento par-a-par → `PairwiseAligner` |
| `libs-script` | último índice de `[150:250]` → `249` |
| `data-zika-reads` | banco de leituras brutas → `SRA` |
| `dna-regions` | definição de região não codificante |

### 5.7. Itens mantidos

- **C1:** o bloco estático de `dna-rna-compare` foi mantido de forma **intencional e documentada** como fallback caso a aula ganhe um gate; no fluxo atual ele não é exibido.
- **C2:** a amostragem da revisão final (1 questão por aula) foi mantida por decisão de design (revisão curta).
- **C3:** `cell-intro` com 3 opções é intencional (modo figura).

### 5.8. Verificação

- `npm run build` conclui com sucesso (Vite).
- Harness reexecutado: 32 aulas, 32 missões, 9 módulos, 11 badges; mínimo de 4 opções confirmado no Módulo 3; `cell-nucleus` com 4 questões e `cell-organelles` com 5.
- QA visual automatizado (Playwright/Chromium) segue indisponível neste ambiente por falta de `libnspr4.so`.

---

## 6. Observações metodológicas

- Os testes Playwright não puderam ser executados neste ambiente por falta de `libnspr4.so` (Chromium). A avaliação foi feita por inspeção estática + harness de execução parcial, o que cobre conteúdo e lógica de avaliação, mas não QA visual.
- `src/styles/app.css` não foi revisado em profundidade; não há achados visuais reportados aqui.
- O build (`npm run build`) conclui com sucesso.
