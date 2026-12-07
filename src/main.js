import './styles/tailwind.css';
import './styles/app.css';

(() => {
  'use strict';

  const $ = s => document.querySelector(s);
  const $$ = s => [...document.querySelectorAll(s)];
  const STORAGE_KEY = 'biolab_expedicao_v29';

  /* ========================================================================
     DADOS PEDAGÓGICOS COMPLETOS (32 AULAS + 32 MISSÕES + HOTSPOTS INTERATIVOS)
     ======================================================================== */
  const MODULES = [
    {
      index: 1,
      name: 'Módulo 1 · Explorando a célula',
      shortName: 'Módulo 1',
      subtitle: 'Compartimentos, organelas e organização interna da célula eucarionte',
      gradient: 'from-emerald-600 to-teal-700',
      badgeBg: 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300',
      accentHex: '#10b981',
      icon: '🔬'
    },
    {
      index: 2,
      name: 'Módulo 2 · A informação genética',
      shortName: 'Módulo 2',
      subtitle: 'Genes, genoma, DNA não codificante e expressão gênica',
      gradient: 'from-indigo-600 to-violet-700',
      badgeBg: 'bg-indigo-500/15 text-indigo-700 dark:text-indigo-300',
      accentHex: '#6366f1',
      icon: '🧬'
    },
    {
      index: 3,
      name: 'Módulo 3 · DNA e RNA',
      shortName: 'Módulo 3',
      subtitle: 'Nucleotídeos, dupla hélice, complementaridade e tipos de RNA',
      gradient: 'from-amber-600 to-teal-700',
      badgeBg: 'bg-amber-500/15 text-amber-700 dark:text-amber-300',
      accentHex: '#f59e0b',
      icon: '⚗️'
    }
  ];

  const LESSONS = [
    // MÓDULO 1
    {
      id: 'cell-intro',
      moduleIndex: 1,
      module: 'Módulo 1 · Explorando a célula',
      icon: '🧫',
      title: 'A célula eucarionte: visão geral',
      lead: 'A célula é a unidade básica dos seres vivos. Para compreender onde a informação genética está armazenada e como ela é utilizada, primeiro precisamos conhecer a organização interna da célula eucarionte.',
      body: `
<h2>O que caracteriza uma célula eucarionte?</h2>
<p>As células eucariontes possuem um <strong>núcleo delimitado por um envoltório</strong>, onde fica armazenada a maior parte do DNA. Além do núcleo, o interior celular apresenta diferentes estruturas e compartimentos, que desempenham atividades específicas e trabalham de maneira integrada.</p>
<p>Essa organização permite separar processos, concentrar moléculas e coordenar diferentes funções. A célula não funciona como um espaço homogêneo: suas regiões têm composição e tarefas próprias.</p>

<div class="figure-card" data-diagram="cell-eukaryote">
  <div class="flex items-center justify-between flex-wrap gap-2 mb-3">
    <span class="text-xs font-extrabold uppercase tracking-wider" style="color: var(--accent-emerald);">✦ Diagrama Interativo — Clique nas estruturas para inspecionar</span>
    <span class="text-[11px] font-semibold" style="color: var(--ink-muted);">Toque no desenho ou nos botões abaixo</span>
  </div>
  <svg viewBox="0 0 680 370" role="img" aria-label="Esquema simplificado e alinhado de célula eucarionte">
    <!-- Interior do Citoplasma (clicável separadamente da borda da membrana) -->
    <ellipse class="svg-hotspot" data-spot="cytoplasm" cx="340" cy="195" rx="246" ry="123" fill="#e5f3eb"/>
    <!-- Elementos de fundo do citoplasma (filamentos e ribossomos) -->
    <g class="svg-hotspot" data-spot="cytoplasm" opacity="0.72">
      <path d="M135 205q32-20 62 0t56 0M418 118q30-18 56 0t44 0M165 256q28-16 54 0t46 0" fill="none" stroke="#6aa7c7" stroke-width="5" stroke-linecap="round"/>
      <circle cx="242" cy="116" r="3.5" fill="#3b7a99"/>
      <circle cx="255" cy="124" r="3.5" fill="#3b7a99"/>
      <circle cx="496" cy="224" r="3.5" fill="#3b7a99"/>
      <circle cx="212" cy="242" r="3.5" fill="#3b7a99"/>
    </g>

    <!-- Membrana Plasmática (anel externo com área de clique dedicada) -->
    <ellipse class="svg-hotspot" data-spot="membrane" cx="340" cy="195" rx="254" ry="131" fill="none" stroke="#1e7b56" stroke-width="9"/>
    <ellipse class="svg-hotspot" data-spot="membrane" cx="340" cy="195" rx="254" ry="131" fill="none" stroke="transparent" stroke-width="22"/>

    <!-- Núcleo celular (envoltório, poros, cromatina e nucléolo) -->
    <g class="svg-hotspot" data-spot="nucleus">
      <ellipse cx="330" cy="192" rx="74" ry="58" fill="#d8cef2" stroke="#6e5ca0" stroke-width="4.5" stroke-dasharray="18 4"/>
      <path d="M286 186c16-14 34 10 50-6s28 14 44 2M292 210c18-10 32 12 48-2s24 10 38 0" fill="none" stroke="#8b79ba" stroke-width="2.5" stroke-linecap="round"/>
      <circle cx="350" cy="182" r="15" fill="#7c66b0"/>
    </g>

    <!-- Mitocôndrias (com cristas internas) -->
    <g class="svg-hotspot" data-spot="mito" transform="translate(202 134) rotate(-22)">
      <ellipse cx="0" cy="0" rx="32" ry="15" fill="#ecc098" stroke="#a66a41" stroke-width="3"/>
      <path d="M-22 0c4-7 8 7 12 0s8 7 12 0 8 7 12 0 6 5 9 0" fill="none" stroke="#9c5c34" stroke-width="2.2" stroke-linecap="round"/>
    </g>
    <g class="svg-hotspot" data-spot="mito" transform="translate(468 248) rotate(22)">
      <ellipse cx="0" cy="0" rx="30" ry="14" fill="#ecc098" stroke="#a66a41" stroke-width="3"/>
      <path d="M-20 0c4-6 8 6 11 0s8 6 11 0 8 6 11 0" fill="none" stroke="#9c5c34" stroke-width="2.2" stroke-linecap="round"/>
    </g>

    <!-- Complexo de Golgi (cisternas empilhadas e vesículas) -->
    <g class="svg-hotspot" data-spot="golgi">
      <path d="M430 164q32-16 58 0M427 175q35-16 64 0M430 186q32-16 58 0M435 197q27-13 48 0" fill="none" stroke="#1f8a68" stroke-width="5.5" stroke-linecap="round"/>
      <circle cx="497" cy="168" r="4.5" fill="#1f8a68"/>
      <circle cx="496" cy="188" r="4" fill="#1f8a68"/>
    </g>

    <!-- Rótulos e linhas de apontamento exatamente alinhadas às estruturas -->
    <g font-size="13" fill="#1e3a31" font-weight="800">
      <!-- 1. Membrana plasmática -> ponta exatamente na borda da membrana (145, 110) -->
      <rect x="18" y="14" width="174" height="26" rx="8" fill="#ffffff" stroke="#1e7b56" stroke-width="1.8"/>
      <text class="svg-hotspot" data-spot="membrane" x="105" y="31" text-anchor="middle">Membrana plasmática</text>
      <path d="M118 40L145 110" stroke="#1e7b56" stroke-width="2.2" stroke-linecap="round"/>
      <circle cx="145" cy="110" r="4.5" fill="#1e7b56" stroke="#ffffff" stroke-width="1.5"/>

      <!-- 2. Citoplasma -> ponta claramente no interior do citoplasma (496, 128) -->
      <rect x="518" y="14" width="136" height="26" rx="8" fill="#ffffff" stroke="#3b7a99" stroke-width="1.8"/>
      <text class="svg-hotspot" data-spot="cytoplasm" x="586" y="31" text-anchor="middle">Citoplasma</text>
      <path d="M565 40L496 128" stroke="#3b7a99" stroke-width="2.2" stroke-linecap="round"/>
      <circle cx="496" cy="128" r="4.5" fill="#3b7a99" stroke="#ffffff" stroke-width="1.5"/>

      <!-- 3. Mitocôndrias -> ponta diretamente na mitocôndria superior esquerda (196, 146) -->
      <rect x="18" y="330" width="136" height="26" rx="8" fill="#ffffff" stroke="#a66a41" stroke-width="1.8"/>
      <text class="svg-hotspot" data-spot="mito" x="86" y="347" text-anchor="middle">Mitocôndrias</text>
      <path d="M104 330L196 146" stroke="#a66a41" stroke-width="2.2" stroke-linecap="round"/>
      <circle cx="196" cy="146" r="4.5" fill="#a66a41" stroke="#ffffff" stroke-width="1.5"/>

      <!-- 4. Núcleo -> ponta exatamente na borda inferior do envoltório nuclear (330, 250) -->
      <rect x="282" y="334" width="96" height="26" rx="8" fill="#ffffff" stroke="#6e5ca0" stroke-width="1.8"/>
      <text class="svg-hotspot" data-spot="nucleus" x="330" y="351" text-anchor="middle">Núcleo</text>
      <path d="M330 334L330 250" stroke="#6e5ca0" stroke-width="2.2" stroke-linecap="round"/>
      <circle cx="330" cy="250" r="4.5" fill="#6e5ca0" stroke="#ffffff" stroke-width="1.5"/>

      <!-- 5. Complexo de Golgi -> ponta diretamente nas cisternas do Golgi (459, 194) -->
      <rect x="498" y="330" width="164" height="26" rx="8" fill="#ffffff" stroke="#1f8a68" stroke-width="1.8"/>
      <text class="svg-hotspot" data-spot="golgi" x="580" y="347" text-anchor="middle">Complexo de Golgi</text>
      <path d="M558 330L459 194" stroke="#1f8a68" stroke-width="2.2" stroke-linecap="round"/>
      <circle cx="459" cy="194" r="4.5" fill="#1f8a68" stroke="#ffffff" stroke-width="1.5"/>
    </g>
  </svg>
  <div class="flex flex-wrap justify-center gap-1.5 mt-3">
    <button type="button" class="chip-btn text-xs py-1.5 px-3" data-spot-btn="membrane">Membrana plasmática</button>
    <button type="button" class="chip-btn text-xs py-1.5 px-3" data-spot-btn="nucleus">Núcleo</button>
    <button type="button" class="chip-btn text-xs py-1.5 px-3" data-spot-btn="cytoplasm">Citoplasma</button>
    <button type="button" class="chip-btn text-xs py-1.5 px-3" data-spot-btn="mito">Mitocôndrias</button>
    <button type="button" class="chip-btn text-xs py-1.5 px-3" data-spot-btn="golgi">Complexo de Golgi</button>
  </div>
  <div class="diagram-inspector mt-3 p-4 rounded-2xl border text-xs sm:text-sm leading-relaxed" style="background: var(--bg-surface-alt); border-color: var(--border-color); color: var(--ink-secondary);">
    <strong style="color: var(--accent-emerald);">Inspetor Visual Detalhado:</strong> Clique em qualquer estrutura da célula acima ou nos botões para abrir uma ficha completa sobre o que ela é, o que faz e sua conexão com a Biologia Molecular.
  </div>
  <p class="text-[11px] text-center mt-2.5" style="color: var(--ink-muted);">Representação esquemática de uma célula eucarionte. Os tamanhos, as formas e as posições não estão em escala.</p>
</div>

<h2>Compartimentos e integração</h2>
<p>A <strong>membrana plasmática</strong> delimita a célula e controla as trocas com o meio. O espaço interno reúne o citoplasma e o núcleo. No citoplasma ficam o citosol e diversas estruturas; no núcleo está a maior parte do DNA das células eucariontes.</p>
<p>As organelas executam tarefas diferentes, como produção de energia, síntese de moléculas e processamento de substâncias. O citoesqueleto ajuda a manter a forma celular e a movimentar materiais no interior da célula.</p>
<div class="callout-box callout-info"><strong>Ideia central:</strong> a organização em compartimentos não significa que cada estrutura trabalhe isoladamente. As atividades celulares dependem da comunicação e da cooperação entre essas partes.</div>
<h2>Por que isso importa para a Biologia Molecular?</h2>
<p>Conhecer a célula ajuda a localizar processos moleculares. Por exemplo, o DNA nuclear fica no núcleo, enquanto os ribossomos podem atuar no citoplasma. Essa separação espacial será importante quando estudarmos como a informação genética é utilizada.</p>
<h2>Tipos de célula: uma comparação rápida</h2><p>O desenho representa uma célula animal típica. Células vegetais também possuem parede celular, grandes vacúolos e, em tecidos fotossintéticos, cloroplastos. Fungos, como leveduras, têm parede celular, mas não cloroplastos. Bactérias são procariontes: não possuem núcleo delimitado; seu DNA fica principalmente no nucleoide. Essa diferença ajuda a interpretar dados de genomas de organismos distintos.</p>`,
      activity: 'cell-map'
    },
    {
      id: 'cell-regions',
      moduleIndex: 1,
      module: 'Módulo 1 · Explorando a célula',
      icon: '🧩',
      title: 'Membrana, citoplasma e citoesqueleto',
      lead: 'A membrana delimita a célula, enquanto o citoplasma reúne o conteúdo celular localizado fora do núcleo. Dentro dele, o citosol e o citoesqueleto têm características e funções próprias.',
      body: `
<h2>Membrana plasmática: limite e comunicação</h2>
<p>A membrana plasmática forma uma barreira que separa o interior celular do ambiente externo. Ela não é uma parede completamente fechada: regula a entrada e a saída de substâncias, contribuindo para manter condições adequadas ao funcionamento da célula.</p>
<p>Essa regulação permite, por exemplo, captar nutrientes, liberar produtos e controlar a concentração de íons e outras moléculas. A membrana também participa de processos de reconhecimento e comunicação com o meio.</p>
<h2>Citoplasma: o espaço interno fora do núcleo</h2>
<p>O termo <strong>citoplasma</strong> se refere ao conteúdo celular localizado entre a membrana plasmática e o núcleo. Ele inclui o citosol e as estruturas que ficam fora do núcleo, como organelas e elementos do citoesqueleto.</p>
<h3>Citosol não é uma organela</h3>
<p>O <strong>citosol</strong> é a parte fluida do citoplasma, formada principalmente por água e por substâncias dissolvidas. Nele ocorrem diversas reações químicas, incluindo etapas de vias metabólicas como a glicólise. Portanto, citosol é um componente do citoplasma, não uma estrutura independente equivalente a uma organela.</p>
<h3>Citoesqueleto: sustentação e movimento</h3>
<p>O <strong>citoesqueleto</strong> é uma rede de estruturas proteicas que contribui para a forma da célula, organiza componentes internos e participa do transporte e do movimento de materiais. Também tem importância na divisão celular e em mudanças na forma celular.</p>
<div class="callout-box callout-note"><strong>Como não confundir:</strong> citoplasma é o conjunto da região fora do núcleo; citosol é sua porção fluida; citoesqueleto é uma rede estrutural presente nessa região.</div>
<h2>Uma comparação cotidiana</h2>
<p>Imagine uma oficina: a membrana corresponde ao limite que controla entradas e saídas; o citoplasma é a área de trabalho; o citosol é o meio fluido onde várias reações acontecem; e o citoesqueleto funciona como uma estrutura interna que ajuda a organizar e movimentar materiais. A analogia ajuda a visualizar as relações, mas não substitui as definições biológicas.</p>`,
      activity: 'cell-regions'
    },
    {
      id: 'cell-nucleus',
      moduleIndex: 1,
      module: 'Módulo 1 · Explorando a célula',
      icon: '🚪',
      title: 'Núcleo: onde fica a maior parte do DNA',
      lead: 'O núcleo abriga a maior parte do material genético da célula eucarionte. Seu envoltório possui poros que regulam a passagem de moléculas entre núcleo e citoplasma.',
      body: `
<h2>O núcleo e o material genético</h2>
<p>Nas células eucariontes, a maior parte do DNA está no núcleo, organizado em cromossomos. Essa organização permite compactar grandes moléculas de DNA e manter a informação genética associada a proteínas e outras estruturas.</p>
<h2>Envoltório nuclear e poros</h2>
<p>O núcleo é delimitado pelo <strong>envoltório nuclear</strong>, formado por membranas. Nele existem poros nucleares, estruturas que controlam a passagem de moléculas entre o núcleo e o citoplasma. Essa comunicação é essencial porque algumas etapas relacionadas à informação genética ocorrem em compartimentos diferentes.</p>
<h2>O percurso do RNA mensageiro</h2>
<p>Genes nucleares podem ser utilizados para produzir RNA no núcleo. Depois de passar por etapas de processamento, o RNA mensageiro (mRNA) pode atravessar os poros nucleares e chegar ao citoplasma, onde encontra ribossomos que participam da produção de proteínas.</p>

<div class="figure-card" data-diagram="mrna-flow">
  <div class="flex items-center justify-between flex-wrap gap-2 mb-3">
    <span class="text-xs font-extrabold uppercase tracking-wider" style="color: var(--accent-emerald);">✦ Fluxo Espacial Interativo — Clique nas etapas</span>
    <span class="text-[11px] font-semibold" style="color: var(--ink-muted);">Núcleo → Poros → Citoplasma</span>
  </div>
  <svg viewBox="0 0 620 190" role="img" aria-label="Fluxo simplificado do núcleo para o citoplasma">
    <g class="svg-hotspot" data-spot="step-nucleus">
      <rect x="10" y="35" width="175" height="112" rx="14" fill="#eee9f8" stroke="#806ca9" stroke-width="3"/>
      <text x="97" y="64" text-anchor="middle" fill="#44365f" font-size="17" font-weight="700">Núcleo</text>
      <text x="97" y="92" text-anchor="middle" fill="#44365f" font-size="12">DNA e produção</text>
      <text x="97" y="109" text-anchor="middle" fill="#44365f" font-size="12">de RNA</text>
    </g>
    <path d="M185 90H420" stroke="#25835d" stroke-width="4" stroke-linecap="round"/>
    <path d="M407 78L422 90L407 102" fill="none" stroke="#25835d" stroke-width="4"/>
    <g class="svg-hotspot" data-spot="step-pores">
      <circle cx="296" cy="90" r="16" fill="#f59e0b" stroke="#92400e" stroke-width="2.5"/>
      <text x="296" y="128" text-anchor="middle" fill="#64748b" font-size="12" font-weight="700">Poros nucleares</text>
    </g>
    <g class="svg-hotspot" data-spot="step-cytoplasm">
      <rect x="430" y="35" width="180" height="112" rx="14" fill="#e4f2ea" stroke="#26845e" stroke-width="3"/>
      <text x="520" y="64" text-anchor="middle" fill="#24513b" font-size="17" font-weight="700">Citoplasma</text>
      <text x="520" y="92" text-anchor="middle" fill="#24513b" font-size="12">mRNA e</text>
      <text x="520" y="109" text-anchor="middle" fill="#24513b" font-size="12">ribossomos</text>
    </g>
  </svg>
  <div class="diagram-inspector mt-3 p-3.5 rounded-xl border text-xs leading-relaxed" style="background: var(--bg-surface-alt); border-color: var(--border-color); color: var(--ink-secondary);">
    <strong style="color: var(--accent-emerald);">Rota do Mensageiro:</strong> Clique no <em>Núcleo</em>, nos <em>Poros nucleares</em> ou no <em>Citoplasma</em> para acompanhar o deslocamento do mRNA.
  </div>
  <p class="text-[11px] text-center mt-2.5" style="color: var(--ink-muted);">Esquema conceitual do transporte do RNA mensageiro. Não representa todos os passos moleculares.</p>
</div>

<div class="callout-box callout-warning"><strong>Atenção:</strong> este percurso é uma visão geral de localização. Os conceitos de transcrição, processamento e tradução são retomados de forma introdutória na aula Expressão gênica.</div>
<h2>DNA e organização do núcleo</h2><p>No núcleo, o DNA associa-se a proteínas, como histonas, formando a cromatina. Mitocôndrias também possuem DNA próprio; cloroplastos, quando presentes, também. Por isso um banco de dados pode conter sequências nucleares, mitocondriais ou de cloroplastos.</p>`,
      activity: 'cell-nucleus'
    },
    {
      id: 'cell-organelles',
      moduleIndex: 1,
      module: 'Módulo 1 · Explorando a célula',
      icon: '⚙️',
      title: 'Organelas e divisão de tarefas',
      lead: 'As organelas compartimentalizam atividades celulares. Conhecer suas funções ajuda a compreender como a célula produz energia, sintetiza moléculas e encaminha substâncias.',
      body: `
<h2>Mitocôndrias: produção de ATP</h2>
<p>As mitocôndrias participam da respiração celular e da produção de ATP, uma molécula que funciona como fonte imediata de energia para muitas atividades da célula. Sua estrutura interna possui membranas e compartimentos que abrigam etapas desse processo.</p>
<h2>Ribossomos e retículo endoplasmático rugoso</h2>
<p>Os <strong>ribossomos</strong> são estruturas responsáveis pela síntese de proteínas. Alguns ficam livres no citoplasma; outros estão associados ao retículo endoplasmático rugoso (RER). Ribossomos ligados ao RER sintetizam proteínas que podem seguir para secreção, membranas ou determinados compartimentos celulares.</p>
<h2>Retículo endoplasmático liso</h2>
<p>O retículo endoplasmático liso (REL) participa da produção de lipídios e de outras funções que variam conforme o tipo celular. Diferentemente do RER, não apresenta ribossomos aderidos à sua superfície.</p>
<h2>Complexo de Golgi</h2>
<p>O complexo de Golgi modifica, organiza e encaminha proteínas e lipídios. Ele recebe materiais vindos do retículo endoplasmático e contribui para direcioná-los aos locais onde serão utilizados ou liberados.</p>
<table class="bio-table">
  <thead><tr><th>Estrutura</th><th>Função destacada</th></tr></thead>
  <tbody>
    <tr><td><strong>Mitocôndria</strong></td><td>Produção de ATP na respiração celular.</td></tr>
    <tr><td><strong>Ribossomo</strong></td><td>Síntese de proteínas.</td></tr>
    <tr><td><strong>Retículo endoplasmático rugoso</strong></td><td>Síntese de proteínas associadas à via secretora e de membranas.</td></tr>
    <tr><td><strong>Retículo endoplasmático liso</strong></td><td>Produção de lipídios.</td></tr>
    <tr><td><strong>Complexo de Golgi</strong></td><td>Modificação e encaminhamento de proteínas e lipídios.</td></tr>
  </tbody>
</table>
<div class="callout-box callout-info"><strong>Integração:</strong> uma proteína destinada à secreção pode ser sintetizada por ribossomos associados ao RER, processada no sistema de endomembranas e encaminhada pelo complexo de Golgi.</div>
<h2>Outros compartimentos</h2><p>Lisossomos degradam materiais; peroxissomos participam de reações de oxidação e da quebra de peróxido de hidrogênio. Vacúolos armazenam materiais e participam do equilíbrio celular; cloroplastos realizam fotossíntese em plantas e algas. As organelas variam conforme o organismo e o tipo celular.</p>`,
      activity: 'cell-organelles'
    },
    {
      id: 'cell-review',
      moduleIndex: 1,
      module: 'Módulo 1 · Explorando a célula',
      icon: '🏆',
      title: 'Revisão: diagnóstico celular',
      lead: 'Agora reúna os conceitos do módulo. O objetivo é diferenciar compartimentos, estruturas e organelas a partir de suas funções.',
      body: `
<h2>Antes de responder</h2>
<p>Retome as relações fundamentais: a membrana controla as trocas; o citoplasma inclui o citosol e estruturas fora do núcleo; o núcleo abriga a maior parte do DNA; e as organelas desempenham tarefas especializadas. Use essas relações para interpretar cada situação.</p>
<div class="callout-box callout-info"><strong>Dica de estudo:</strong> tente explicar em voz alta por que cada estrutura é a resposta mais adequada. Compreender a função é mais importante do que memorizar apenas o nome.</div>`,
      activity: 'cell-review'
    },

    // MÓDULO 2
    {
      id: 'mol-intro',
      moduleIndex: 2,
      module: 'Módulo 2 · A informação genética',
      icon: '🧭',
      title: 'O que investiga a Biologia Molecular?',
      lead: 'A Biologia Molecular estuda como moléculas dos sistemas biológicos interagem e controlam processos da vida. Seu foco inclui como as células armazenam, interpretam e utilizam informação genética.',
      body: `
<h2>Uma perspectiva molecular da vida</h2>
<p>A Biologia Molecular investiga os processos biológicos em escala molecular. Ela procura compreender como moléculas interagem para manter o funcionamento dos organismos, desde o armazenamento da informação hereditária até a produção de moléculas funcionais.</p>
<p>Essa área se relaciona diretamente com a <strong>Genética</strong>, que estuda a hereditariedade e a variação; com a <strong>Bioquímica</strong>, que investiga as moléculas e reações químicas dos seres vivos; e com a <strong>Biologia Celular</strong>, que estuda a organização e o funcionamento das células.</p>
<h2>Informação genética</h2>
<p>A informação genética está registrada na sequência de nucleotídeos do material genético. A ordem dessas unidades guarda instruções que podem ser utilizadas pela célula. A informação não é representada apenas pela presença de determinadas moléculas, mas também pela sequência em que seus componentes aparecem.</p>
<h2>Como essa informação se relaciona ao funcionamento celular?</h2>
<p>As células utilizam informação genética para produzir RNAs e proteínas. As proteínas, por sua vez, participam de funções estruturais, regulatórias e catalíticas. Alguns RNAs também exercem funções próprias, sem serem convertidos em proteínas.</p>
<div class="callout-box callout-example"><div class="callout-title">Exemplo de encadeamento conceitual</div><p class="mb-0">Material genético → informação organizada em sequências → utilização da informação → produção de RNA ou proteína → participação em funções celulares.</p></div>
<h2>Da Biologia Molecular à Bioinformática</h2>
<p>A Bioinformática utiliza métodos computacionais para armazenar, organizar e analisar dados biológicos, incluindo sequências de DNA, RNA e proteínas. Para interpretar esses dados corretamente, é necessário compreender o significado biológico das sequências e das moléculas analisadas.</p>`,
      activity: 'mol-intro'
    },
    {
      id: 'gene-genome',
      moduleIndex: 2,
      module: 'Módulo 2 · A informação genética',
      icon: '📚',
      title: 'Genes e genoma',
      lead: 'Gene e genoma são conceitos relacionados, mas não equivalentes. Um gene é uma unidade de informação genética; o genoma corresponde ao conjunto do material genético de um organismo.',
      body: `
<h2>O que é um gene?</h2>
<p>Um <strong>gene</strong> é uma unidade de informação genética registrada no material genético. Ele pode originar um RNA funcional ou um RNA que será utilizado na produção de uma proteína. Portanto, nem todo gene tem como produto final uma proteína.</p>
<p>O termo gene descreve uma unidade funcional de informação, e não simplesmente qualquer trecho de DNA escolhido ao acaso. A organização e os limites de genes variam entre organismos e entre diferentes tipos de genes.</p>
<h2>O que é genoma?</h2>
<p>O <strong>genoma</strong> é o conjunto do material genético de um organismo. Ele inclui genes e regiões que não codificam proteínas, mas que podem desempenhar funções regulatórias, estruturais ou outras atividades.</p>

<div class="figure-card" data-diagram="genome-gene">
  <div class="flex items-center justify-between flex-wrap gap-2 mb-3">
    <span class="text-xs font-extrabold uppercase tracking-wider" style="color: var(--accent-emerald);">✦ Escala Conceitual — Clique nos blocos</span>
    <span class="text-[11px] font-semibold" style="color: var(--ink-muted);">Genoma vs. Gene</span>
  </div>
  <svg viewBox="0 0 620 205" role="img" aria-label="Relação entre genoma e gene">
    <rect x="12" y="22" width="596" height="160" rx="14" fill="#edf5ef" stroke="#7caa8e" stroke-width="2"/>
    <text x="34" y="50" fill="#285a3e" font-size="18" font-weight="700">Genoma: conjunto do material genético</text>
    <g class="svg-hotspot" data-spot="noncoding-region">
      <rect x="40" y="82" width="150" height="54" rx="9" fill="#9bb9a4"/>
      <text x="115" y="113" text-anchor="middle" fill="#173d2c" font-size="13" font-weight="700">Outras regiões</text>
    </g>
    <g class="svg-hotspot" data-spot="gene-unit">
      <rect x="198" y="82" width="170" height="54" rx="9" fill="#108a65"/>
      <text x="283" y="114" text-anchor="middle" fill="white" font-size="15" font-weight="700">Gene</text>
    </g>
    <g class="svg-hotspot" data-spot="noncoding-region">
      <rect x="376" y="82" width="204" height="54" rx="9" fill="#9bb9a4"/>
      <text x="478" y="113" text-anchor="middle" fill="#173d2c" font-size="13" font-weight="700">Outras regiões</text>
    </g>
    <text x="310" y="164" text-anchor="middle" fill="#496254" font-size="11">Esquema ilustrativo, sem escala</text>
  </svg>
  <div class="diagram-inspector mt-3 p-3.5 rounded-xl border text-xs leading-relaxed" style="background: var(--bg-surface-alt); border-color: var(--border-color); color: var(--ink-secondary);">
    <strong style="color: var(--accent-emerald);">Comparador de Escala:</strong> Clique em <em>Gene</em> ou em <em>Outras regiões</em> para entender como se organizam dentro do genoma.
  </div>
  <p class="text-[11px] text-center mt-2.5" style="color: var(--ink-muted);">O genoma inclui genes e outras regiões do material genético.</p>
</div>

<h2>Uma distinção importante</h2>
<p>Todo gene faz parte do genoma, mas o genoma não é formado apenas por genes codificadores de proteínas. A distinção ajuda a evitar a ideia incorreta de que todo o DNA tem a mesma função.</p>
<div class="callout-box callout-note"><strong>Para guardar:</strong> gene = unidade de informação; genoma = conjunto do material genético do organismo.</div>`,
      activity: 'gene-genome'
    },
    {
      id: 'dna-regions',
      moduleIndex: 2,
      module: 'Módulo 2 · A informação genética',
      icon: '🗺️',
      title: 'Nem todo DNA codifica proteínas',
      lead: 'O DNA possui regiões com funções diferentes. Algumas estão associadas à produção de RNAs ou proteínas; outras participam da regulação, organização cromossômica ou de outras funções.',
      body: `
<h2>DNA codificante e não codificante</h2>
<p>É comum associar DNA diretamente à produção de proteínas, mas essa associação é incompleta. Apenas parte do material genético contém informação que será traduzida em proteínas. Outras regiões não codificam proteínas e, ainda assim, podem ser biologicamente importantes.</p>
<h2>Regulação da atividade gênica</h2>
<p>Algumas regiões do DNA participam do controle da atividade dos genes. Elas podem influenciar quando, onde ou em que intensidade determinada informação será utilizada. Isso contribui para que diferentes células utilizem conjuntos distintos de genes, mesmo quando possuem o mesmo genoma.</p>
<h2>Organização dos cromossomos e outras funções</h2>
<p>Partes do DNA também contribuem para a organização e manutenção dos cromossomos. Além disso, existem regiões associadas a RNAs funcionais e a outros processos. Não é adequado atribuir uma única função a todo o DNA não codificante: suas funções são diversas e algumas regiões ainda são objeto de investigação.</p>
<div class="callout-box callout-warning"><strong>Evite esta conclusão:</strong> “Se não codifica proteína, então não serve para nada.” A ausência de codificação proteica não implica ausência de função.</div>
<h2>Uma representação simplificada</h2>
<p>Imagine uma região de DNA como um mapa com trechos que podem desempenhar papéis distintos: um trecho pode participar da regulação; outro pode integrar um gene; e outros podem contribuir para a organização cromossômica ou ter outras funções. Esse mapa é conceitual — a organização real é mais complexa e varia.</p>
<h2>Como reconhecer regiões do genoma</h2><p>Promotores ajudam a controlar a transcrição; íntrons são removidos de muitos RNAs durante o processamento; éxons são regiões mantidas no RNA maduro (nem todos codificam proteína). Regiões intergênicas ficam entre genes e podem conter elementos regulatórios e sequências repetitivas. Nem toda região não codificante tem função conhecida. Anotações em bancos de dados ajudam a localizar esses elementos.</p>`,
      activity: 'dna-regions'
    },
    {
      id: 'gene-expression',
      moduleIndex: 2,
      module: 'Módulo 2 · A informação genética',
      icon: '⚡',
      title: 'Expressão gênica',
      lead: 'Expressão gênica é o processo pelo qual a informação de um gene é utilizada para produzir um RNA ou uma proteína. Esse processo permite que a célula use informações conforme suas necessidades.',
      body: `
<h2>O que significa expressar um gene?</h2>
<p>Um gene contém informação que pode ser utilizada pela célula. Quando essa informação é expressa, ela dá origem a um produto funcional. Esse produto pode ser um RNA com função própria ou um RNA que participa da produção de uma proteína.</p>
<h2>Nem todo gene produz uma proteína</h2>
<p>Alguns genes originam RNAs funcionais que desempenham suas atividades sem serem traduzidos em proteínas. Outros genes originam RNAs que servem de intermediários para a produção de proteínas. Essa diferença ajuda a compreender a diversidade de funções dos RNAs.</p>
<h2>A expressão varia conforme as necessidades celulares</h2>
<p>As células não utilizam todos os genes com a mesma intensidade em todos os momentos. O padrão de expressão pode mudar de acordo com o tipo celular, o estágio de desenvolvimento ou as condições do ambiente. Essa regulação permite respostas coordenadas e especialização celular.</p>
<div class="callout-box callout-example"><div class="callout-title">Exemplo conceitual</div><p class="mb-0">Uma célula pode aumentar a utilização de determinados genes quando precisa produzir mais de uma proteína ou RNA relacionado a uma função. O importante, neste momento, é reconhecer que expressão gênica significa utilizar a informação de um gene para gerar um produto funcional.</p></div>
<div class="callout-box callout-info"><strong>Limite desta aula:</strong> aqui estudamos o significado de expressão gênica. Os conceitos essenciais são apresentados abaixo e a replicação é retomada na aula de DNA.</div>
<h2>Do DNA ao RNA e à proteína</h2><p>Na <strong>transcrição</strong>, uma fita de DNA serve de molde para produzir RNA. Em muitos genes eucariontes, o RNA inicial passa por <strong>processamento</strong>, incluindo splicing, que remove íntrons e une éxons. Na <strong>tradução</strong>, o ribossomo lê o mRNA em grupos de três bases (códons) e une aminoácidos. Esse fluxo DNA → RNA → proteína é a ideia central para interpretar sequências; genes de RNAs funcionais não precisam passar pela tradução.</p><div class="callout-box callout-example"><div class="callout-title">Exemplo didático</div><pre>DNA codificante 5′ ATG GCT TAA 3′
mRNA            5′ AUG GCU UAA 3′
Proteína           Met — Ala — parada</pre><p>Na tabela genética padrão, AUG pode iniciar a tradução; UAA, UAG e UGA são códons de parada. Existem exceções ao código padrão, por exemplo em mitocôndrias.</p></div>`,
      activity: 'gene-expression'
    },

    // MÓDULO 3
    {
      id: 'nucleotide',
      moduleIndex: 3,
      module: 'Módulo 3 · DNA e RNA',
      icon: '🧱',
      title: 'Nucleotídeos: as unidades de DNA e RNA',
      lead: 'DNA e RNA são moléculas formadas por cadeias de nucleotídeos. Cada nucleotídeo possui três componentes: um grupo fosfato, um açúcar e uma base nitrogenada.',
      body: `
<h2>O que é um nucleotídeo?</h2>
<p>Um <strong>nucleotídeo</strong> é a unidade que se repete para formar as cadeias de DNA e RNA. Ele é constituído por três partes: um grupo fosfato, um açúcar de cinco carbonos (pentose) e uma base nitrogenada.</p>

<div class="figure-card" data-diagram="nucleotide-parts">
  <div class="flex items-center justify-between flex-wrap gap-2 mb-3">
    <span class="text-xs font-extrabold uppercase tracking-wider" style="color: var(--accent-emerald);">✦ Arquitetura do Nucleotídeo — Clique nos 3 blocos</span>
    <span class="text-[11px] font-semibold" style="color: var(--ink-muted);">Fosfato + Pentose + Base</span>
  </div>
  <svg viewBox="0 0 600 205" role="img" aria-label="Diagrama de um nucleotídeo com fosfato, açúcar e base">
    <g class="svg-hotspot" data-spot="nuc-phosphate">
      <circle cx="115" cy="93" r="44" fill="#d9ebf8" stroke="#4c83a7" stroke-width="3"/>
      <text x="115" y="98" text-anchor="middle" font-size="14" font-weight="700" fill="#275675">Fosfato</text>
    </g>
    <path d="M160 93H212" stroke="#527866" stroke-width="4"/>
    <g class="svg-hotspot" data-spot="nuc-sugar">
      <polygon points="265,45 318,72 318,122 265,149 212,122 212,72" fill="#e5dff4" stroke="#8069a8" stroke-width="3"/>
      <text x="265" y="98" text-anchor="middle" font-size="13" font-weight="700" fill="#51416e">Açúcar</text>
    </g>
    <path d="M319 93H388" stroke="#527866" stroke-width="4"/>
    <g class="svg-hotspot" data-spot="nuc-base">
      <rect x="390" y="60" width="155" height="66" rx="14" fill="#f7e9c7" stroke="#bd9141" stroke-width="3"/>
      <text x="467" y="98" text-anchor="middle" font-size="14" font-weight="700" fill="#78541c">Base nitrogenada</text>
    </g>
    <text x="300" y="185" text-anchor="middle" font-size="12" fill="#596b61">Representação esquemática de um nucleotídeo</text>
  </svg>
  <div class="diagram-inspector mt-3 p-3.5 rounded-xl border text-xs leading-relaxed" style="background: var(--bg-surface-alt); border-color: var(--border-color); color: var(--ink-secondary);">
    <strong style="color: var(--accent-emerald);">Inspetor Químico:</strong> Clique em <em>Fosfato</em>, <em>Açúcar</em> ou <em>Base nitrogenada</em> para ver o papel de cada grupo.
  </div>
  <p class="text-[11px] text-center mt-2.5" style="color: var(--ink-muted);">Os três componentes se combinam para formar a unidade básica dos ácidos nucleicos.</p>
</div>

<h2>Os três componentes</h2>
<h3>1. Grupo fosfato</h3><p>O grupo fosfato participa da ligação entre nucleotídeos, contribuindo para formar a estrutura externa da cadeia.</p>
<h3>2. Açúcar</h3><p>O açúcar é uma pentose. No DNA, é a <strong>desoxirribose</strong>; no RNA, é a <strong>ribose</strong>. Essa diferença é uma das características químicas que distinguem as duas moléculas.</p>
<h3>3. Base nitrogenada</h3><p>A base nitrogenada varia entre os nucleotídeos. No DNA, as bases são adenina (A), timina (T), citosina (C) e guanina (G). No RNA, são adenina (A), uracila (U), citosina (C) e guanina (G).</p>
<div class="callout-box callout-note"><strong>Para memorizar:</strong> fosfato + açúcar + base nitrogenada = nucleotídeo. O tipo de açúcar e a base presente ajudam a distinguir DNA e RNA.</div>`,
      activity: 'nucleotide'
    },
    {
      id: 'dna-structure',
      moduleIndex: 3,
      module: 'Módulo 3 · DNA e RNA',
      icon: '🧬',
      title: 'DNA: dupla hélice e bases complementares',
      lead: 'O DNA armazena informação genética e apresenta, em sua estrutura mais comum, duas cadeias de nucleotídeos organizadas em dupla hélice.',
      body: `
<h2>Como é organizado o DNA?</h2>
<p>O ácido desoxirribonucleico (DNA) é formado por duas cadeias de nucleotídeos que se associam e se enrolam formando uma <strong>dupla hélice</strong>. O açúcar desoxirribose e os grupos fosfato formam a estrutura externa de cada cadeia, enquanto as bases nitrogenadas ficam voltadas para o interior e interagem entre si.</p>
<h2>Quatro bases nitrogenadas</h2>
<p>No DNA existem quatro bases: adenina (A), timina (T), citosina (C) e guanina (G). O pareamento é específico: adenina com timina (A–T), e citosina com guanina (C–G). Esse padrão é chamado de complementaridade.</p>

<div class="figure-card" data-diagram="dna-helix">
  <div class="flex items-center justify-between flex-wrap gap-2 mb-3">
    <span class="text-xs font-extrabold uppercase tracking-wider" style="color: var(--accent-emerald);">✦ Dupla Hélice Interativa — Clique nos pares A–T ou C–G</span>
    <span class="text-[11px] font-semibold" style="color: var(--ink-muted);">Regra de complementaridade</span>
  </div>
  <svg viewBox="0 0 600 270" role="img" aria-label="Esquema de pares complementares de bases do DNA">
    <path d="M160 22C430 60 160 205 430 248M430 22C160 60 430 205 160 248" fill="none" stroke="#337f62" stroke-width="8" stroke-linecap="round"/>
    <g class="svg-hotspot" data-spot="pair-at" stroke-width="6" stroke-linecap="round">
      <path d="M195 43H395" stroke="#d97706"/>
      <path d="M250 153H340" stroke="#d97706"/>
    </g>
    <g class="svg-hotspot" data-spot="pair-cg" stroke-width="6" stroke-linecap="round">
      <path d="M230 78H360" stroke="#2563eb"/>
      <path d="M250 115H340" stroke="#7c3aed"/>
      <path d="M230 190H360" stroke="#2563eb"/>
      <path d="M195 226H395" stroke="#7c3aed"/>
    </g>
    <g font-size="14" font-weight="800">
      <text class="svg-hotspot" data-spot="pair-at" x="176" y="39" fill="#b45309">A</text><text class="svg-hotspot" data-spot="pair-at" x="408" y="39" fill="#b45309">T</text>
      <text class="svg-hotspot" data-spot="pair-cg" x="214" y="74" fill="#1d4ed8">C</text><text class="svg-hotspot" data-spot="pair-cg" x="369" y="74" fill="#1d4ed8">G</text>
      <text class="svg-hotspot" data-spot="pair-cg" x="235" y="111" fill="#6d28d9">G</text><text class="svg-hotspot" data-spot="pair-cg" x="346" y="111" fill="#6d28d9">C</text>
      <text class="svg-hotspot" data-spot="pair-at" x="235" y="149" fill="#b45309">T</text><text class="svg-hotspot" data-spot="pair-at" x="346" y="149" fill="#b45309">A</text>
      <text class="svg-hotspot" data-spot="pair-cg" x="214" y="186" fill="#1d4ed8">G</text><text class="svg-hotspot" data-spot="pair-cg" x="369" y="186" fill="#1d4ed8">C</text>
      <text class="svg-hotspot" data-spot="pair-cg" x="176" y="222" fill="#6d28d9">C</text><text class="svg-hotspot" data-spot="pair-cg" x="408" y="222" fill="#6d28d9">G</text>
    </g>
    <text x="300" y="263" text-anchor="middle" fill="#64748b" font-size="11">Pares complementares em uma representação esquemática</text>
  </svg>
  <div class="diagram-inspector mt-3 p-3.5 rounded-xl border text-xs leading-relaxed" style="background: var(--bg-surface-alt); border-color: var(--border-color); color: var(--ink-secondary);">
    <strong style="color: var(--accent-emerald);">Pareamento Específico:</strong> Clique em um par <em>A–T</em> ou <em>C–G</em> na hélice acima para ver os detalhes de complementaridade.
  </div>
  <p class="text-[11px] text-center mt-2.5" style="color: var(--ink-muted);">A liga-se a T; C liga-se a G. As cores servem apenas para facilitar a visualização.</p>
</div>

<h2>As fitas são antiparalelas</h2>
<p>As duas cadeias possuem orientações opostas, ou seja, são <strong>antiparalelas</strong>. Essas direções são indicadas por 5' e 3', referências à numeração dos carbonos do açúcar. Por convenção, sequências de ácidos nucleicos costumam ser escritas no sentido 5' → 3', salvo indicação contrária.</p>
<h2>A ordem das bases guarda a informação</h2>
<p>Uma sequência de DNA é escrita utilizando as letras A, T, C e G. A informação depende da ordem em que essas letras aparecem. Duas sequências podem ter os mesmos tipos e quantidades de bases, mas uma ordem diferente.</p>
<div class="callout-box callout-example"><div class="callout-title">Exemplo de sequência</div><pre>5' — ATG GAA TTC TAA — 3'</pre><p class="mb-0">As letras representam a ordem das bases em uma das fitas. A fita complementar será determinada pela regra de pareamento.</p></div>
<div class="callout-box callout-info"><strong>Por que a complementaridade importa?</strong> Ela permite que cada fita sirva de referência para identificar a sequência complementar. A noção de replicação é apresentada a seguir.</div>
<h2>Replicação e orientação das sequências</h2><p>Na replicação, cada fita do DNA serve de molde para uma nova fita complementar. As duas moléculas resultantes têm uma fita antiga e uma nova. Para bioinformática, escrevemos sequências normalmente de 5′ para 3′: para 5′–ATGCCA–3′, a fita pareada é 3′–TACGGT–5′ e o <strong>reverso complementar</strong> é 5′–TGGCAT–3′.</p>`,
      activity: 'dna-structure'
    },
    {
      id: 'rna-structure',
      moduleIndex: 3,
      module: 'Módulo 3 · DNA e RNA',
      icon: '🧶',
      title: 'RNA: estrutura, bases e tipos',
      lead: 'O RNA também é formado por nucleotídeos, mas possui ribose e uracila em lugar da desoxirribose e da timina. Participa do uso, da regulação e da expressão da informação genética.',
      body: `
<h2>O que é RNA?</h2>
<p>O ácido ribonucleico (RNA) é uma molécula formada por nucleotídeos. Seu açúcar é a <strong>ribose</strong> e suas bases nitrogenadas são adenina (A), uracila (U), citosina (C) e guanina (G). Assim, o RNA utiliza uracila no lugar da timina encontrada no DNA.</p>
<h2>Fita simples não significa estrutura simples</h2>
<p>Em geral, o RNA apresenta uma única fita. Entretanto, regiões complementares da mesma molécula podem se emparelhar, dobrando a cadeia e formando estruturas tridimensionais complexas. Essas formas são importantes para as funções desempenhadas por diferentes RNAs.</p>
<h2>Principais tipos de RNA</h2>
<h3>RNA mensageiro (mRNA)</h3><p>Leva a informação utilizada na produção de proteínas até os ribossomos. Funciona como uma molécula intermediária entre a informação genética e a síntese proteica.</p>
<h3>RNA transportador (tRNA)</h3><p>Transporta aminoácidos e reconhece os códons do mRNA durante a tradução. Sua estrutura permite interagir com o mRNA e com o aminoácido correspondente.</p>
<h3>RNA ribossômico (rRNA)</h3><p>É parte fundamental dos ribossomos e participa diretamente da formação das ligações entre aminoácidos durante a síntese de proteínas.</p>
<h3>RNAs regulatórios e outros RNAs funcionais</h3><p>Esse grupo reúne RNAs que participam da regulação da expressão gênica e de outros processos celulares. Nem todo RNA atua como mensageiro para produzir proteína.</p>
<table class="bio-table">
  <thead><tr><th>Tipo de RNA</th><th>Função principal</th></tr></thead>
  <tbody>
    <tr><td><strong>mRNA</strong></td><td>Levar a informação para produção de proteína até os ribossomos.</td></tr>
    <tr><td><strong>tRNA</strong></td><td>Transportar aminoácidos e reconhecer códons.</td></tr>
    <tr><td><strong>rRNA</strong></td><td>Compor os ribossomos e participar da síntese proteica.</td></tr>
    <tr><td><strong>RNAs regulatórios</strong></td><td>Regular a expressão gênica e outros processos.</td></tr>
  </tbody>
</table>
<div class="callout-box callout-note"><strong>Importante:</strong> RNA não é apenas uma cópia temporária do DNA. Diferentes tipos de RNA possuem estruturas e funções próprias.</div>`,
      activity: 'rna-structure'
    },
    {
      id: 'dna-rna-compare',
      moduleIndex: 3,
      module: 'Módulo 3 · DNA e RNA',
      icon: '⚖️',
      title: 'DNA versus RNA: o que muda?',
      lead: 'DNA e RNA compartilham a composição em nucleotídeos, mas diferem no açúcar, em uma das bases, na estrutura mais comum e nas funções desempenhadas nas células.',
      body: `
<h2>Semelhanças e diferenças</h2>
<p>DNA e RNA são ácidos nucleicos formados por nucleotídeos. Ambos utilizam adenina, citosina e guanina. Entretanto, o DNA possui desoxirribose e timina, enquanto o RNA possui ribose e uracila.</p>
<table class="bio-table">
  <thead><tr><th>Característica</th><th>DNA</th><th>RNA</th></tr></thead>
  <tbody>
    <tr><td><strong>Nome</strong></td><td>Ácido desoxirribonucleico</td><td>Ácido ribonucleico</td></tr>
    <tr><td><strong>Açúcar</strong></td><td>Desoxirribose</td><td>Ribose</td></tr>
    <tr><td><strong>Bases</strong></td><td>A, T, C e G</td><td>A, U, C e G</td></tr>
    <tr><td><strong>Estrutura mais comum</strong></td><td>Dupla fita em dupla hélice</td><td>Fita simples, que pode se dobrar</td></tr>
    <tr><td><strong>Função principal nas células</strong></td><td>Armazenar a informação genética</td><td>Participar da expressão, regulação e utilização da informação genética</td></tr>
  </tbody>
</table>
<h2>Como interpretar as diferenças?</h2>
<p>A estrutura do DNA, com duas fitas complementares, está associada ao armazenamento da informação genética. O RNA, por sua diversidade estrutural e funcional, participa de diferentes etapas e processos que utilizam essa informação.</p>
<p>Essas descrições indicam as formas mais comuns e as funções gerais. Existem exceções em determinados sistemas biológicos, e algumas moléculas de RNA podem formar estruturas dobradas bastante elaboradas.</p>
<div class="callout-box callout-info"><strong>Síntese do módulo:</strong> DNA e RNA são construídos a partir de nucleotídeos. As diferenças entre seus componentes e estruturas ajudam a explicar seus papéis distintos no funcionamento celular.</div>
<h2>Variações em sequências</h2><p>Uma substituição troca uma base; inserções acrescentam e deleções removem bases. Em uma região codificante, uma substituição pode não alterar o aminoácido, trocá-lo ou gerar uma parada. Inserções ou deleções de tamanho não múltiplo de três podem mudar o quadro de leitura. Em bioinformática, identificamos diferenças por alinhamento; sua função biológica exige evidências adicionais.</p>`,
      activity: 'dna-rna-compare'
    }
  ];

  const MISSIONS = [
    { title: 'Alerta no laboratório celular', brief: 'Uma amostra foi recebida e a equipe precisa localizar as estruturas antes de iniciar a análise molecular.', goal: 'Identificar compartimentos celulares e localizar onde está a maior parte do DNA.', difficulty: 'Recruta', symbol: '⌬' },
    { title: 'Equipe de manutenção celular', brief: 'Um relatório misturou funções do citosol, citoplasma e citoesqueleto. Corrija os registros para liberar o próximo experimento.', goal: 'Diferenciar regiões celulares e suas funções sem confundir estrutura, espaço e meio fluido.', difficulty: 'Recruta', symbol: '◈' },
    { title: 'Rota do mensageiro', brief: 'A equipe acompanha um RNA mensageiro produzido no núcleo. Seu percurso precisa ser reconstruído para que a localização dos processos fique clara.', goal: 'Reconhecer o núcleo, os poros nucleares e o citoplasma no percurso do mRNA e identificar que mitocôndrias também possuem DNA.', difficulty: 'Técnico', symbol: '⇢' },
    { title: 'Central de organelas', brief: 'Cinco solicitações chegaram à central. Cada uma depende de uma organela ou estrutura específica.', goal: 'Relacionar produção de ATP, síntese proteica, produção de lipídios, encaminhamento de moléculas e degradação de materiais.', difficulty: 'Técnico', symbol: '⚙' },
    { title: 'Diagnóstico integrado da célula', brief: 'Um relatório de laboratório apresenta quatro observações sobre uma célula eucarionte. Sua equipe deve validar o diagnóstico.', goal: 'Combinar conceitos de membrana, núcleo, Golgi e citosol em um único caso.', difficulty: 'Especialista', symbol: '⌕' },
    { title: 'Arquivo da informação genética', brief: 'Uma equipe de pesquisa precisa distinguir informação genética de moléculas produzidas pela célula e definir o campo de investigação adequado.', goal: 'Identificar o objeto de estudo da Biologia Molecular e o papel da sequência de nucleotídeos.', difficulty: 'Recruta', symbol: '▤' },
    { title: 'Identificador de genes e genomas', brief: 'Dois registros foram misturados: um descreve uma unidade de informação e outro reúne todo o material genético do organismo.', goal: 'Distinguir gene e genoma e reconhecer os possíveis produtos de um gene.', difficulty: 'Técnico', symbol: '⌘' },
    { title: 'Mapa das regiões genéticas', brief: 'Um mapa simplificado de DNA precisa ser interpretado. Nem todos os trechos têm a mesma função, e nem todo DNA codifica proteínas.', goal: 'Interpretar regiões reguladoras, regiões associadas a genes e outras regiões funcionais.', difficulty: 'Técnico', symbol: '▦' },
    { title: 'Controle de expressão gênica', brief: 'Uma célula precisa utilizar informações específicas para produzir moléculas funcionais. Sua equipe deverá interpretar os resultados possíveis.', goal: 'Reconhecer expressão gênica como uso da informação de um gene para produzir RNA ou proteína.', difficulty: 'Especialista', symbol: '⌁' },
    { title: 'Oficina de nucleotídeos', brief: 'Antes de montar uma sequência, a equipe deve conferir se reconhece as três partes que formam cada unidade do DNA e do RNA.', goal: 'Identificar fosfato, açúcar e base nitrogenada e diferenciar os açúcares do DNA e do RNA.', difficulty: 'Recruta', symbol: '⚗' },
    { title: 'Desafio da complementaridade', brief: 'Uma fita de DNA foi registrada e a fita complementar precisa ser reconstruída respeitando o pareamento e a orientação.', goal: 'Aplicar A–T e C–G para construir a sequência complementar.', difficulty: 'Técnico', symbol: '⇄' },
    { title: 'Central de identificação de RNA', brief: 'Diferentes tipos de RNA foram encontrados em uma amostra. A equipe deve associar cada um à sua função.', goal: 'Distinguir mRNA, tRNA, rRNA e RNAs regulatórios.', difficulty: 'Especialista', symbol: '≋' },
    { title: 'DNA ou RNA: análise de evidências', brief: 'Um conjunto de características moleculares foi apresentado sem identificação. Compare os dados, descubra a qual molécula cada um pertence e interprete variações de sequência.', goal: 'Diferenciar DNA e RNA pela composição, bases, estrutura mais comum e função, e reconhecer substituições e deleções como variações de sequência.', difficulty: 'Especialista', symbol: '◉' }
  ];

  const DIAGRAM_HOTSPOTS = {
    membrane: {
      title: 'Membrana plasmática',
      tag: 'Fronteira Seletiva & Comunicação Celular',
      whatIs: 'É um envoltório fino e dinâmico composto principalmente por uma bicamada de lipídios com proteínas associadas que envolve toda a célula, separando o meio intracelular do ambiente externo.',
      whatDoes: 'Atua como uma barreira com permeabilidade seletiva: controla a entrada de nutrientes (como glicose e aminoácidos), regula a saída de resíduos e secreções, equilibra a concentração de íons e recebe sinais químicos do ambiente.',
      molLink: 'Sem a membrana mantendo o ambiente interno estável e concentrando moléculas específicas, as enzimas e reações que copiam e leem o material genético não conseguiriam operar.'
    },
    nucleus: {
      title: 'Núcleo celular',
      tag: 'Centro de Armazenamento & Controle Genético',
      whatIs: 'É o maior compartimento interno da célula eucarionte, delimitado por um envoltório nuclear duplo perfurado por poros nucleares. Em seu interior ficam os cromossomos (DNA associado a proteínas) e o nucléolo.',
      whatDoes: 'Protege e organiza a maior parte do DNA da célula, controla o acesso à informação genética e coordena a produção inicial de moléculas de RNA (como o RNA mensageiro) que orientarão as atividades celulares.',
      molLink: 'É o ponto de partida da expressão gênica nas células eucariontes: os genes ficam guardados aqui, separados fisicamente dos ribossomos do citoplasma.'
    },
    cytoplasm: {
      title: 'Citoplasma',
      tag: 'Espaço Metabólico & Compartimentalização',
      whatIs: 'Compreende toda a região interna situada entre a membrana plasmática e o envoltório nuclear. É formado por uma parte fluida (o citosol) na qual ficam mergulhadas as organelas e uma rede interna de sustentação.',
      whatDoes: 'Abriga a maior parte do metabolismo cotidiano da célula, permite que diferentes organelas executem tarefas simultâneas em compartimentos próprios e serve de rota para o transporte interno de moléculas.',
      molLink: 'É no citoplasma que o RNA mensageiro vindo do núcleo encontra os ribossomos para guiar a síntese de novas proteínas.'
    },
    mito: {
      title: 'Mitocôndrias',
      tag: 'Usina Bioenergética da Célula',
      whatIs: 'São organelas delimitadas por duas membranas — uma externa lisa e uma interna altamente dobrada em cristas — que contêm enzimas especializadas e até uma pequena quantidade própria de DNA.',
      whatDoes: 'Conduzem etapas centrais da respiração celular, transformando a energia química obtida dos nutrientes em moléculas de ATP (adenosina trifosfato), a fonte de energia imediata da célula.',
      molLink: 'Processos moleculares como sintetizar DNA, produzir RNA e montar cadeias de proteínas consomem grandes quantidades de ATP fornecido pelas mitocôndrias.'
    },
    golgi: {
      title: 'Complexo de Golgi',
      tag: 'Centro de Modificação, Triagem & Endereçamento',
      whatIs: 'É um conjunto de bolsas membranosas achatadas e empilhadas (cisternas) acompanhadas de pequenas vesículas que brotam de suas extremidades.',
      whatDoes: 'Recebe proteínas e lipídios recém-produzidos no retículo endoplasmático, realiza ajustes químicos (como adição de açúcares), empacota essas moléculas em vesículas e as endereça para dentro da célula, para a membrana ou para secreção externa.',
      molLink: 'Garante que as proteínas produzidas a partir da informação genética cheguem ao local exato onde precisam atuar, dentro ou fora da célula.'
    },
    'step-nucleus': {
      title: '1. Núcleo (Origem da Informação)',
      tag: 'Compartimento do DNA & Síntese de RNA',
      whatIs: 'É o compartimento delimitado pelo envoltório nuclear onde o DNA fica protegido e organizado em cromossomos.',
      whatDoes: 'Quando a célula precisa utilizar a informação de um gene, moléculas de RNA são produzidas a partir do DNA no interior do núcleo e passam por etapas de processamento antes de serem liberadas.',
      molLink: 'Mantém o DNA protegido no núcleo enquanto apenas cópias de trabalho (como o mRNA) são enviadas para fora.'
    },
    'step-pores': {
      title: '2. Poros nucleares (Controle de Passagem)',
      tag: 'Portões Seletivos do Envoltório Nuclear',
      whatIs: 'São complexos proteicos em forma de canais que atravessam as membranas do envoltório nuclear, conectando o interior do núcleo ao citoplasma.',
      whatDoes: 'Regulam seletivamente quais moléculas podem entrar no núcleo (como proteínas reguladoras) e quais podem sair (como o RNA mensageiro já processado), bloqueando moléculas que não devem atravessar.',
      molLink: 'Funcionam como uma barreira de controle de qualidade entre a etapa nuclear e a etapa citoplasmática da expressão gênica.'
    },
    'step-cytoplasm': {
      title: '3. Citoplasma e Ribossomos (Leitura & Síntese)',
      tag: 'Destino Funcional do mRNA',
      whatIs: 'É o ambiente externo ao núcleo onde ficam dispersos o citosol, os ribossomos livres e o retículo endoplasmático rugoso.',
      whatDoes: 'Ao chegar ao citoplasma, o RNA mensageiro (mRNA) associa-se aos ribossomos, que leem sua sequência para montar a proteína correspondente.',
      molLink: 'Conclui o deslocamento espacial da informação genética: do arquivo (DNA no núcleo) para a fábrica de proteínas (ribossomos no citoplasma).'
    },
    'gene-unit': ['Gene (Unidade funcional)', 'Trecho específico de informação genética capaz de originar um RNA funcional ou um mRNA que será traduzido em proteína.'],
    'noncoding-region': ['Outras regiões do genoma', 'Segmentos que não codificam proteínas, mas participam da regulação da atividade gênica, da organização cromossômica e de outras funções.'],
    'nuc-phosphate': ['Grupo fosfato', 'Conecta o açúcar de um nucleotídeo ao próximo, formando o esqueleto externo (cadeia açúcar-fosfato) do DNA e do RNA.'],
    'nuc-sugar': ['Açúcar (Pentose)', 'Açúcar de cinco carbonos: desoxirribose no DNA e ribose no RNA — uma das principais diferenças químicas entre as duas moléculas.'],
    'nuc-base': ['Base nitrogenada', 'Componente que carrega a informação na sequência: A, T, C, G no DNA; e A, U, C, G (uracila no lugar de timina) no RNA.'],
    'pair-at': ['Par complementar A–T (Adenina e Timina)', 'No DNA, a adenina (A) pareia especificamente com a timina (T) por meio de 2 ligações de hidrogênio.'],
    'pair-cg': ['Par complementar C–G (Citosina e Guanina)', 'No DNA, a citosina (C) pareia especificamente com a guanina (G) por meio de 3 ligações de hidrogênio, conferindo estabilidade à dupla hélice.']
  };

  const RANKS = [
    { minXp: 0, title: 'Recruta Molecular', icon: '🌱', nextXp: 500 },
    { minXp: 500, title: 'Explorador Celular', icon: '🔬', nextXp: 1000 },
    { minXp: 1000, title: 'Analista Genético', icon: '🧬', nextXp: 1500 },
    { minXp: 1500, title: 'Especialista em Ácidos Nucleicos', icon: '⚗️', nextXp: 2500 },
    { minXp: 2500, title: 'Mestre Molecular', icon: '🏆', nextXp: 2500 }
  ];

  const BADGES = [
    { id: 'first-step', title: 'Primeira Descoberta', desc: 'Conclua sua primeira missão no BioLab 2.0.', icon: '🌟', check: s => s.completed.length >= 1 },
    { id: 'cell-master', title: 'Arquiteto Celular', desc: 'Conclua todas as 5 missões do Módulo 1.', icon: '🧫', check: s => LESSONS.filter(l => l.moduleIndex === 1).every(l => s.completed.includes(l.id)) },
    { id: 'gene-decoder', title: 'Decifrador Genético', desc: 'Conclua todas as 4 missões do Módulo 2.', icon: '📜', check: s => LESSONS.filter(l => l.moduleIndex === 2).every(l => s.completed.includes(l.id)) },
    { id: 'helix-builder', title: 'Sintetizador de Hélice', desc: 'Conclua todas as 4 missões do Módulo 3.', icon: '🧬', check: s => LESSONS.filter(l => l.moduleIndex === 3).every(l => s.completed.includes(l.id)) },
    { id: 'molecular-master', title: 'Mestre da Expedição', desc: 'Conclua todas as 32 missões.', icon: '👑', check: s => s.completed.length === LESSONS.length }
  ];

  /* ===== MÓDULOS 4-6 · PROBLEMAS INVESTIGADOS COM A BIOINFORMÁTICA ===== */
  MODULES.push(
    { index: 4, name: 'Módulo 4 · Tarefas básicas com sequências', shortName: 'Módulo 4', subtitle: 'FASTQ, FASTA, qualidade, montagem, alinhamento e reprodutibilidade', gradient: 'from-sky-600 to-cyan-700', badgeBg: 'bg-sky-500/15 text-sky-700 dark:text-sky-300', accentHex: '#0ea5e9', icon: '💻' },
    { index: 5, name: 'Módulo 5 · Caso 1: identificando uma levedura', shortName: 'Módulo 5', subtitle: 'Região ITS, cobertura, identidade e técnicas complementares', gradient: 'from-orange-600 to-amber-700', badgeBg: 'bg-orange-500/15 text-orange-700 dark:text-orange-300', accentHex: '#f97316', icon: '🍺' },
    { index: 6, name: 'Módulo 6 · Caso 2: o vírus Zika nas Américas', shortName: 'Módulo 6', subtitle: 'Curadoria, árvore filogenética e relógio molecular', gradient: 'from-rose-600 to-pink-700', badgeBg: 'bg-rose-500/15 text-rose-700 dark:text-rose-300', accentHex: '#e11d48', icon: '🦟' }
  );
  const Q = (id, q, opts, ans) => ({ id, q, opts, ans });
  const M4 = 'Módulo 4 · Tarefas básicas com sequências', M5 = 'Módulo 5 · Caso 1: identificando uma levedura', M6 = 'Módulo 6 · Caso 2: o vírus Zika nas Américas';
  LESSONS.push(
    { id: 'seq-formats', moduleIndex: 4, module: M4, icon: '🧾', title: 'Leituras, FASTQ e FASTA',
      lead: 'Antes de comparar sequências é preciso definir a pergunta, conhecer os arquivos e verificar a qualidade dos dados.',
      body: `<h2>Defina a pergunta de trabalho</h2><p>Para sugerir a espécie de uma levedura, pode bastar uma região marcador de DNA. Para investigar uma epidemia, também são essenciais as <strong>datas e os locais de coleta</strong>.</p>
<h2>Leitura, FASTQ e FASTA</h2><p>Uma <strong>leitura (read)</strong> é um fragmento produzido pelo sequenciador. O <strong>FASTQ</strong> guarda as letras e uma estimativa de qualidade para cada base. O <strong>FASTA</strong> guarda um identificador e uma sequência: fragmento, referência ou genoma montado.</p>
<table class="bio-table"><thead><tr><th>Etapa</th><th>Resultado</th></tr></thead><tbody><tr><td><strong>Sequenciamento</strong></td><td>FASTQ bruto</td></tr><tr><td><strong>Avaliação de qualidade</strong></td><td>Relatório de qualidade</td></tr><tr><td><strong>Filtragem / limpeza</strong></td><td>FASTQ filtrado</td></tr><tr><td><strong>Montagem ou consenso</strong></td><td>FASTA</td></tr></tbody></table>
<h2>Controle de qualidade e curadoria</h2><p>Examine a qualidade das bases e procure <strong>adaptadores</strong> (trechos técnicos da preparação). Compare o conjunto antes e depois do filtro: critérios rígidos demais também descartam informação útil. Confira se os identificadores dos arquivos correspondem à tabela de amostras. A letra <strong>N</strong> marca uma base sem determinação confiável, e sequências idênticas podem ser de amostras diferentes: não as remova automaticamente.</p>
<div class="callout-box callout-warning"><strong>Atenção:</strong> a limpeza transforma FASTQ bruto em FASTQ limpo. O FASTA pode representar um consenso ou contig, uma referência ou leituras exportadas sem qualidade.</div>
<div class="callout-box callout-example"><div class="callout-title">Formato e qualidade</div><pre>FASTQ: @amostra
ACGT
+
IIII

FASTA: &gt;amostra
ACGT</pre><p>No FASTQ, a última linha representa as qualidades das quatro bases. FastQC avalia e relata; fastp pode filtrar e gerar outro FASTQ.</p></div>`,
      activity: 'quiz', quizTitle: 'Triagem dos arquivos', quizDesc: 'Responda às três situações de bancada.', hint: 'FASTQ tem qualidade por base; FASTA tem identificador e sequência; N indica incerteza.',
      okMsg: 'Correto! Você distinguiu FASTQ e FASTA e o papel do N e do controle de qualidade.', badMsg: 'Revise o que cada formato guarda e o que a limpeza produz.',
      quiz: [Q('sf1', '1. Qual formato armazena a qualidade de cada base?', ['fastq|FASTQ', 'fasta|FASTA'], 'fastq'), Q('sf2', '2. O que significa a letra N em uma sequência?', ['n|Base não determinada com confiança', 'n5|Uma quinta base do DNA'], 'n'), Q('sf3', '3. O que a filtragem de leituras pode produzir?', ['clean|FASTQ limpo', 'contig|Contigs em FASTA'], 'clean')] },
    { id: 'seq-assembly', moduleIndex: 4, module: M4, icon: '🧩', title: 'Montagem, mapeamento e consenso',
      lead: 'Leituras curtas precisam ser reunidas. Há dois caminhos: montar sem referência ou mapear contra uma sequência conhecida.',
      body: `<h2>Montagem sem referência (de novo)</h2><p>Um algoritmo procura trechos com partes sobrepostas e produz segmentos contínuos chamados <strong>contigs</strong>. Regiões repetidas ou pouco cobertas podem ficar separadas ou gerar junções incorretas.</p>
<h2>Exemplo em papel</h2><p>Os fragmentos <strong>ACGT</strong> e <strong>GTTA</strong> compartilham o trecho <strong>GT</strong>. Se esse for o encaixe correto, o segmento reconstruído é <strong>ACGTTA</strong>. Se GT aparecer em vários locais, dois fragmentos não bastam: outras leituras ajudam a sustentar a junção.</p>
<h2>Mapeamento contra uma referência</h2><p>Cada leitura é alinhada à referência para estimar de que região veio. O resultado mostra posições sustentadas por várias leituras e regiões sem cobertura. Uma referência muito diferente da amostra dificulta o mapeamento.</p>
<h2>Sequência consenso</h2><p>Resume a base mais bem sustentada em cada posição. Posições sem evidência adequada podem virar N. O consenso facilita a comparação, mas pode ocultar variantes pouco frequentes presentes nas leituras.</p>
<div class="callout-box callout-info"><strong>Como conferir:</strong> compare o tamanho recuperado com o esperado, procure trechos ausentes e verifique se as leituras originais sustentam as junções.</div>`,
      activity: 'quiz', quizTitle: 'Reconstrua a sequência', quizDesc: 'Aplique a lógica de sobreposição e consenso.', hint: 'Una os fragmentos pelo trecho em comum e lembre que o consenso pode ocultar variantes raras.',
      okMsg: 'Correto! Sobreposição, referência e consenso fazem sentido para você.', badMsg: 'Revise o encaixe por sobreposição e a diferença entre montar e mapear.',
      quiz: [Q('sa1', '1. Qual é a sequência reconstruída a partir de ACGT e GTTA, encaixando em GT?', ['acgtta|ACGTTA', 'acgtgtta|ACGTGTTA'], 'acgtta'), Q('sa2', '2. Quando existe uma referência adequada, qual estratégia pode ser usada?', ['map|Mapear as leituras contra ela', 'del|Descartar as leituras'], 'map'), Q('sa3', '3. O que o consenso pode ocultar?', ['var|Variantes pouco frequentes nas leituras', 'none|Nada'], 'var')] },
    { id: 'seq-compare', moduleIndex: 4, module: M4, icon: '🔍', title: 'Alinhar, comparar e reproduzir',
      lead: 'Uma porcentagem isolada não substitui o contexto biológico. Leia identidade e cobertura juntas e registre cada decisão.',
      body: `<h2>Alinhamento entre duas sequências ou múltiplo</h2><p>O alinhamento coloca posições comparáveis lado a lado, com traços para lacunas. Leia juntas duas medidas: a <strong>identidade</strong> (proporção de posições coincidentes) e a <strong>cobertura da consulta</strong> (fração da sequência investigada que entrou na comparação). O alinhamento múltiplo compara três ou mais sequências e revela regiões conservadas.</p>
<h2>Variantes e profundidade</h2><p>Uma diferença vista em uma única leitura pode ser erro. Várias leituras de boa qualidade apoiando a mesma base dão evidência mais forte. A <strong>profundidade</strong> é o número de leituras que cobrem uma posição.</p>
<h2>Anotação e reprodutibilidade</h2><p>Anotar uma diferença é localizá-la em uma região conhecida e descrever o que ela pode afetar. Em região codificadora, a alteração pode não mudar o aminoácido ou substituí-lo por outro. Isso orienta a investigação, mas não prova um efeito biológico. Registre amostras, versões de referência, filtros, parâmetros e arquivos gerados, para que outra pessoa repita a análise.</p>
<div class="callout-box callout-info"><strong>Ideia central:</strong> pergunta bem definida, dados e ferramentas adequados, e interpretação que reconhece as limitações.</div>`,
      activity: 'quiz', quizTitle: 'Interprete o alinhamento', quizDesc: 'Três decisões de análise.', hint: 'Identidade mede coincidência; cobertura mede quanto da consulta foi comparado; profundidade conta leituras.',
      okMsg: 'Correto! Você leu identidade, cobertura e profundidade com cautela.', badMsg: 'Revise as definições de identidade, cobertura e profundidade.',
      quiz: [Q('sc1', '1. O que a cobertura da consulta mede?', ['cov|A fração da sequência investigada que entrou na comparação', 'id|A proporção de posições idênticas'], 'cov'), Q('sc2', '2. Uma diferença presente em uma única leitura é:', ['maybe|Possível erro; precisa de mais evidência', 'sure|Variante confirmada'], 'maybe'), Q('sc3', '3. Por que registrar filtros, versões e parâmetros?', ['rep|Para outra pessoa repetir a análise', 'size|Para diminuir o arquivo'], 'rep')] },

    { id: 'yeast-its', moduleIndex: 5, module: M5, icon: '🧬', title: 'O código de barras genético: região ITS',
      lead: 'Uma cervejaria isolou uma levedura selvagem. Antes de ampliar a produção, a equipe precisa saber se ela é Saccharomyces cerevisiae, uma espécie próxima ou um contaminante.',
      body: `<h2>Por que usar uma região marcador?</h2><p>Ler o genoma inteiro da levedura, com milhões de pares de bases, é mais trabalhoso do que analisar uma região marcador. A <strong>região ITS</strong> (Internal Transcribed Spacer) faz parte do DNA ribossômico e é amplamente usada como código de barras de fungos. O consórcio de barcoding fúngico a recomendou como marcador principal (Schoch et al., 2012).</p>
<h2>Limites do marcador</h2><p>O ITS não separa com a mesma eficiência todas as espécies: espécies próximas podem ter sequências muito parecidas. Por isso, avalie o marcador para o grupo estudado e use referências corretamente identificadas e da <strong>mesma região</strong>.</p>
<h2>Do sequenciador à sequência</h2><p>O sequenciador entrega muitos fragmentos curtos, alguns com bases ruins ou adaptadores. O fluxo é: FASTQ bruto → controle de qualidade → FASTQ limpo → montagem ou consenso → FASTA → comparação com referências.</p>
<div class="callout-box callout-note"><strong>Cenário didático:</strong> ele representa uma aplicação comum da identificação molecular de fungos, não o relato de uma cervejaria específica.</div>`,
      activity: 'quiz', quizTitle: 'Escolha o marcador', quizDesc: 'Interprete o papel do ITS.', hint: 'O ITS ajuda a distinguir muitas espécies, mas não todas. Referências devem ser da mesma região.',
      okMsg: 'Correto! O ITS é um bom ponto de partida, mas tem limites.', badMsg: 'Revise o que é o ITS e por que ele pode falhar entre espécies próximas.',
      quiz: [Q('yi1', '1. Por que analisar o ITS em vez do genoma inteiro?', ['marker|É uma região marcador, mais simples de analisar', 'whole|Porque o genoma é pequeno'], 'marker'), Q('yi2', '2. O ITS separa com a mesma eficiência todas as espécies?', ['no|Não; espécies próximas podem ser muito parecidas', 'yes|Sim, sempre'], 'no'), Q('yi3', '3. As referências usadas na comparação devem:', ['same|Corresponder à mesma região e estar corretamente identificadas', 'any|Ser qualquer região do genoma'], 'same')] },
    { id: 'yeast-blast', moduleIndex: 5, module: M5, icon: '🎯', title: 'Cobertura e identidade: leia as duas juntas',
      lead: 'Com a sequência pronta, o pesquisador compara registros de referência no NCBI (um exemplo de ITS de S. cerevisiae é NR_111007.1) e inclui também espécies próximas.',
      body: `<h2>Dois resultados hipotéticos para um fragmento de 100 bases</h2>
<table class="bio-table"><thead><tr><th>Resultado</th><th>Cobertura</th><th>Identidade</th><th>Leitura</th></tr></thead><tbody><tr><td><strong>A · Espécie 1</strong></td><td>30%</td><td>100%</td><td>Só 30 bases foram comparadas; a identidade perfeita vale para um trecho curto.</td></tr><tr><td><strong>B · Espécie 2</strong></td><td>100%</td><td>98%</td><td>O fragmento inteiro foi comparado e poucas posições diferem: evidência mais ampla.</td></tr></tbody></table>
<div class="callout-box callout-warning"><strong>Regra de interpretação:</strong> identidade alta sem cobertura adequada é insuficiente. Mesmo com cobertura total, espécies próximas podem ter resultados quase iguais; então amplie as referências e considere um segundo marcador, como a região D1/D2.</div>
<h2>Um teste didático</h2><p>No tutorial, um fragmento de 100 bases tirado de uma referência conhecida é comparado com ela mesma (100% e 100% para NR_111007.1) e com uma espécie próxima (100% de cobertura e 99% de identidade para AJ229059.1). Isso mostra que um trecho curto pode ser quase igual entre espécies próximas, e não é resultado de uma amostra desconhecida.</p>
<h2>Outro indicador: valor E</h2><p>O valor E (E-value) estima quantas correspondências com pontuação igual ou maior seriam esperadas ao acaso na busca. Valores menores indicam maior significância estatística; por exemplo, 10⁻²⁰ é mais significativo que 0,1. Compare também cobertura, identidade e região analisada; o valor E não confirma uma espécie.</p>`,
      activity: 'quiz', quizTitle: 'Qual evidência é mais forte?', quizDesc: 'Compare os resultados A e B.', hint: 'Cobertura de 30% significa que 70 das 100 bases não participaram da comparação.',
      okMsg: 'Correto! Identidade só faz sentido junto da cobertura.', badMsg: 'Releia a tabela: o resultado B comparou o fragmento inteiro.',
      quiz: [Q('yb1', '1. Qual resultado oferece evidência mais abrangente?', ['b|B (100% de cobertura, 98% de identidade)', 'a|A (30% de cobertura, 100% de identidade)'], 'b'), Q('yb2', '2. Identidade 100% com cobertura de 30% indica:', ['lim|Evidência limitada para um trecho curto', 'sp|Identificação definitiva da espécie'], 'lim'), Q('yb3', '3. Se duas espécies próximas têm resultados quase iguais, o que fazer?', ['more|Ampliar as referências e considerar outro marcador', 'pick|Escolher a espécie esperada'], 'more')] },
    { id: 'yeast-conclusion', moduleIndex: 5, module: M5, icon: '⚖️', title: 'Técnicas complementares e conclusão proporcional',
      lead: 'A identificação raramente depende de uma única técnica. A conclusão deve ser proporcional à evidência.',
      body: `<h2>Métodos que se complementam</h2>
<table class="bio-table"><thead><tr><th>Técnica</th><th>O que oferece</th></tr></thead><tbody><tr><td><strong>Microscopia e colônias</strong></td><td>Descrevem forma e crescimento, mas nem sempre distinguem espécies próximas.</td></tr><tr><td><strong>Testes bioquímicos</strong></td><td>Verificam características metabólicas, como uso de açúcares.</td></tr><tr><td><strong>MALDI-TOF MS</strong></td><td>Compara o perfil de massas de proteínas com uma biblioteca de referência.</td></tr><tr><td><strong>D1/D2 e genomas</strong></td><td>Marcadores adicionais ou múltiplas regiões resolvem casos ambíguos.</td></tr></tbody></table>
<h2>Relate com honestidade</h2><p>Se espécies diferentes tiverem resultados equivalentes, é mais rigoroso relatar uma identificação <strong>inconclusiva</strong> ou em nível de grupo do que escolher uma espécie sem apoio suficiente.</p>
<div class="callout-box callout-info"><strong>Fluxo completo:</strong> amostra → FASTQ bruto → controle de qualidade → FASTQ limpo → consenso (FASTA) → comparação com referências → cobertura e identidade juntas → hipótese de identificação ou outro marcador.</div>`,
      activity: 'quiz', quizTitle: 'Laudo da levedura', quizDesc: 'Decida como relatar o resultado.', hint: 'Sem evidência suficiente, o relato honesto pode ser inconclusivo ou em nível de grupo.',
      okMsg: 'Correto! Você concluiu de forma proporcional à evidência.', badMsg: 'Revise as técnicas complementares e o critério para um laudo inconclusivo.',
      quiz: [Q('yc1', '1. Qual técnica compara perfis de massa de proteínas com uma biblioteca?', ['maldi|MALDI-TOF MS', 'micro|Microscopia'], 'maldi'), Q('yc2', '2. Duas espécies com resultados equivalentes. O relato mais rigoroso é:', ['inc|Inconclusivo ou em nível de grupo', 'one|Escolher uma espécie qualquer'], 'inc'), Q('yc3', '3. Que marcador adicional pode ajudar em casos ambíguos?', ['d1d2|Região D1/D2', 'adapt|Adaptadores'], 'd1d2')] },

    { id: 'zika-curation', moduleIndex: 6, module: M6, icon: '🗂️', title: 'Mutações como marcas e curadoria dos dados',
      lead: 'O Brasil confirmou os primeiros casos de Zika em maio de 2015. Pesquisadores investigaram se o vírus já circulava antes, comparando genomas de amostras de diferentes lugares e momentos.',
      body: `<h2>Mutações como marcas de ancestralidade</h2><p>Durante a multiplicação viral surgem alterações no RNA. Algumas são herdadas pelas cópias descendentes e ajudam a reconhecer relações entre linhagens. Mas nem toda alteração é neutra ou informativa: algumas sofrem seleção, outras surgem de forma independente e outras são erro de sequenciamento. Um alinhamento múltiplo organiza dezenas ou centenas de genomas em colunas correspondentes.</p>
<h2>Curadoria antes da árvore</h2><p>O identificador do arquivo corresponde à tabela? A data é a de <strong>coleta</strong> e não a de depósito? O local está documentado, sem ser inferido de outro campo? Há muitos Ns justamente nas regiões que distinguem linhagens? Há duplicatas, contaminação ou sequências muito incompletas?</p>
<div class="callout-box callout-warning"><strong>Por que importa:</strong> uma coleta de 2016 registrada por engano como 2012 altera a escala temporal e distorce a estimativa. Dados incorretos podem produzir uma conclusão convincente, mas falsa.</div>`,
      activity: 'quiz', quizTitle: 'Auditoria de metadados', quizDesc: 'Encontre o problema nos registros.', hint: 'A data certa para o relógio molecular é a de coleta da amostra.',
      okMsg: 'Correto! Boa curadoria vem antes de qualquer árvore.', badMsg: 'Revise o que conferir nos metadados e por que datas erradas distorcem a estimativa.',
      quiz: [Q('zc1', '1. Qual data deve alimentar a estimativa temporal?', ['col|Data de coleta da amostra', 'dep|Data de depósito no banco'], 'col'), Q('zc2', '2. Uma coleta de 2016 registrada como 2012 provoca:', ['dist|Distorção da escala temporal e da estimativa', 'nada|Nenhum efeito'], 'dist'), Q('zc3', '3. Toda mutação é uma boa marca de ancestralidade?', ['no|Não; há seleção, repetição independente e erro', 'yes|Sim, todas'], 'no')] },
    { id: 'zika-tree', moduleIndex: 6, module: M6, icon: '🌳', title: 'Árvore filogenética e relógio molecular',
      lead: 'Duas ferramentas ajudam a reconstruir a história de um vírus: a árvore, que organiza parentescos, e o relógio molecular, que estima quando viveram os ancestrais.',
      body: `<h2>Árvore filogenética</h2><p>É uma <strong>hipótese</strong> de parentesco evolutivo entre as sequências analisadas. Amostras que compartilham mudanças tendem a ficar em ramos próximos, o que permite investigar a origem geográfica provável das linhagens (filogeografia). A árvore <strong>não demonstra quem infectou quem</strong> nem estabelece sozinha uma cadeia de transmissão.</p>
<h2>Relógio molecular</h2><p>Combina diferenças entre sequências, um modelo de evolução e as datas de coleta para estimar quando viveu um ancestral comum. O resultado é uma estimativa com <strong>incerteza</strong>, não uma data exata. Depende da qualidade das datas, da distribuição temporal das amostras e da adequação do modelo.</p>
<h2>Como ler a figura do estudo</h2><p>O eixo horizontal é o tempo estimado; as cores indicam a origem das amostras (Bahia, outros locais do Brasil, outros locais das Américas, ilhas do Pacífico e Sudeste Asiático). Barras nos nós mostram intervalos de incerteza: barras longas significam menor precisão. As letras A, B e C marcam clados destacados.</p>
<div class="callout-box callout-info"><strong>Clado:</strong> grupo de sequências que compartilha um ancestral comum inferido.</div>`,
      activity: 'quiz', quizTitle: 'Leia a árvore com cautela', quizDesc: 'Três interpretações possíveis.', hint: 'Árvore é hipótese de parentesco; o relógio entrega estimativa com incerteza.',
      okMsg: 'Correto! Você separou parentesco, datação e incerteza.', badMsg: 'Revise o que a árvore mostra e o que ela não prova.',
      quiz: [Q('zt1', '1. A árvore filogenética demonstra quem infectou quem?', ['no|Não; é uma hipótese de parentesco', 'yes|Sim, mostra a transmissão direta'], 'no'), Q('zt2', '2. O relógio molecular entrega:', ['est|Uma estimativa com incerteza', 'exact|Uma data exata'], 'est'), Q('zt3', '3. Barras longas nos nós indicam:', ['low|Menor precisão da data estimada', 'high|Maior precisão'], 'low')] },
    { id: 'zika-2016', moduleIndex: 6, module: M6, icon: '🕰️', title: 'O que o estudo de 2016 indicou',
      lead: 'Faria e colaboradores analisaram genomas do Zika de diferentes locais e datas para estimar quando o vírus chegou às Américas.',
      body: `<h2>A estimativa</h2><p>Com os dados disponíveis naquele estudo (Faria et al., Science, 2016), as sequências das Américas apontaram para uma introdução estimada entre <strong>maio e dezembro de 2013</strong>, mais de um ano antes da confirmação dos primeiros casos no Brasil.</p>
<h2>Como tratar a faixa</h2><p>A faixa representa a incerteza do modelo. Ela não deve ser convertida em um dia específico nem em uma rota de transmissão individual.</p>
<h2>Limites</h2><p>A reconstrução depende das amostras disponíveis, de como foram coletadas e registradas e dos métodos usados. Novos genomas e metadados melhores podem refinar ou alterar estimativas anteriores.</p>
<table class="bio-table"><thead><tr><th>Pergunta</th><th>Onde aprofundar</th></tr></thead><tbody><tr><td>Fontes e registros de sequências</td><td>Bancos de nucleotídeos, genomas e leituras (NCBI)</td></tr><tr><td>Qualidade, montagem e alinhamento</td><td>FastQC, BLAST, Galaxy Training Network</td></tr></tbody></table>
<div class="callout-box callout-info"><strong>Ideia central:</strong> a resposta depende da qualidade das sequências, da identificação correta das amostras, da região comparada e do método. Uma porcentagem ou uma data isolada não substitui o contexto biológico.</div>`,
      activity: 'quiz', quizTitle: 'Conclusão do caso Zika', quizDesc: 'Integre o Módulo 6.', hint: 'Estimativa de 2013, com faixa de incerteza, anterior aos casos confirmados em 2015.',
      okMsg: 'Excelente! Você concluiu o caso com rigor e humildade científica.', badMsg: 'Revise a janela estimada, o tratamento da incerteza e os limites do estudo.',
      quiz: [Q('zk1', '1. Qual introdução nas Américas o estudo estimou?', ['y13|Entre maio e dezembro de 2013', 'y15|Em maio de 2015, na confirmação dos casos'], 'y13'), Q('zk2', '2. Como tratar a faixa de datas?', ['unc|Como incerteza do modelo, não como um dia exato', 'day|Como o dia exato da chegada'], 'unc'), Q('zk3', '3. Novos genomas e metadados melhores podem:', ['ref|Refinar ou alterar estimativas anteriores', 'fix|Nunca mudar a estimativa'], 'ref')] }
  );
  MISSIONS.push(
    { title: 'Triagem dos arquivos do sequenciador', brief: 'Chegaram leituras brutas, uma tabela de amostras e um FASTA. A equipe precisa saber o que cada arquivo guarda antes de analisar.', goal: 'Distinguir FASTQ e FASTA, entender o N e o controle de qualidade.', difficulty: 'Recruta', symbol: '▥' },
    { title: 'Reconstrução a partir de fragmentos', brief: 'Fragmentos curtos se sobrepõem. A equipe decide entre montar sem referência ou mapear e resumir tudo em um consenso.', goal: 'Aplicar sobreposição, mapeamento e consenso e reconhecer seus limites.', difficulty: 'Técnico', symbol: '⧉' },
    { title: 'Alinhamento sob suspeita', brief: 'Um alinhamento mostra números impressionantes. Antes de concluir, a equipe precisa interpretar identidade, cobertura e profundidade.', goal: 'Ler as medidas de comparação com cautela e registrar a análise.', difficulty: 'Técnico', symbol: '≈' },
    { title: 'A levedura misteriosa', brief: 'Uma levedura selvagem pode dar um sabor único à receita, mas ninguém sabe qual é a espécie. O código de barras ITS será o ponto de partida.', goal: 'Compreender o ITS como marcador e seus limites.', difficulty: 'Recruta', symbol: '◎' },
    { title: 'Resultados A e B', brief: 'Duas espécies candidatas aparecem no relatório de comparação. Só uma delas sustenta uma hipótese consistente.', goal: 'Avaliar cobertura, identidade e valor E em conjunto.', difficulty: 'Técnico', symbol: '⚖' },
    { title: 'Laudo proporcional à evidência', brief: 'O laboratório precisa entregar um laudo. Há evidências de técnicas diferentes e algumas ambiguidades.', goal: 'Combinar técnicas complementares e relatar conclusões honestas.', difficulty: 'Especialista', symbol: '☑' },
    { title: 'Auditoria de metadados do Zika', brief: 'Antes de construir a árvore, a equipe precisa auditar datas, locais e qualidade das sequências.', goal: 'Reconhecer como erros de curadoria distorcem estimativas.', difficulty: 'Técnico', symbol: '⌕' },
    { title: 'Árvore e relógio', brief: 'Uma árvore com cores e barras de incerteza foi enviada. A equipe deve extrair o que ela mostra e o que não prova.', goal: 'Interpretar árvore filogenética e relógio molecular com cautela.', difficulty: 'Especialista', symbol: '⑂' },
    { title: 'Quando o Zika chegou?', brief: 'Os dados indicam uma circulação anterior à confirmação dos casos. É hora de redigir a conclusão final do caso.', goal: 'Integrar estimativa, incerteza e limites do estudo de 2016.', difficulty: 'Especialista', symbol: '✺' }
  );
  BADGES.push(
    { id: 'seq-analyst', title: 'Analista de Sequências', desc: 'Conclua todas as 3 missões do Módulo 4.', icon: '💻', check: s => LESSONS.filter(l => l.moduleIndex === 4).every(l => s.completed.includes(l.id)) },
    { id: 'yeast-hunter', title: 'Caçador de Leveduras', desc: 'Conclua todas as 3 missões do Módulo 5.', icon: '🍺', check: s => LESSONS.filter(l => l.moduleIndex === 5).every(l => s.completed.includes(l.id)) },
    { id: 'zika-tracker', title: 'Rastreador do Zika', desc: 'Conclua todas as 3 missões do Módulo 6.', icon: '🦟', check: s => LESSONS.filter(l => l.moduleIndex === 6).every(l => s.completed.includes(l.id)) }
  );

  /* ===== MÓDULO 7 · FONTES DE DADOS PARA BIOINFORMÁTICA ===== */
  MODULES.push({ index: 7, name: 'Módulo 7 · Fontes de dados para bioinformática', shortName: 'Módulo 7', subtitle: 'NCBI, UniProt, PDB, InterPro, SRA e GEO: encontrar e registrar os dados certos', gradient: 'from-violet-600 to-fuchsia-700', badgeBg: 'bg-violet-500/15 text-violet-700 dark:text-violet-300', accentHex: '#8b5cf6', icon: '🗄️' });
  const M7 = 'Módulo 7 · Fontes de dados para bioinformática';
  LESSONS.push(
    { id: 'data-search', moduleIndex: 7, module: M7, icon: '🔎', title: 'Da busca ampla à sequência certa',
      lead: 'Antes de comparar, decida com o que comparar, de onde vêm as referências e como outra pessoa recupera os mesmos dados.',
      body: `<h2>Dois formatos frequentes</h2><p><strong>FASTA</strong> é um texto com cabeçalho iniciado por &gt; e a sequência (DNA, RNA ou proteína). <strong>FASTQ</strong> traz as leituras do sequenciador e a qualidade estimada de cada base; use-o quando a análise depende das leituras originais.</p>
<h2>Buscando no Nucleotide</h2><p>Para identificar uma levedura por DNA, comece no banco <strong>Nucleotide</strong> e restrinja organismo e região:</p><div class="callout-box callout-note"><code>Saccharomyces cerevisiae[Organism] AND ITS[Title]</code><br>[Organism] restringe ao organismo, [Title] procura ITS no título e AND exige as duas condições.</div>
<p>Essa consulta acha referências de <em>S. cerevisiae</em>. Para uma amostra desconhecida, inclua também espécies candidatas, como <em>S. paradoxus</em>, para não testar uma única hipótese.</p>
<p>Uma busca ampla no portal do NCBI por <em>Saccharomyces cerevisiae</em> pode trazer genes, sequências, artigos e outros tipos de registro. O <strong>Nucleotide</strong> é o banco em que você pesquisa e abre os registros de DNA e RNA das coleções GenBank e RefSeq.</p>
<h2>GenBank, RefSeq e conferência</h2><p><strong>GenBank</strong> reúne sequências depositadas por pesquisadores; <strong>RefSeq</strong> oferece referências mantidas pelo NCBI. Ao abrir um resultado, confira descrição, organismo, região, linhagem, tamanho e código de acesso, e salve o código com a versão (o sufixo .1, .2…). A busca gera <strong>candidatos</strong>; o registro completo fornece o contexto. Antes de baixar o arquivo, verifique se a sequência corresponde à região necessária.</p>
<div class="callout-box callout-warning"><strong>Pergunta de controle:</strong> estou comparando a mesma região, no mesmo tipo de molécula e em orientação compatível? Um nome parecido não garante a referência adequada.</div>`,
      activity: 'quiz', quizTitle: 'Escolha o dado certo', quizDesc: 'Três decisões de busca.', hint: 'FASTQ guarda qualidade por base; a consulta combina organismo e região; sempre anote a versão.',
      okMsg: 'Correto! Você busca, filtra e registra com critério.', badMsg: 'Revise os formatos, a consulta com [Organism] e [Title] e a diferença entre GenBank e RefSeq.',
      quiz: [Q('ds1', '1. Qual formato é necessário quando a análise depende das leituras originais?', ['fastq|FASTQ', 'fasta|FASTA'], 'fastq'), Q('ds2', '2. Por que incluir S. paradoxus na busca por uma amostra desconhecida?', ['cand|Para não limitar a comparação a uma única hipótese', 'sam|Porque ela é sempre a espécie da amostra'], 'cand'), Q('ds3', '3. O que é o RefSeq?', ['ref|Sequências de referência mantidas pelo NCBI', 'dep|Sequências depositadas sem revisão'], 'ref')] },
    { id: 'data-gene-protein', moduleIndex: 7, module: M7, icon: '🧪', title: 'Do ITS ao gene, à proteína e à família',
      lead: 'Quando a pergunta muda da espécie para um gene, mudam também os registros, as linhagens e os bancos consultados.',
      body: `<h2>Do registro ITS ao FASTA</h2><p>Abra <strong>NR_111007.1</strong>, um registro RefSeq da região ITS de <em>S. cerevisiae</em>, linhagem CBS 1171. Na visualização GenBank, leia a descrição e as anotações e anote espécie, linhagem, código completo e versão. Para comparar as letras com as da amostra, baixe também o <strong>FASTA</strong>: ele mantém o cabeçalho com o identificador e permite que o programa leia a sequência.</p>
<h2>E se a pergunta passar da espécie para um gene?</h2><p>O ITS ajuda a identificar fungos. Para estudar uma proteína do citoesqueleto, siga outro conjunto de registros: procure <strong>ACT1</strong> no NCBI Gene, confira se o organismo é <em>S. cerevisiae</em> S288C, abra o <strong>Gene ID 850504</strong> e, a partir dele, localize o mRNA <strong>NM_001179927.1</strong> e a proteína <strong>NP_116614.1</strong>.</p>
<h2>Mapa dos identificadores</h2>
<table class="bio-table"><thead><tr><th>Código</th><th>Banco</th><th>Identifica</th></tr></thead><tbody><tr><td><strong>NR_111007.1</strong></td><td>RefSeq</td><td>Região ITS de S. cerevisiae, linhagem CBS 1171</td></tr><tr><td><strong>AJ229059.1; KU527068.1</strong></td><td>GenBank</td><td>Sequências depositadas por pesquisadores (S. paradoxus CBS 432; Zika Natal RGN)</td></tr><tr><td><strong>850504</strong></td><td>NCBI Gene</td><td>Gene ACT1 (S288C)</td></tr><tr><td><strong>NM_001179927.1</strong></td><td>RefSeq</td><td>mRNA parcial de ACT1</td></tr><tr><td><strong>NP_116614.1</strong></td><td>RefSeq Protein</td><td>Proteína actina</td></tr><tr><td><strong>GCF_000146045.2</strong></td><td>NCBI Datasets</td><td>Montagem S288C</td></tr><tr><td><strong>P60010</strong></td><td>UniProtKB</td><td>Actina, entrada revisada (Swiss-Prot)</td></tr><tr><td><strong>1YAG</strong></td><td>PDB</td><td>Estrutura da actina, cadeia A</td></tr><tr><td><strong>IPR004000</strong></td><td>InterPro</td><td>Família da actina</td></tr></tbody></table>
<h2>Cuidados</h2><p>O mRNA <strong>parcial</strong> não representa o transcrito inteiro. CBS 1171 e S288C são linhagens diferentes: não trate os registros como do mesmo material. Para coordenadas no genoma, procure a montagem S288C <strong>GCF_000146045.2</strong> no NCBI Datasets ou a anotação correspondente no <strong>Saccharomyces Genome Database (SGD)</strong>. O FASTA e o arquivo de anotação <strong>GFF3</strong> precisam ser da <strong>mesma montagem</strong>; caso contrário, as coordenadas podem não coincidir.</p>
<p>No NCBI Protein, NP_116614.1 é a sequência de aminoácidos da actina de S288C, e no UniProtKB a mesma proteína é a entrada P60010. Confira a ligação entre os registros, o organismo, o gene ACT1 e a sequência: proteínas com o mesmo nome podem pertencer a organismos ou linhagens diferentes.</p>
<p>No UniProt, Swiss-Prot é revisada manualmente; TrEMBL pode ter informação de análises computacionais. No PDB, a estrutura 1YAG foi obtida por raios X e inclui também um segmento da gelsolina humana, então selecione a cadeia A para ver a actina da levedura. Para analisar a sequência, use o FASTA; para examinar posições no espaço, abra a estrutura tridimensional ou baixe o arquivo de coordenadas. No InterPro, procure P60010: a família da actina (IPR004000) reúne proteínas relacionadas. A classificação ajuda a levantar hipóteses sobre sequências pouco conhecidas, mas atribuir uma função específica exige avaliar a qualidade da correspondência e as evidências.</p>
<p>Para a anotação funcional no UniProt, confira também a <strong>evidência</strong> associada a cada informação.</p>`,
      activity: 'quiz', quizTitle: 'Siga os códigos', quizDesc: 'Relacione registros, linhagens e bancos.', hint: 'Cada banco responde a uma pergunta: gene, proteína, estrutura ou família. Cuidado com linhagem e com "parcial".',
      okMsg: 'Correto! Você navegou entre bancos sem misturar registros.', badMsg: 'Revise a tabela e os cuidados com linhagens, mRNA parcial e montagem.',
      quiz: [Q('dg1', '1. Em 1YAG, qual cadeia corresponde à actina da levedura?', ['a|Cadeia A', 'gel|A gelsolina humana'], 'a'), Q('dg2', '2. Por que não misturar NR_111007.1 e ACT1 (S288C)?', ['lin|São linhagens diferentes: CBS 1171 e S288C', 'same|Porque são o mesmo registro'], 'lin'), Q('dg3', '3. FASTA e GFF3 para coordenadas devem:', ['mont|Ser da mesma montagem', 'any|Vir de qualquer montagem'], 'mont')] },
    { id: 'data-zika-reads', moduleIndex: 7, module: M7, icon: '🦟', title: 'Da sequência viral às leituras originais',
      lead: 'Para estudar o Zika, junte sequências com data e local de coleta e saiba voltar às leituras que sustentam cada genoma.',
      body: `<h2>Comece pelo artigo</h2><p>Para investigar quando o Zika chegou às Américas, o estudo de Faria e colaboradores combinou sequências de amostras diferentes com datas e locais de coleta. Comece pelo artigo para saber quais amostras foram analisadas; depois localize as sequências pelos códigos de acesso e confira os metadados no registro e no material suplementar.</p>
<h2>Versões importam</h2><p>KU527068.1 está associado à linhagem Natal RGN (Natal, Rio Grande do Norte, Brasil, conforme o registro); KJ776791.2, à H/PF/2013 (Polinésia Francesa). Os dois exemplos ilustram sequências de locais e datas diferentes, mas a reconstrução da história de circulação depende do <strong>conjunto completo</strong> de amostras e do método, não apenas desses registros. KJ776791.1 descrevia a região codificante e a .2 é genoma completo: <strong>não são intercambiáveis</strong>. Use o código completo.</p>
<h2>Monte a tabela antes de comparar</h2><p>Registre código com versão, local e data de coleta, precisão da data e fonte. Se o registro só informa 2015, anote <strong>2015</strong>, sem inventar mês ou dia, e não confunda coleta com depósito.</p>
<table class="bio-table"><thead><tr><th>Campo</th><th>Exemplo de preenchimento</th></tr></thead><tbody><tr><td><strong>Código com versão</strong></td><td>KU527068.1</td></tr><tr><td><strong>Local de coleta</strong></td><td>Natal, Rio Grande do Norte, Brasil (conforme o registro)</td></tr><tr><td><strong>Data de coleta</strong></td><td>2015 (quando o registro informa somente o ano)</td></tr><tr><td><strong>Precisão da data</strong></td><td>Ano</td></tr><tr><td><strong>Fonte da informação</strong></td><td>Registro, artigo ou material suplementar</td></tr></tbody></table>
<p>As sequências depositadas permitem comparar genomas já montados. Se surgir dúvida sobre o apoio a uma base ou for preciso reconstruir o genoma, procure as leituras associadas à amostra, quando houver vínculo público.</p>
<h2>Das sequências às leituras</h2><p><strong>BioProject</strong> agrupa um projeto; <strong>BioSample</strong> descreve o material biológico; um registro <strong>SRR</strong> do SRA (ou do ENA) identifica as leituras de uma execução. Uma amostra pode ter várias execuções: confira o vínculo com o BioSample antes de contar amostras. </p>
<table class="bio-table"><thead><tr><th>Código</th><th>Banco</th><th>Identifica</th></tr></thead><tbody><tr><td><strong>PRJNA281544</strong></td><td>NCBI BioProject</td><td>Projeto de pesquisa que agrupa dados relacionados</td></tr><tr><td><strong>SAMN…</strong></td><td>NCBI BioSample</td><td>Material biológico ou amostra</td></tr><tr><td><strong>SRP… / SRR…</strong></td><td>SRA</td><td>Estudo / execução de sequenciamento e suas leituras</td></tr><tr><td><strong>GSE68022 / GSM…</strong></td><td>GEO</td><td>Série de experimento / amostra</td></tr></tbody></table>
<p>Se você começa por um FASTA montado, já tem uma sequência pronta para comparar. Se precisa conferir a qualidade por base ou refazer o consenso, procure as leituras em <strong>FASTQ</strong>: elas preservam a evidência que sustenta a sequência montada.</p>
<h2>Outro estudo da levedura: GEO</h2><p>No <strong>GEO</strong>, a série <strong>GSE68022</strong>, sobre <em>splicing</em> em <em>S. cerevisiae</em>, descreve o experimento e lista amostras com códigos GSM. No percurso do material, ela aponta para o BioProject PRJNA281544 e para o estudo SRP057417 no SRA; siga os vínculos até as execuções e confirme a ligação no registro antes de reunir arquivos. Se a pergunta é onde ocorre uma junção entre éxons, reúna também a <strong>montagem do genoma e a anotação</strong> da mesma análise: sequência, montagem e anotação precisam pertencer à mesma referência.</p>
<h2>O que guardar</h2><p>Consulta e filtros, data de acesso e identificadores com versão, vínculos entre projeto, amostra e execução, tipo de arquivo (FASTA, FASTQ, GFF3), cópia dos dados originais e o registro das exclusões com seus motivos.</p>
<div class="callout-box callout-info"><strong>Regra de ouro:</strong> use apenas informações documentadas no registro, no artigo ou no material suplementar.</div>`,
      activity: 'quiz', quizTitle: 'Rastreie a amostra', quizDesc: 'Escolha o dado e documente-o.', hint: 'Sem a versão o registro é ambíguo; sem o vínculo com o BioSample, a contagem de amostras pode errar.',
      okMsg: 'Excelente! Você recuperou e documentou os dados de forma reprodutível.', badMsg: 'Revise versões, precisão da data e a cadeia BioProject, BioSample e SRR.',
      quiz: [Q('dz1', '1. KJ776791.1 e KJ776791.2 podem ser usados como sinônimos?', ['no|Não; cobrem partes diferentes do genoma', 'yes|Sim, é o mesmo registro'], 'no'), Q('dz2', '2. O registro informa apenas 2015. Como anotar a data?', ['y|2015, com precisão de ano', 'inv|Escolher um mês provável'], 'y'), Q('dz3', '3. Qual arquivo permite refazer o consenso e checar a qualidade por base?', ['fq|FASTQ das leituras (SRR)', 'fa|Somente o FASTA montado'], 'fq')] },
    { id: 'data-exercise', moduleIndex: 7, module: M7, icon: '📋', title: 'Exercício de recuperação e glossário',
      lead: 'Volte à pergunta inicial: qual é a levedura? Depois, escolha uma entrada do Zika e documente apenas o que está registrado nas fontes.',
      body: `<h2>Exercício de recuperação e escolha de dados</h2><p>Use somente informações documentadas no registro, no artigo ou no material suplementar. Preencha mentalmente (ou em um caderno) a tabela abaixo.</p>
<table class="bio-table"><thead><tr><th>Item</th><th>Sua resposta</th></tr></thead><tbody><tr><td><strong>Código ITS (com versão)</strong></td><td>…</td></tr><tr><td><strong>Espécie e linhagem da referência</strong></td><td>…</td></tr><tr><td><strong>Por que escolheu FASTA, anotação ou FASTQ?</strong></td><td>…</td></tr><tr><td><strong>Entrada de Zika escolhida (código com versão)</strong></td><td>…</td></tr><tr><td><strong>Local e data de coleta (com a precisão documentada)</strong></td><td>…</td></tr><tr><td><strong>Para essa entrada, qual arquivo é necessário e por quê?</strong></td><td>…</td></tr></tbody></table>
<div class="callout-box callout-info"><strong>Gabarito parcial:</strong> o ITS de <em>S. cerevisiae</em> (CBS 1171) é NR_111007.1; ele ajuda a identificar a espécie e, para comparar letras, o FASTA basta. Se a pergunta exigir a qualidade por base, o arquivo necessário é o FASTQ das leituras.</div>
<h2>Glossário</h2>
<table class="bio-table"><thead><tr><th>Termo</th><th>Significado</th></tr></thead><tbody><tr><td><strong>Código de acesso</strong></td><td>Identificador que permite localizar um registro em um banco de dados.</td></tr><tr><td><strong>Versão do registro</strong></td><td>Sufixo numérico após o ponto que identifica uma versão específica da sequência.</td></tr><tr><td><strong>RefSeq</strong></td><td>Coleção de sequências de referência mantida pelo NCBI.</td></tr><tr><td><strong>GenBank</strong></td><td>Coleção de sequências depositadas por pesquisadores e instituições.</td></tr><tr><td><strong>GFF3</strong></td><td>Formato de texto usado para anotar características e coordenadas em sequências.</td></tr><tr><td><strong>BioProject</strong></td><td>Registro que agrupa dados associados a um projeto de pesquisa.</td></tr><tr><td><strong>BioSample</strong></td><td>Registro que descreve o material biológico do qual os dados foram obtidos.</td></tr><tr><td><strong>SRA Run (SRR)</strong></td><td>Registro de uma execução de sequenciamento e das leituras correspondentes.</td></tr><tr><td><strong>GEO</strong></td><td>Repositório de dados de expressão gênica e outros experimentos funcionais.</td></tr></tbody></table>
<h2>Para aprofundar</h2><p>Faria et al., <em>Science</em> (2016), DOI 10.1126/science.aaf5036; portais do NCBI (Nucleotide, Gene, Protein, RefSeq, Datasets, BioProject, BioSample, SRA e GEO), ENA, SGD, UniProtKB, RCSB PDB e InterPro.</p>`,
      activity: 'quiz', quizTitle: 'Recupere e documente', quizDesc: 'Três decisões finais do módulo.', hint: 'BioSample descreve o material; para ver posições no espaço use a estrutura 3D; junções entre éxons exigem montagem e anotação.',
      okMsg: 'Correto! Você fechou o módulo com recuperação e registro de dados rigorosos.', badMsg: 'Revise BioProject, BioSample e SRR, o uso do PDB e o que reunir para junções entre éxons.',
      quiz: [Q('dx1', '1. Qual registro descreve o material biológico do qual os dados foram obtidos?', ['bs|BioSample', 'bp|BioProject'], 'bs'), Q('dx2', '2. Para examinar posições da actina no espaço (1YAG), o que abrir?', ['3d|A estrutura 3D ou o arquivo de coordenadas', 'fa|Apenas o FASTA da sequência'], '3d'), Q('dx3', '3. Para localizar uma junção entre éxons, o que reunir além das leituras?', ['ann|Montagem e anotação da mesma referência', 'any|Qualquer montagem disponível'], 'ann')] }
  );
  MISSIONS.push(
    { title: 'Busca de referência', brief: 'A equipe precisa baixar a referência certa antes de rodar qualquer programa de comparação.', goal: 'Escolher formato, banco e consulta e registrar a versão.', difficulty: 'Recruta', symbol: '⌕' },
    { title: 'Do ITS à actina', brief: 'A pergunta mudou da espécie para um gene e sua proteína. Cada banco guarda uma peça do quebra-cabeça.', goal: 'Relacionar gene, mRNA, proteína, estrutura e família sem misturar linhagens.', difficulty: 'Técnico', symbol: '⛓' },
    { title: 'Arquivo do Zika', brief: 'Uma tabela de amostras precisa ser montada e as leituras originais localizadas para sustentar o estudo.', goal: 'Documentar versão, data, BioSample e SRR de forma reprodutível.', difficulty: 'Especialista', symbol: '🗄' },
    { title: 'Prontuário de recuperação', brief: 'A equipe precisa fechar um registro completo: espécie, gene, amostra de Zika e arquivos, tudo documentado e repetível.', goal: 'Integrar escolha de formato, versão, metadados e vínculos entre bancos.', difficulty: 'Especialista', symbol: '📋' }
  );
  BADGES.push({ id: 'data-hunter', title: 'Caçador de Dados', desc: 'Conclua todas as 4 missões do Módulo 7.', icon: '🗄️', check: s => LESSONS.filter(l => l.moduleIndex === 7).every(l => s.completed.includes(l.id)) });

  /* ===== MÓDULO 8 · FERRAMENTAS DE BIOINFORMÁTICA ===== */
  MODULES.push({ index: 8, name: 'Módulo 8 · Ferramentas de bioinformática', shortName: 'Módulo 8', subtitle: 'FastQC, fastp, Minimap2, SAMtools, SPAdes, BLAST, MAFFT, IQ-TREE e BEAST: da pergunta à ferramenta', gradient: 'from-teal-600 to-emerald-700', badgeBg: 'bg-teal-500/15 text-teal-700 dark:text-teal-300', accentHex: '#14b8a6', icon: '🛠️' });
  const M8 = 'Módulo 8 · Ferramentas de bioinformática';
  LESSONS.push(
    { id: 'tools-map', moduleIndex: 8, module: M8, icon: '🧭', title: 'Da pergunta à ferramenta',
      lead: 'Um genoma viral tem milhares de bases e o de uma levedura, milhões. Ler à mão não é viável: a decisão que orienta tudo é qual arquivo você tem e o que deseja descobrir com ele.',
      body: `<h2>Por que usar ferramentas?</h2><p>Mutações alteram as letras (A, T/U, C, G) e podem gerar novas variantes, mas comparar milhares ou milhões de bases manualmente é inviável. A bioinformática usa ferramentas para avaliar leituras, reconstruir sequências, comparar registros e investigar diferenças.</p>
<div class="callout-box callout-warning"><strong>Antes de executar:</strong> as ferramentas não corrigem um desenho experimental inadequado. Defina a pergunta, confira a origem dos dados e só então escolha o programa e seus parâmetros.</div>
<h2>Mapa: da pergunta à ferramenta</h2><p>É um percurso possível, não uma receita obrigatória: nem toda análise passa por todas as etapas.</p>
<table class="bio-table"><thead><tr><th>Pergunta</th><th>Entrada</th><th>Ferramenta</th><th>Saída</th></tr></thead><tbody><tr><td>Qualidade adequada?</td><td>FASTQ</td><td><strong>FastQC</strong></td><td>Relatório de qualidade</td></tr><tr><td>Remover adaptadores e leituras ruins?</td><td>FASTQ</td><td><strong>fastp</strong></td><td>FASTQ filtrado + relatório</td></tr><tr><td>Onde cada leitura se encaixa?</td><td>FASTQ + FASTA de referência</td><td><strong>Minimap2 + SAMtools</strong></td><td>BAM ordenado e indexado</td></tr><tr><td>Reconstruir sem referência?</td><td>FASTQ</td><td><strong>SPAdes</strong></td><td>FASTA de contigs</td></tr><tr><td>Diferenças em relação à referência?</td><td>BAM + FASTA</td><td><strong>BCFtools</strong></td><td>VCF de variantes candidatas</td></tr><tr><td>Qual referência se parece com este DNA?</td><td>FASTA de nucleotídeos</td><td><strong>BLASTn</strong></td><td>Lista de correspondências</td></tr><tr><td>Que proteína ou família é esta?</td><td>FASTA de aminoácidos</td><td><strong>BLASTp + InterPro</strong></td><td>Proteínas semelhantes, famílias e domínios</td></tr><tr><td>Comparar várias amostras?</td><td>FASTA com várias sequências</td><td><strong>MAFFT</strong></td><td>Alinhamento múltiplo</td></tr><tr><td>Parentesco entre elas?</td><td>Alinhamento</td><td><strong>IQ-TREE</strong></td><td>Árvore filogenética</td></tr><tr><td>Quando viveu um ancestral comum?</td><td>Alinhamento + datas de coleta</td><td><strong>BEAST</strong></td><td>Árvore datada com incerteza</td></tr></tbody></table>
<h2>FASTA: uma sequência identificada</h2><div class="callout-box callout-example"><div class="callout-title">Exemplo de FASTA</div><pre>&gt;identificador descricao_do_registro
ATGGAATTCTAA</pre></div>
<h2>FASTQ: leituras acompanhadas de qualidade</h2><p>Cada leitura ocupa quatro linhas: identificador, bases, separador (+) e caracteres de qualidade. Na codificação usual <strong>Phred+33</strong>, cada caractere é uma pontuação para a base correspondente.</p>
<div class="callout-box callout-example"><div class="callout-title">Exemplo de FASTQ</div><pre>@leitura_1
GATTACA
+
IIIIII#</pre><p class="mb-0">Há um caractere de qualidade para cada uma das sete bases. <strong>I</strong> corresponde a Q40 (erro estimado de 1 em 10.000); <strong>#</strong> corresponde a Q2 (erro próximo de 63%). A última base é muito menos confiável. Em caso de dúvida, confira a codificação na origem dos dados.</p></div>
<div class="callout-box callout-info"><strong>Como escolher:</strong> “qual referência se parece com este DNA?” começa pelo FASTA. “Posso confiar nesta base?” ou “preciso refazer a sequência?” exige as leituras originais em FASTQ.</div>`,
      activity: 'quiz', quizTitle: 'Escolha o arquivo e a ferramenta', quizDesc: 'Três decisões iniciais.', hint: 'FASTQ guarda a qualidade por base; # em Phred+33 vale Q2; “qual referência?” pede BLASTn.',
      okMsg: 'Correto! Você parte da pergunta e do arquivo antes de escolher o programa.', badMsg: 'Revise o mapa e a leitura dos caracteres de qualidade do FASTQ.',
      quiz: [Q('tm1', '1. Você quer saber se pode confiar em uma base específica. Qual arquivo procurar?', ['fq|FASTQ das leituras originais', 'fa|FASTA de uma referência'], 'fq'), Q('tm2', '2. Em Phred+33, o caractere # corresponde a:', ['q2|Q2, erro estimado próximo de 63%', 'q40|Q40, erro de 1 em 10.000'], 'q2'), Q('tm3', '3. Qual ferramenta responde “qual referência se parece com este DNA?”', ['blastn|BLASTn', 'fastqc|FastQC'], 'blastn')] },
    { id: 'tools-reads', moduleIndex: 8, module: M8, icon: '🧰', title: 'Qualidade, mapeamento, montagem e variantes',
      lead: 'Com muitos fragmentos curtos, é preciso conferir a qualidade e decidir: encaixar as leituras em uma referência ou reconstruir segmentos maiores com os próprios fragmentos.',
      body: `<h2>Confira a qualidade das leituras</h2><p><strong>FastQC</strong> recebe um FASTQ e gera um relatório de controle de qualidade. Um dos gráficos mostra a qualidade ao longo das leituras: uma queda acentuada perto das extremidades merece revisão. O relatório também pode apontar adaptadores e outros padrões.</p><p><strong>fastp</strong> corta adaptadores, filtra leituras ou apara extremidades segundo critérios escolhidos, e produz novos FASTQ e um relatório. Compare a qualidade e a quantidade de leituras antes e depois; se o filtro remover uma fração grande, investigue a causa antes de seguir.</p>
<div class="callout-box callout-info"><strong>Diferença essencial:</strong> o FastQC <em>descreve</em> o que foi observado; o fastp <em>modifica</em> o conjunto de leituras. Um relatório não é uma limpeza, e a limpeza não transforma FASTQ em FASTA.</div>
<h2>Mapear leituras a uma referência</h2><p><strong>Minimap2</strong> alinha leituras a uma referência, com parâmetros para cada tipo de leitura. A saída SAM pode ser convertida em <strong>BAM</strong> (alinhamentos em formato binário). <strong>SAMtools</strong> ordena o BAM por coordenada, cria um índice e consulta regiões, o que permite verificar quantas leituras cobrem uma posição e se o consenso está sustentado pelos dados.</p>
<h2>Montar sem referência</h2><p><strong>SPAdes</strong> é uma opção de montagem <em>de novo</em>, muito usada com leitura curta (como Illumina). Usa sobreposições entre fragmentos e entrega um FASTA de <strong>contigs</strong>. Regiões repetidas ou com poucas leituras podem permanecer fragmentadas. Exemplo: ACGT e GTTA compartilham GT e formam ACGTTA; se GT aparecer em vários locais, outras leituras precisam sustentar a junção.</p>
<h2>Diferenças em relação à referência</h2><p><strong>BCFtools</strong> usa alinhamentos para identificar diferenças candidatas e gera um <strong>VCF</strong> (posição, base de referência e base alternativa). Antes de interpretar, verifique profundidade, qualidade das bases e dos alinhamentos e a proporção de leituras que sustentam a alteração. A saída é uma lista de candidatas, não confirmação de efeito biológico.</p>`,
      activity: 'quiz', quizTitle: 'Escolha a estratégia', quizDesc: 'Do fragmento ao resultado.', hint: 'FastQC descreve, fastp modifica; sem referência, monte; VCF lista candidatas.',
      okMsg: 'Correto! Você distingue avaliar, limpar, mapear, montar e chamar variantes.', badMsg: 'Revise o papel de cada ferramenta e o que cada saída realmente significa.',
      quiz: [Q('tr1', '1. Qual ferramenta modifica o conjunto de leituras (corta adaptadores, filtra)?', ['fastp|fastp', 'fastqc|FastQC'], 'fastp'), Q('tr2', '2. Não existe referência adequada. Qual estratégia usar?', ['denovo|Montagem de novo (por exemplo, SPAdes)', 'map|Mapear com Minimap2'], 'denovo'), Q('tr3', '3. Um VCF mostra uma variante. Isso significa:', ['cand|Uma diferença candidata que exige checagem', 'conf|Efeito biológico confirmado'], 'cand')] },
    { id: 'tools-compare', moduleIndex: 8, module: M8, icon: '🔬', title: 'Comparar, alinhar e datar',
      lead: 'BLAST localiza referências candidatas; MAFFT organiza posições comparáveis; IQ-TREE estima relações; BEAST estima tempos. Cada etapa responde a uma pergunta diferente.',
      body: `<h2>Buscar semelhantes: BLASTn e BLASTp</h2><p><strong>BLASTn</strong> recebe DNA ou RNA e procura trechos semelhantes em um banco de nucleotídeos. No caso da levedura, você envia um fragmento ITS e recebe uma lista de correspondências. Observe a <strong>cobertura da consulta</strong> e a <strong>identidade</strong>, além do valor E, do comprimento do alinhamento e da qualidade das referências.</p><p>Se a pergunta é sobre a actina, a consulta é uma sequência de aminoácidos: o <strong>BLASTp</strong> busca proteínas semelhantes e o <strong>InterPro</strong> associa sequências a famílias, domínios e sítios funcionais. Semelhança ou anotação automática ajuda a formular hipóteses, mas não prova uma função específica.</p>
<h2>Várias amostras lado a lado: MAFFT</h2><p><strong>MAFFT</strong> produz um alinhamento múltiplo: cada sequência em uma linha, posições correspondentes na mesma coluna e traços para lacunas. No caso do Zika, ajuda a ver quais diferenças são compartilhadas. Antes, confirme que os registros cobrem regiões equivalentes e que a orientação está correta.</p>
<h2>Relações e datas: IQ-TREE e BEAST</h2><p><strong>IQ-TREE</strong> usa um alinhamento para estimar uma árvore filogenética; os ramos representam relações evolutivas inferidas, não transmissões individuais. Para estimar quando viveu um ancestral comum são necessárias <strong>datas de coleta</strong> e um modelo de relógio molecular. <strong>BEAST</strong> combina dados genéticos, temporais e um modelo evolutivo para produzir estimativas acompanhadas de incerteza.</p>
<table class="bio-table"><thead><tr><th>Ferramenta</th><th>Responde a</th></tr></thead><tbody><tr><td><strong>BLAST</strong></td><td>Quais referências candidatas se parecem com a consulta?</td></tr><tr><td><strong>MAFFT</strong></td><td>Quais posições são comparáveis entre várias sequências?</td></tr><tr><td><strong>IQ-TREE</strong></td><td>Quais relações entre as sequências são estimadas?</td></tr><tr><td><strong>BEAST</strong></td><td>Quando divergiram, se há dados temporais adequados?</td></tr></tbody></table>
<div class="callout-box callout-warning"><strong>Cuidado:</strong> a saída de uma etapa não responde a todas as outras perguntas.</div>`,
      activity: 'quiz', quizTitle: 'Interprete as saídas', quizDesc: 'Três leituras cuidadosas.', hint: 'MAFFT alinha; IQ-TREE estima árvore; BEAST precisa de datas de coleta; semelhança não prova função.',
      okMsg: 'Excelente! Você associou cada ferramenta à pergunta que ela responde.', badMsg: 'Revise a tabela de perguntas e o que cada resultado permite concluir.',
      quiz: [Q('tc1', '1. O que o MAFFT produz?', ['msa|Um alinhamento múltiplo', 'tree|Uma árvore datada'], 'msa'), Q('tc2', '2. Para estimar o tempo de um ancestral comum no BEAST, é preciso incluir:', ['dates|Datas de coleta e um modelo de relógio molecular', 'blast|Apenas o resultado do BLAST'], 'dates'), Q('tc3', '3. Uma semelhança no BLASTp prova uma função específica?', ['no|Não; ajuda a formular hipóteses', 'yes|Sim, sempre'], 'no')] }
  );
  MISSIONS.push(
    { title: 'Da pergunta ao programa', brief: 'Chegaram arquivos de formatos diferentes e várias perguntas. Antes de rodar qualquer coisa, a equipe precisa casar cada pergunta com o arquivo e a ferramenta.', goal: 'Escolher o arquivo e a ferramenta a partir da pergunta e ler a qualidade do FASTQ.', difficulty: 'Recruta', symbol: '🧭' },
    { title: 'Oficina de leituras', brief: 'Leituras curtas precisam ser avaliadas, limpas e encaixadas. A equipe escolhe entre mapear e montar e examina variantes candidatas.', goal: 'Distinguir FastQC, fastp, Minimap2, SAMtools, SPAdes e BCFtools.', difficulty: 'Técnico', symbol: '🧰' },
    { title: 'Do BLAST ao relógio', brief: 'Um relatório mistura saídas de BLAST, MAFFT, IQ-TREE e BEAST. É preciso dizer o que cada uma responde e o que não prova.', goal: 'Associar cada ferramenta de comparação à pergunta correta, com cautela.', difficulty: 'Especialista', symbol: '🔬' }
  );
  BADGES.push({ id: 'tool-master', title: 'Mestre das Ferramentas', desc: 'Conclua todas as 3 missões do Módulo 8.', icon: '🛠️', check: s => LESSONS.filter(l => l.moduleIndex === 8).every(l => s.completed.includes(l.id)) });

  /* ===== MÓDULO 9 · BIBLIOTECAS E TUTORIAL BIOPYTHON ===== */
  MODULES.push({ index: 9, name: 'Módulo 9 · Bibliotecas e tutorial com Biopython', shortName: 'Módulo 9', subtitle: 'Biopython, pandas, pysam, scikit-bio, Galaxy e Snakemake: comparar um fragmento ITS com código', gradient: 'from-indigo-600 to-blue-700', badgeBg: 'bg-indigo-500/15 text-indigo-700 dark:text-indigo-300', accentHex: '#6366f1', icon: '🐍' });
  const M9 = 'Módulo 9 · Bibliotecas e tutorial com Biopython';
  LESSONS.push(
    { id: 'libs-intro', moduleIndex: 9, module: M9, icon: '📚', title: 'Ferramenta ou biblioteca?',
      lead: 'Uma ferramenta executa uma tarefa quando você fornece arquivos e opções. Uma biblioteca oferece funções que você chama dentro de um programa seu.',
      body: `<h2>Qual é a diferença?</h2><p>O BLASTn realiza uma busca em um banco. Com <strong>Biopython</strong>, você abre um FASTA, recorta uma sequência e executa uma comparação par a par no próprio código.</p>
<table class="bio-table"><thead><tr><th>Biblioteca</th><th>Para que serve</th></tr></thead><tbody><tr><td><strong>Biopython</strong></td><td>Lê e grava sequências (módulo SeqIO), recorta e traduz, e oferece rotinas de alinhamento.</td></tr><tr><td><strong>pandas</strong></td><td>Organiza e combina tabelas. No Zika, une códigos de acesso a uma planilha com local e data de coleta (o código é a chave) e localiza sequências sem metadados.</td></tr><tr><td><strong>pysam</strong></td><td>Lê alinhamentos e variantes em Python; abre um BAM e examina quais leituras apoiam uma base.</td></tr><tr><td><strong>scikit-bio</strong></td><td>Estruturas e funções para sequências, matrizes de distância e árvores.</td></tr></tbody></table>
<h2>Guardar um caminho que possa ser repetido</h2><p><strong>Galaxy</strong> executa ferramentas pelo navegador e guarda o histórico das etapas. <strong>Snakemake</strong> descreve em arquivos quais entradas cada etapa usa e quais saídas produz. Em ambos, registre versões, parâmetros e identificadores.</p>
<div class="callout-box callout-warning"><strong>Atenção:</strong> um histórico ajuda a repetir o percurso, mas não substitui o controle da qualidade dos dados e dos metadados.</div>`,
      activity: 'quiz', quizTitle: 'Escolha a biblioteca', quizDesc: 'Três situações de código.', hint: 'Biblioteca é chamada dentro do seu código; pandas combina tabelas; pysam lê BAM.',
      okMsg: 'Correto! Você escolhe a biblioteca conforme o dado e a tarefa.', badMsg: 'Revise a diferença entre ferramenta e biblioteca e o papel de cada pacote.',
      quiz: [Q('li1', '1. Qual é a diferença entre ferramenta e biblioteca?', ['lib|Biblioteca oferece funções chamadas dentro do seu programa', 'same|Não há diferença'], 'lib'), Q('li2', '2. Qual biblioteca une códigos de acesso a uma planilha com local e data de coleta?', ['pd|pandas', 'ps|pysam'], 'pd'), Q('li3', '3. Qual biblioteca abre um BAM em Python?', ['pysam|pysam', 'bio|SeqIO do Biopython para tabelas'], 'pysam')] },
    { id: 'libs-script', moduleIndex: 9, module: M9, icon: '⌨️', title: 'Tutorial: preparar e escrever o script',
      lead: 'Você retirará um fragmento de 100 bases de um registro conhecido e o comparará com duas referências. O exercício testa o código; não identifica uma amostra desconhecida.',
      body: `<h2>1. Baixe os dois arquivos FASTA</h2><p>No NCBI, abra cada registro, selecione a visualização FASTA e salve o arquivo mantendo o cabeçalho com &gt;. Coloque ambos na mesma pasta, com estes nomes exatos:</p>
<table class="bio-table"><thead><tr><th>Arquivo</th><th>Conteúdo</th></tr></thead><tbody><tr><td><strong>NR_111007.1.fasta</strong></td><td>ITS de <em>S. cerevisiae</em>, linhagem CBS 1171; dele sai o fragmento de consulta.</td></tr><tr><td><strong>AJ229059.1.fasta</strong></td><td><em>S. paradoxus</em>, linhagem CBS 432; segunda comparação.</td></tr></tbody></table>
<h2>2. Prepare o Python</h2><p>Use Python 3.10 ou superior e Biopython 1.86, em um ambiente virtual (isola as dependências do tutorial).</p>
<div class="callout-box callout-example"><div class="callout-title">Linux e macOS</div><pre style="font-weight:500;font-size:.82rem;white-space:pre;line-height:1.55">python3 -m venv .venv
source .venv/bin/activate
python -m pip install biopython==1.86</pre></div>
<div class="callout-box callout-example"><div class="callout-title">Windows · PowerShell</div><pre style="font-weight:500;font-size:.82rem;white-space:pre;line-height:1.55">py -m venv .venv
.venv&#92;Scripts&#92;Activate.ps1
python -m pip install biopython==1.86</pre><p class="mb-0">Se o PowerShell bloquear a ativação, use o Prompt de Comando (cmd) com <code>.venv&#92;Scripts&#92;activate.bat</code>.</p></div>
<h2>3. Crie comparar_its.py: leitura e conferência</h2><p>O código espera um registro por arquivo e aceita apenas A, C, G e T. Se houver ambíguas (como N), ele interrompe para que você confira; em análises reais, a política para ambíguas deve ser definida explicitamente.</p>
<div class="callout-box callout-example"><div class="callout-title">comparar_its.py (parte 1)</div><pre style="font-weight:500;font-size:.82rem;white-space:pre;line-height:1.55">import csv
from Bio import SeqIO
from Bio.Align import PairwiseAligner

# Um registro FASTA em cada arquivo.
arquivos = [&quot;NR_111007.1.fasta&quot;, &quot;AJ229059.1.fasta&quot;]
referencias = []

for nome in arquivos:
    registro = SeqIO.read(nome, &quot;fasta&quot;)
    sequencia = str(registro.seq).upper()

    # Este exercício aceita somente A, C, G e T.
    if not sequencia or set(sequencia) - set(&quot;ACGT&quot;):
        raise ValueError(f&quot;{nome}: sequência vazia ou com bases ambíguas&quot;)

    referencias.append((registro.id, sequencia))
    print(f&quot;{registro.id}: {len(sequencia)} bases&quot;)

# Índices começam em zero: [150:250] seleciona 100 bases.
consulta = referencias[0][1][150:250]
if len(consulta) != 100:
    raise ValueError(&quot;O fragmento didático deve ter 100 bases&quot;)

# Alinhamento local: procura o melhor trecho em comum.
alinhador = PairwiseAligner(mode=&quot;local&quot;)
alinhador.match_score = 2
alinhador.mismatch_score = -3
alinhador.open_gap_score = -5
alinhador.extend_gap_score = -1</pre></div>
<h2>4. Compare e grave uma tabela</h2><p>Acrescente o bloco abaixo ao final do mesmo arquivo. A <strong>cobertura</strong> soma as bases da consulta presentes em blocos alinhados; a <strong>identidade</strong> é a fração de colunas idênticas do alinhamento, com as colunas de lacuna no denominador.</p>
<div class="callout-box callout-example"><div class="callout-title">comparar_its.py (parte 2)</div><pre style="font-weight:500;font-size:.82rem;white-space:pre;line-height:1.55">with open(&quot;comparacao_its.tsv&quot;, &quot;w&quot;, newline=&quot;&quot;, encoding=&quot;utf-8&quot;) as saida:
    tabela = csv.writer(saida, delimiter=&quot;\\t&quot;)
    tabela.writerow([&quot;referencia&quot;, &quot;cobertura_pct&quot;, &quot;identidade_pct&quot;])

    for codigo, sequencia_ref in referencias:
        alinhamentos = alinhador.align(consulta, sequencia_ref)
        try:
            alinhamento = alinhamentos[0]  # melhor pontuação
        except IndexError:
            tabela.writerow([codigo, &quot;0.0&quot;, &quot;NA&quot;])
            continue

        # A consulta é o primeiro argumento do alinhador.
        intervalos = alinhamento.aligned[0]
        bases_alinhadas = sum(int(fim - inicio) for inicio, fim in intervalos)
        cobertura = 100 * bases_alinhadas / len(consulta)

        contagens = alinhamento.counts()
        identidade = 100 * contagens.identities / alinhamento.shape[1]

        tabela.writerow([codigo, f&quot;{cobertura:.1f}&quot;, f&quot;{identidade:.1f}&quot;])

print(&quot;Tabela gravada em comparacao_its.tsv&quot;)</pre></div>
<div class="callout-box callout-note"><div class="callout-title">Orientação da sequência</div><p>Este exercício usa a orientação dos registros baixados. Quando a orientação da amostra é desconhecida, compare também o reverso complementar com <code>str(Seq(sequencia_ref).reverse_complement())</code> (importe <code>Seq</code> de <code>Bio.Seq</code>) e registre a orientação e a pontuação obtidas. Em caso de empate, não escolha uma orientação sem evidências.</p></div>`,
      activity: 'quiz', quizTitle: 'Leia o código', quizDesc: 'Três pontos do script.', hint: '[150:250] seleciona 100 bases (posições 151 a 250); modo local procura o melhor trecho em comum; N interrompe o script.',
      okMsg: 'Correto! Você entende o que cada parte do script faz.', badMsg: 'Revise o recorte [150:250], o alinhamento local e a verificação de bases.',
      quiz: [Q('ls1', '1. O que o recorte [150:250] seleciona?', ['100|100 bases, posições 151 a 250 em contagem iniciada em 1', '250|250 bases a partir do início'], '100'), Q('ls2', '2. Por que usar o modo local aqui?', ['loc|A consulta tem 100 bases e a referência, centenas; busca-se o melhor trecho em comum', 'glob|Para alinhar as sequências inteiras'], 'loc'), Q('ls3', '3. O que acontece se o FASTA tiver a letra N?', ['stop|O programa interrompe para o arquivo ser conferido', 'ign|O N é trocado por A automaticamente'], 'stop')] },
    { id: 'libs-results', moduleIndex: 9, module: M9, icon: '📊', title: 'Executar, interpretar e registrar',
      lead: 'Rodar o script é só o começo: é preciso ler a tabela com cautela, entender os parâmetros, resolver erros comuns e registrar tudo para que outra pessoa repita.',
      body: `<h2>Execute</h2><div class="callout-box callout-example"><pre style="font-weight:500;font-size:.82rem;white-space:pre;line-height:1.55">python comparar_its.py</pre><p class="mb-0">O programa informa o tamanho dos registros e cria <strong>comparacao_its.tsv</strong>, um texto com colunas separadas por tabulação (TSV).</p></div>
<h2>Interprete a tabela</h2><table class="bio-table"><thead><tr><th>Referência</th><th>Cobertura</th><th>Identidade</th></tr></thead><tbody><tr><td><strong>NR_111007.1</strong></td><td>100,0%</td><td>100,0%</td></tr><tr><td><strong>AJ229059.1</strong></td><td>100,0%</td><td>99,0%</td></tr></tbody></table>
<p>São os valores de referência da versão editorial do material (não reexecutados nesta edição). A correspondência de 100% é esperada porque o fragmento veio da própria NR_111007.1. Os 99% mostram que a segunda espécie pode ter um trecho quase igual. Confirme com os arquivos baixados e <strong>não trate a coincidência de um fragmento curto como identificação definitiva</strong>.</p>
<h2>Por que esses parâmetros?</h2><p>Os valores são didáticos, não um padrão universal. O <strong>modo local</strong> procura o melhor trecho em comum; o global tentaria alinhar as sequências inteiras. Com acerto +2 e diferença −3, a pontuação média de uma comparação aleatória, no modelo simplificado de quatro bases igualmente prováveis, é negativa: 0,25 × 2 + 0,75 × (−3) = −1,75. Abrir uma lacuna custa −5 e cada posição adicional, −1: penaliza mais o início da lacuna que sua extensão.</p>
<h2>Se aparecer um erro</h2><table class="bio-table"><thead><tr><th>Erro</th><th>Causa e solução</th></tr></thead><tbody><tr><td><strong>FileNotFoundError</strong></td><td>Arquivo não encontrado: confira a pasta do terminal e se o nome termina em .fasta, sem .txt extra.</td></tr><tr><td><strong>ModuleNotFoundError (Bio)</strong></td><td>O ambiente ativo não tem o Biopython: ative o .venv e confira a instalação.</td></tr><tr><td><strong>IndentationError</strong></td><td>Os espaços do início das linhas mudaram ao copiar: recopie preservando a indentação.</td></tr><tr><td><strong>ValueError (bases ambíguas)</strong></td><td>O arquivo tem letras além de A, C, G e T, como N: confira o registro e decida a política de ambiguidades.</td></tr></tbody></table>
<h2>Mude uma variável e compare</h2><p>Guarde a primeira tabela com outro nome. Troque <code>[150:250]</code> por <code>[250:350]</code>; a revisão do material reporta que a identidade com a segunda referência passa de 99% para 98% (confirme ao executar). Depois altere apenas um parâmetro, como <code>mismatch_score</code>, e observe o efeito. <strong>Mude uma coisa por vez.</strong></p>
<h2>Registre o que você fez</h2><table class="bio-table"><thead><tr><th>Item</th><th>Valor a registrar</th></tr></thead><tbody><tr><td><strong>Registros (com versão)</strong></td><td>NR_111007.1 e AJ229059.1</td></tr><tr><td><strong>Arquivos FASTA</strong></td><td>Nomes exatos e data de download</td></tr><tr><td><strong>Recorte da consulta</strong></td><td>[150:250] (posições 151 a 250)</td></tr><tr><td><strong>Parâmetros</strong></td><td>Modo local; acerto +2; diferença −3; abertura −5; extensão −1</td></tr><tr><td><strong>Ambiente</strong></td><td>Versões do Python e do Biopython; sistema operacional</td></tr><tr><td><strong>Data de acesso</strong></td><td>…</td></tr><tr><td><strong>Resultado</strong></td><td>comparacao_its.tsv e observações sobre cobertura e identidade</td></tr></tbody></table>
<h2>Glossário</h2><table class="bio-table"><thead><tr><th>Termo</th><th>Significado</th></tr></thead><tbody><tr><td><strong>Adaptador</strong></td><td>Trecho técnico da preparação do sequenciamento que pode precisar ser removido.</td></tr><tr><td><strong>Contig</strong></td><td>Trecho contínuo reconstruído em uma montagem.</td></tr><tr><td><strong>BAM</strong></td><td>Formato binário de alinhamentos de leituras a uma referência.</td></tr><tr><td><strong>VCF</strong></td><td>Formato tabular de variantes candidatas em relação a uma referência.</td></tr><tr><td><strong>TSV</strong></td><td>Texto cujas colunas são separadas por tabulações.</td></tr><tr><td><strong>Ambiente virtual (.venv)</strong></td><td>Ambiente isolado de Python para as dependências de um projeto.</td></tr><tr><td><strong>Cobertura</strong></td><td>Fração da consulta que participa do alinhamento.</td></tr><tr><td><strong>Identidade</strong></td><td>Fração de colunas idênticas no alinhamento; confira o denominador usado.</td></tr><tr><td><strong>Alinhamento local / global</strong></td><td>O local procura o melhor trecho em comum; o global alinha as sequências em toda a extensão.</td></tr></tbody></table>
<h2>Para aprofundar</h2><p>Altschul et al. (BLAST, 1990); Bankevich et al. (SPAdes, 2012); Chen et al. (fastp, 2018); Cock et al. (Biopython, 2009); Danecek et al. (SAMtools e BCFtools, 2021); Katoh e Standley (MAFFT, 2013); Li (Minimap2, 2018); Minh et al. (IQ-TREE 2, 2020); Bouckaert et al. (BEAST 2.5, 2019); além da documentação do FastQC, do Biopython, do Galaxy Training Network e do Snakemake.</p>`,
      activity: 'quiz', quizTitle: 'Interprete e registre', quizDesc: 'Conclusão do tutorial.', hint: '100% de identidade era esperado (o fragmento saiu da própria sequência); 99% em espécie próxima não é identificação definitiva; mude uma variável por vez.',
      okMsg: 'Excelente! Você executou, interpretou e documentou a análise com rigor.', badMsg: 'Revise por que 100% era esperado, o limite de um fragmento curto e o registro dos parâmetros.',
      quiz: [Q('lr1', '1. Por que o resultado de 100% para NR_111007.1 era esperado?', ['self|O fragmento foi retirado dessa mesma sequência', 'id|Porque a identificação é definitiva'], 'self'), Q('lr2', '2. Um fragmento de 100 bases com 99% de identidade em outra espécie:', ['near|Mostra que espécies próximas podem ter trechos quase iguais', 'def|Identifica a amostra de forma definitiva'], 'near'), Q('lr3', '3. Ao testar parâmetros, o ideal é:', ['one|Alterar uma coisa por vez para interpretar a diferença', 'all|Alterar vários ao mesmo tempo'], 'one')] }
  );
  MISSIONS.push(
    { title: 'Código ou programa?', brief: 'O laboratório debate se vale usar um programa pronto ou escrever um script. A decisão depende da tarefa e dos dados.', goal: 'Diferenciar ferramenta e biblioteca e escolher Biopython, pandas, pysam ou scikit-bio.', difficulty: 'Recruta', symbol: '📚' },
    { title: 'O script do ITS', brief: 'Dois FASTA, um fragmento de 100 bases e um alinhador local. O script precisa estar correto antes de ser executado.', goal: 'Ler o código, o recorte, o alinhamento local e as verificações de bases.', difficulty: 'Técnico', symbol: '⌨' },
    { title: 'Tabela reprodutível', brief: 'A tabela de cobertura e identidade saiu. Falta interpretá-la com cautela e registrar tudo para que outra pessoa repita o exercício.', goal: 'Interpretar os resultados, resolver erros e documentar versões, parâmetros e arquivos.', difficulty: 'Especialista', symbol: '📊' }
  );
  BADGES.push({ id: 'code-biologist', title: 'Biólogo de Código', desc: 'Conclua todas as 3 missões do Módulo 9.', icon: '🐍', check: s => LESSONS.filter(l => l.moduleIndex === 9).every(l => s.completed.includes(l.id)) });

  /* ========================================================================
     ESTADO DA APLICAÇÃO E PERSISTÊNCIA
     ======================================================================== */
  let state = {
    view: 'trail', // 'trail' | 'study' | 'lab'
    current: 0,
    completed: [],
    readLessons: [],
    xp: 0,
    streak: 0,
    lastDate: '',
    theme: 'light', // 'light' | 'dark'
    unlockedBadges: [],
    stars: {}, drafts: {}, review: {}, reviewSchedule: {}, checks: {}, missionSessions: {}, manualTheme: false
  };

  // Estado volátil da atividade atual
  let activityState = {
    explored: new Set(),
    answers: {},
    matchSelection: null
  };

  function todayStr() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

  function loadState() {
    try {
      const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
      if (Array.isArray(raw.completed)) state.completed = raw.completed;
      if (Array.isArray(raw.readLessons)) state.readLessons = raw.readLessons;
      if (typeof raw.xp === 'number') state.xp = raw.xp;
      if (typeof raw.streak === 'number' && raw.streak >= 0) state.streak = raw.streak;
      if (typeof raw.lastDate === 'string') state.lastDate = raw.lastDate;
      if (raw.theme === 'dark' || raw.theme === 'light') state.theme = raw.theme;
      state.manualTheme = !!raw.manualTheme;
      for (const k of ['drafts','review','reviewSchedule','checks','missionSessions']) if (raw[k] && typeof raw[k] === 'object') state[k] = raw[k];
      if (!raw.masteryV29) {
        state.completed = []; state.stars = {}; state.xp = 0; state.unlockedBadges = []; state.lastDate = ''; state.streak = 0; state.readLessons = []; state.masteryV29 = true;
      } else {
        if (Array.isArray(raw.unlockedBadges)) state.unlockedBadges = raw.unlockedBadges;
        if (raw.stars && typeof raw.stars === 'object') state.stars = raw.stars;
      }
      if (typeof raw.current === 'number' && raw.current >= 0 && raw.current < LESSONS.length) state.current = raw.current;
    } catch (e) {
      // Mantém a sessão funcional mesmo sem armazenamento.
      showToast('Armazenamento indisponível', 'O progresso será mantido apenas nesta sessão.', '⚠️');
      storageWarning = true;
    }
    refreshStreak();
    applyTheme();
  }

  function refreshStreak() {
    if (!state.lastDate) { state.streak = 0; return; }
    const gap = Math.round((new Date(todayStr()+'T00:00:00') - new Date(state.lastDate+'T00:00:00')) / 86400000);
    if (gap > 1) state.streak = 0;
  }
  function recordStudy() {
    const today = todayStr();
    if (state.lastDate !== today) {
      const gap = Math.round((new Date(today+'T00:00:00') - new Date(state.lastDate+'T00:00:00')) / 86400000);
      state.streak = gap === 1 ? state.streak + 1 : 1;
      state.lastDate = today;
    }
    saveState();
    $('#hud-streak').textContent = state.streak;
  }
  let storageWarning = false;
  function saveState() {
    state.masteryV29 = true;
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); }
    catch (e) { if (!storageWarning) { storageWarning = true; showToast('Progresso não persistido', 'O navegador bloqueou o armazenamento. Esta sessão continua, mas os dados podem se perder ao fechar.', '⚠️'); } }
  }

  function applyTheme() {
    const isDark = state.theme === 'dark';
    document.body.classList.toggle('dark-lab', isDark);
    const icon = $('#theme-icon');
    if (icon) icon.textContent = isDark ? '☀️' : '🌙';
  }

  function getCurrentRank() {
    let rank = RANKS[0];
    for (const r of RANKS) {
      if (state.xp >= r.minXp) rank = r;
    }
    return rank;
  }

  function getNextRecommendedIndex() {
    const idx = LESSONS.findIndex(l => !state.completed.includes(l.id));
    return idx === -1 ? 0 : idx;
  }

  /* ========================================================================
     FEEDBACK SONORO SUTIL (WEB AUDIO API — ZERO URL EXTERNA)
     ======================================================================== */
  function playSuccessTone() {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const notes = [523.25, 659.25, 783.99]; // Dó5, Mi5, Sol5
      notes.forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, ctx.currentTime + i * 0.08);
        gain.gain.setValueAtTime(0.001, ctx.currentTime + i * 0.08);
        gain.gain.exponentialRampToValueAtTime(0.08, ctx.currentTime + i * 0.08 + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i * 0.08 + 0.25);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(ctx.currentTime + i * 0.08);
        osc.stop(ctx.currentTime + i * 0.08 + 0.26);
      });
    } catch (e) {}
  }

  function showToast(title, subtitle, icon = '✦') {
    const container = $('#toast-container');
    const el = document.createElement('div');
    el.className = 'pointer-events-auto rounded-2xl border p-3.5 shadow-xl flex items-center gap-3 animate-pop';
    el.style.background = 'var(--bg-surface)';
    el.style.borderColor = 'var(--accent-emerald)';
    el.innerHTML = `
      <div class="w-10 h-10 rounded-xl flex items-center justify-center text-lg shrink-0" style="background: var(--accent-emerald-soft); color: var(--accent-emerald);">${icon}</div>
      <div class="min-w-0">
        <div class="text-xs font-extrabold" style="color: var(--ink-primary);">${title}</div>
        <div class="text-[11px] leading-snug mt-0.5" style="color: var(--ink-secondary);">${subtitle}</div>
      </div>
    `;
    container.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(8px)';
      el.style.transition = 'all 0.25s ease';
      setTimeout(() => el.remove(), 260);
    }, 3600);
  }

  /* ========================================================================
     ATUALIZAÇÃO DO HUD E NAVEGAÇÃO
     ======================================================================== */
  function updateHUD() {
    $('#hud-streak').textContent = state.streak;
    $('#hud-xp').textContent = `${state.xp} XP`;
    $('#nav-lab-count').textContent = `${state.completed.length}/${LESSONS.length}`;
    $('#nav-lab-count-mobile').textContent = `${state.completed.length}/${LESSONS.length}`;
    $('#drawer-progress-text').textContent = `${state.completed.length} de ${LESSONS.length} missões concluídas`;

    const badgeCount = BADGES.filter(b => b.check(state)).length;
    $('#hud-badge-count').textContent = badgeCount;
    $('#hud-badge-total').textContent = BADGES.length;

    $$('.view-tab').forEach(btn => {
      const active = btn.dataset.view === state.view;
      btn.classList.toggle('bg-emerald-100', active);
      btn.classList.toggle('text-teal-950', active);
      btn.classList.toggle('shadow-sm', active);
      btn.classList.toggle('text-emerald-100', !active);
    });

    renderMobileDrawerList();

    const desktopSidebar = $('#desktop-sidebar');
    if (desktopSidebar) desktopSidebar.outerHTML = renderDesktopSidebar();

    const labBadge = $('#lab-progress-badge');
    const labBar = $('#lab-progress-bar');
    if (labBadge || labBar) {
      const pct = Math.round((state.completed.length / LESSONS.length) * 100);
      if (labBadge) labBadge.textContent = `${state.completed.length}/${LESSONS.length} Missões (${pct}%)`;
      if (labBar) labBar.style.width = `${pct}%`;
    }
    const labStatus = $('#lab-status-pill');
    if (labStatus && LESSONS[state.current]) {
      const isDone = state.completed.includes(LESSONS[state.current].id);
      labStatus.textContent = isDone ? '✓ Missão já concluída' : '✦ Até 100 XP disponíveis';
      labStatus.style.color = isDone ? 'var(--accent-emerald)' : 'var(--ink-muted)';
    }
  }

  function renderMobileDrawerList() {
    const container = $('#mobile-sidebar-list');
    if (!container) return;
    let html = '';
    MODULES.forEach(mod => {
      const modLessons = LESSONS.map((l, idx) => ({ ...l, idx })).filter(l => l.moduleIndex === mod.index);
      html += `<div>
        <div class="text-[10px] font-extrabold uppercase tracking-wider px-2 mb-1.5" style="color: var(--ink-muted);">${mod.name}</div>
        <div class="space-y-1">
          ${modLessons.map(l => {
            const isDone = state.completed.includes(l.id);
            const isCurrent = l.idx === state.current && state.view !== 'trail';
            return `
              <button type="button" data-jump-lesson="${l.idx}" class="w-full text-left px-2.5 py-2 rounded-xl text-xs flex items-center gap-2.5 transition"
                style="background: ${isCurrent ? 'var(--accent-emerald-soft)' : 'transparent'}; color: ${isCurrent ? 'var(--accent-emerald)' : 'var(--ink-primary)'}; font-weight: ${isCurrent ? '700' : '500'};">
                <span class="w-6 h-6 rounded-lg flex items-center justify-center text-[10px] font-extrabold shrink-0"
                  style="background: ${isDone ? 'var(--accent-emerald)' : 'var(--bg-surface-alt)'}; color: ${isDone ? '#fff' : 'var(--ink-muted)'};">
                  ${isDone ? '✓' : String(l.idx + 1).padStart(2, '0')}
                </span>
                <span class="truncate">${l.title}</span>
              </button>`;
          }).join('')}
        </div>
      </div>`;
    });
    container.innerHTML = html;
  }

  function switchView(viewName, lessonIndex = null) {
    persistActivity();
    pauseMission();
    hideWikiTooltip(true); closeMod1GlossaryDrawer();

    if (typeof lessonIndex === 'number' && lessonIndex >= 0 && lessonIndex < LESSONS.length) {
      state.current = lessonIndex;
    }
    state.view = viewName;
    activityState = restoreActivity();

    // Ativa automaticamente o modo Dark Lab ao entrar em Laboratório de Missões
    // e volta ao Claro Editorial ao ir para Trilha ou Estudo (respeitando preferência manual depois)
    if (viewName === 'lab' && state.theme !== 'dark' && !state.manualTheme) {
      state.theme = 'dark';
      applyTheme();
    } else if ((viewName === 'trail' || viewName === 'study') && state.theme === 'dark' && !state.manualTheme) {
      state.theme = 'light';
      applyTheme();
    }

    saveState();
    updateHUD();
    renderMain();
    closeMobileDrawer();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  /* ========================================================================
     RENDERIZAÇÃO DA VISÃO 1: TRILHA DE EXPEDIÇÃO (ESTILO DUOLINGO)
     ======================================================================== */
  function renderTrailView() {
    const nextIdx = getNextRecommendedIndex();
    const nextLesson = LESSONS[nextIdx];
    const nextMission = MISSIONS[nextIdx];
    const rank = getCurrentRank();
    const overallPct = Math.round((state.completed.length / LESSONS.length) * 100);
    const rankPct = rank.minXp >= 2500 ? 100 : Math.min(100, Math.round(((state.xp - rank.minXp) / (rank.nextXp - rank.minXp)) * 100));

    // Padrão senoidal horizontal para os nós da trilha (esquerda -> centro -> direita -> centro)
    const offsets = ['translate-x-0', '-translate-x-8 sm:-translate-x-12', '-translate-x-4 sm:-translate-x-6', 'translate-x-6 sm:translate-x-10', 'translate-x-0'];

    let modulesHtml = '';
    MODULES.forEach(mod => {
      const modLessons = LESSONS.map((l, idx) => ({ ...l, idx })).filter(l => l.moduleIndex === mod.index);
      const modDoneCount = modLessons.filter(l => state.completed.includes(l.id)).length;

      modulesHtml += `
        <section class="mb-10">
          <!-- Banner do Módulo (estilo Unidade Duolingo) -->
          <div class="rounded-3xl bg-gradient-to-r ${mod.gradient} p-5 sm:p-6 text-white shadow-lg relative overflow-hidden">
            <div class="absolute -right-6 -bottom-6 text-7xl opacity-15 select-none pointer-events-none">${mod.icon}</div>
            <div class="flex flex-wrap items-center justify-between gap-3 relative z-10">
              <div>
                <div class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/15 text-[11px] font-extrabold uppercase tracking-wider mb-1.5">
                  ${mod.icon} ${mod.shortName} · ${modDoneCount}/${modLessons.length} concluídas
                </div>
                <h2 class="text-xl sm:text-2xl font-extrabold tracking-tight">${mod.name.replace(/^Módulo \d · /, '')}</h2>
                <p class="text-xs sm:text-sm text-white/85 mt-1 max-w-xl">${mod.subtitle}</p>
              </div>
              <button type="button" data-start-lesson="${modLessons[0].idx}" class="px-4 py-2.5 rounded-2xl bg-white/15 hover:bg-white/25 border border-white/25 text-xs font-extrabold backdrop-blur-xs transition shrink-0">
                📖 Abrir guia do módulo
              </button>
            </div>
          </div>

          <!-- Trilha Sinuosa de Nós -->
          <div class="relative py-8 flex flex-col items-center gap-7">
            ${modLessons.map((lesson, i) => {
              const isDone = state.completed.includes(lesson.id);
              const isNext = lesson.idx === nextIdx;
              const offsetClass = offsets[i % offsets.length];
              const mission = MISSIONS[lesson.idx];

              let ringStyle = '';
              let bgStyle = '';
              let textStyle = '';
              if (isDone) {
                bgStyle = 'background: linear-gradient(180deg, #10b981 0%, #059669 100%); box-shadow: 0 6px 0 #047857, 0 12px 24px rgba(16, 185, 129, 0.28);';
                textStyle = 'color: #ffffff;';
              } else if (isNext) {
                bgStyle = 'background: linear-gradient(180deg, #f59e0b 0%, #d97706 100%); box-shadow: 0 6px 0 #b45309, 0 14px 28px rgba(245, 158, 11, 0.35);';
                textStyle = 'color: #ffffff;';
                ringStyle = 'node-pulse text-amber-400';
              } else {
                bgStyle = 'background: var(--bg-surface); border: 2px solid var(--border-strong); box-shadow: 0 5px 0 var(--border-color);';
                textStyle = 'color: var(--ink-primary);';
              }

              return `
                <div class="relative flex flex-col items-center ${offsetClass} group">
                  ${isNext ? `
                    <div class="mb-2 px-3 py-1 rounded-full bg-amber-500 text-white text-[10px] font-extrabold uppercase tracking-wider shadow-md animate-bounce">
                      Próxima Etapa
                    </div>
                  ` : ''}
                  <div class="relative flex items-center gap-4">
                    <button type="button" data-node-select="${lesson.idx}"
                      class="relative w-20 h-20 rounded-full flex flex-col items-center justify-center transition-transform duration-150 hover:scale-105 active:translate-y-1 ${ringStyle}"
                      style="${bgStyle} ${textStyle}"
                      aria-label="Aula ${lesson.idx + 1}: ${lesson.title}">
                      <span class="text-2xl leading-none">${lesson.icon}</span>
                      <span class="text-[10px] font-extrabold mt-1 opacity-90">${String(lesson.idx + 1).padStart(2, '0')}</span>
                      ${isDone ? `<span class="absolute -top-1 -right-1 w-7 h-7 rounded-full bg-amber-400 text-amber-950 border-2 border-white flex items-center justify-center text-xs font-extrabold shadow">★</span>` : ''}
                    </button>

                    <!-- Cartão Lateral do Nó -->
                    <div class="w-56 sm:w-72 rounded-2xl border p-3.5 transition-all group-hover:shadow-md" style="background: var(--bg-surface); border-color: ${isNext ? '#f59e0b' : 'var(--border-color)'};">
                      <div class="flex items-center justify-between gap-2 text-[10px] font-extrabold uppercase tracking-wider" style="color: ${isDone ? 'var(--accent-emerald)' : 'var(--ink-muted)'};">
                        <span>${isDone ? '✓ Concluída' : `Missão · ${mission.difficulty}`}</span>
                        <span>Aula ${lesson.idx + 1}</span>
                      </div>
                      <div class="font-bold text-xs sm:text-sm mt-0.5 line-clamp-2" style="color: var(--ink-primary);">${lesson.title}</div>
                      <div class="flex items-center gap-1.5 mt-2.5">
                        <button type="button" data-start-lesson="${lesson.idx}" class="flex-1 py-1.5 px-2.5 rounded-xl text-[11px] font-bold border transition hover:opacity-85" style="background: var(--bg-surface-alt); border-color: var(--border-color); color: var(--ink-primary);">
                          📖 Estudar
                        </button>
                        <button type="button" data-start-lab="${lesson.idx}" class="flex-1 py-1.5 px-2.5 rounded-xl text-[11px] font-extrabold text-white transition hover:brightness-105" style="background: var(--accent-emerald); color: ${state.theme === 'dark' ? '#04241f' : '#ffffff'};">
                          🔬 Praticar
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        </section>
      `;
    });

    return `
      <div class="max-w-[1280px] mx-auto px-4 sm:px-6 py-7 sm:py-10">
        <!-- Hero de Boas-Vindas + CTA Principal -->
        <div class="rounded-3xl border p-6 sm:p-8 mb-8 grid lg:grid-cols-[1.35fr_1fr] gap-6 items-center" style="background: var(--bg-surface); border-color: var(--border-color); box-shadow: var(--shadow-card);">
          <div>
            <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider mb-3" style="background: var(--accent-emerald-soft); color: var(--accent-emerald);">
              <span>🧬</span> Trilha Interativa de Biologia Molecular
            </div>
            <h1 class="text-2xl sm:text-4xl font-extrabold tracking-tight leading-tight" style="color: var(--ink-primary);">
              Explore a célula, decifre o código genético e domine DNA &amp; RNA.
            </h1>
            <p class="text-sm sm:text-base mt-3 leading-relaxed" style="color: var(--ink-secondary);">
              Avance pelos 9 módulos combinando leitura visual interativa e missões práticas de laboratório com feedback imediato.
            </p>
            <div class="flex flex-wrap items-center gap-3 mt-5">
              <button type="button" data-start-lesson="${nextIdx}" class="btn-tactile btn-primary text-sm">
                <span>📖</span> ${state.completed.length === 0 ? 'Começar Aula 01' : `Continuar: Aula ${String(nextIdx + 1).padStart(2, '0')}`}
              </button>
              <button type="button" data-start-lab="${nextIdx}" class="btn-tactile btn-secondary text-sm">
                <span>🔬</span> Ir direto para Missão ${String(nextIdx + 1).padStart(2, '0')}
              </button>
            </div>
          </div>

          <!-- Cartão de Próxima Missão Recomendada -->
          <div class="rounded-2xl border p-5" style="background: var(--bg-surface-alt); border-color: var(--border-strong);">
            <div class="flex items-center justify-between text-[11px] font-extrabold uppercase tracking-wider" style="color: var(--accent-emerald);">
              <span>🎯 Alvo Atual da Expedição</span>
              <span>Até 100 XP</span>
            </div>
            <div class="text-base font-extrabold mt-1.5" style="color: var(--ink-primary);">
              ${String(nextIdx + 1).padStart(2, '0')}. ${nextLesson.title}
            </div>
            <p class="text-xs mt-1.5 leading-relaxed" style="color: var(--ink-secondary);">
              <strong>Missão:</strong> ${nextMission.title} — ${nextMission.goal}
            </p>
            <div class="mt-4">
              <div class="flex justify-between text-[11px] font-bold mb-1" style="color: var(--ink-muted);">
                <span>Progresso total da expedição</span>
                <span>${state.completed.length}/${LESSONS.length} (${overallPct}%)</span>
              </div>
              <div class="h-2.5 rounded-full overflow-hidden" style="background: var(--bg-subtle);">
                <div class="h-full rounded-full transition-all duration-500" style="width: ${overallPct}%; background: linear-gradient(90deg, #10b981, #34d399);"></div>
              </div>
            </div>
          </div>
        </div>

        <!-- Grid Principal: Trilha à esquerda + Painel Gamificado à direita -->
        <div class="grid lg:grid-cols-[minmax(0,1fr)_340px] gap-8 items-start">
          <div>${modulesHtml}</div>

          <!-- Painel Lateral Gamificado -->
          <aside class="space-y-5 lg:sticky lg:top-24">
            <!-- Card de Patente -->
            <div class="rounded-3xl border p-5" style="background: var(--bg-surface); border-color: var(--border-color); box-shadow: var(--shadow-card);">
              <div class="flex items-center justify-between">
                <span class="text-[11px] font-extrabold uppercase tracking-wider" style="color: var(--ink-muted);">Patente Científica</span>
                <span class="text-xs font-extrabold" style="color: var(--accent-emerald);">${state.xp} XP</span>
              </div>
              <div class="flex items-center gap-3 mt-3">
                <div class="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl shrink-0" style="background: var(--accent-emerald-soft);">
                  ${rank.icon}
                </div>
                <div>
                  <div class="font-extrabold text-base" style="color: var(--ink-primary);">${rank.title}</div>
                  <div class="text-xs" style="color: var(--ink-muted);">${rank.minXp >= 2500 ? 'Patente máxima alcançada!' : `Próximo nível: ${rank.nextXp} XP`}</div>
                </div>
              </div>
              <div class="mt-4">
                <div class="h-2.5 rounded-full overflow-hidden" style="background: var(--bg-subtle);">
                  <div class="h-full rounded-full transition-all duration-500" style="width: ${rankPct}%; background: linear-gradient(90deg, #f59e0b, #fbbf24);"></div>
                </div>
              </div>
            </div>

            <!-- Card de Progresso por Módulo -->
            <div class="rounded-3xl border p-5" style="background: var(--bg-surface); border-color: var(--border-color); box-shadow: var(--shadow-card);">
              <div class="text-[11px] font-extrabold uppercase tracking-wider mb-3.5" style="color: var(--ink-muted);">Progresso por Módulo</div>
              <div class="space-y-3.5">
                ${MODULES.map(mod => {
                  const list = LESSONS.filter(l => l.moduleIndex === mod.index);
                  const done = list.filter(l => state.completed.includes(l.id)).length;
                  const pct = Math.round((done / list.length) * 100);
                  return `
                    <div>
                      <div class="flex justify-between text-xs font-bold mb-1">
                        <span style="color: var(--ink-primary);">${mod.icon} ${mod.shortName}</span>
                        <span style="color: var(--ink-muted);">${done}/${list.length}</span>
                      </div>
                      <div class="h-2 rounded-full overflow-hidden" style="background: var(--bg-subtle);">
                        <div class="h-full rounded-full transition-all duration-500" style="width: ${pct}%; background: ${mod.accentHex};"></div>
                      </div>
                    </div>
                  `;
                }).join('')}
              </div>
            </div>

            <!-- Card de Conquistas / Medalhas -->
            <div class="rounded-3xl border p-5" style="background: var(--bg-surface); border-color: var(--border-color); box-shadow: var(--shadow-card);">
              <div class="flex items-center justify-between mb-3.5">
                <span class="text-[11px] font-extrabold uppercase tracking-wider" style="color: var(--ink-muted);">Medalhas da Expedição</span>
                <button id="btn-sidebar-awards" type="button" class="text-[11px] font-extrabold hover:underline" style="color: var(--accent-emerald);">Ver todas</button>
              </div>
              <div class="space-y-2.5">
                ${BADGES.map(b => {
                  const unlocked = b.check(state);
                  return `
                    <div class="flex items-center gap-3 p-2.5 rounded-2xl border transition" style="background: ${unlocked ? 'var(--accent-emerald-soft)' : 'var(--bg-surface-alt)'}; border-color: ${unlocked ? 'var(--accent-emerald)' : 'var(--border-color)'}; opacity: ${unlocked ? '1' : '0.62'};">
                      <div class="w-9 h-9 rounded-xl flex items-center justify-center text-lg shrink-0" style="background: var(--bg-surface);">${unlocked ? b.icon : '🔒'}</div>
                      <div class="min-w-0">
                        <div class="text-xs font-extrabold truncate" style="color: var(--ink-primary);">${b.title}</div>
                        <div class="text-[11px] truncate" style="color: var(--ink-secondary);">${b.desc}</div>
                      </div>
                    </div>
                  `;
                }).join('')}
              </div>
            </div>
          </aside>
        </div>
      </div>
    `;
  }

  /* ========================================================================
     SIDEBAR DESKTOP PARA ESTUDO & LABORATÓRIO
     ======================================================================== */
  function renderDesktopSidebar() {
    const pct = Math.round((state.completed.length / LESSONS.length) * 100);
    return `
      <aside id="desktop-sidebar" class="hidden lg:block w-72 shrink-0 sticky top-16 h-[calc(100vh-4rem)] overflow-y-auto border-r p-4" style="background: var(--bg-surface); border-color: var(--border-color);">
        <div class="pb-4 mb-4 border-b" style="border-color: var(--border-color);">
          <div class="flex items-center justify-between text-[11px] font-extrabold uppercase tracking-wider" style="color: var(--ink-muted);">
            <span>Progresso Geral</span>
            <span style="color: var(--accent-emerald);">${pct}%</span>
          </div>
          <div class="h-2 rounded-full overflow-hidden mt-2" style="background: var(--bg-subtle);">
            <div class="h-full rounded-full transition-all duration-300" style="width: ${pct}%; background: var(--accent-emerald);"></div>
          </div>
          <div class="text-[11px] font-semibold mt-1.5" style="color: var(--ink-muted);">
            ${state.completed.length} de ${LESSONS.length} missões concluídas
          </div>
        </div>

        <div class="space-y-5">
          ${MODULES.map(mod => {
            const list = LESSONS.map((l, idx) => ({ ...l, idx })).filter(l => l.moduleIndex === mod.index);
            return `
              <div>
                <div class="text-[10px] font-extrabold uppercase tracking-wider px-2 mb-1.5" style="color: var(--ink-muted);">${mod.name}</div>
                <div class="space-y-1">
                  ${list.map(l => {
                    const isDone = state.completed.includes(l.id);
                    const isActive = l.idx === state.current;
                    const label = state.view === 'lab' ? MISSIONS[l.idx].title : l.title;
                    return `
                      <button type="button" data-jump-lesson="${l.idx}"
                        class="w-full text-left px-2.5 py-2 rounded-xl text-xs flex items-start gap-2.5 transition border"
                        style="background: ${isActive ? 'var(--accent-emerald-soft)' : 'transparent'}; border-color: ${isActive ? 'var(--accent-emerald)' : 'transparent'}; color: ${isActive ? 'var(--accent-emerald)' : 'var(--ink-secondary)'}; font-weight: ${isActive ? '700' : '500'};">
                        <span class="w-5 h-5 rounded-md flex items-center justify-center text-[10px] font-extrabold shrink-0 mt-0.5"
                          style="background: ${isDone ? 'var(--accent-emerald)' : 'var(--bg-surface-alt)'}; color: ${isDone ? (state.theme === 'dark' ? '#04241f' : '#ffffff') : 'var(--ink-muted)'};">
                          ${isDone ? '✓' : String(l.idx + 1).padStart(2, '0')}
                        </span>
                        <span class="leading-snug">${label}</span>
                      </button>
                    `;
                  }).join('')}
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </aside>
    `;
  }

  /* ========================================================================
     GLOSSÁRIO LATERAL OPCIONAL & TOOLTIPS CONTEXTUAIS (EXCLUSIVO MÓDULO 1)
     ======================================================================== */
  const PREREQ_GLOSSARY = {
    'mol-intro': [
      { id: 'molbio', term: 'Biologia Molecular', aliases: ['Biologia Molecular'], cat: 'Área de estudo', def: 'Área que investiga como moléculas armazenam, interpretam e usam a informação genética para controlar os processos da vida.' },
      { id: 'geninfo', term: 'Informação genética', aliases: ['informação genética'], cat: 'Conceito-base', def: 'Instruções registradas na sequência de nucleotídeos do material genético.' },
      { id: 'dna', term: 'DNA', aliases: ['DNA'], seen: 'Módulo 1', cat: 'Material Genético', def: 'Molécula que guarda a informação hereditária; nas células eucariontes fica principalmente no núcleo.' },
      { id: 'nuc', term: 'Nucleotídeos', aliases: ['nucleotídeos', 'nucleotídeo'], cat: 'Unidade do DNA', def: 'Unidades encadeadas que formam DNA e RNA; a ordem delas é o código da informação (detalhado no Módulo 3).' },
      { id: 'bioinfo', term: 'Bioinformática', aliases: ['Bioinformática'], cat: 'Computação', def: 'Uso de computação e estatística para armazenar, comparar e interpretar dados biológicos, como sequências de DNA.' }
    ],
    'gene-genome': [
      { id: 'gene', term: 'Gene', aliases: ['gene', 'genes'], cat: 'Unidade de informação', def: 'Trecho do DNA que origina um RNA funcional ou um mRNA usado para produzir proteína.' },
      { id: 'genome', term: 'Genoma', aliases: ['genoma'], cat: 'Conjunto total', def: 'Todo o material genético de um organismo: genes e também regiões que não codificam proteínas.' },
      { id: 'chromosomes', term: 'Cromossomos', aliases: ['cromossomos', 'cromossomo'], seen: 'Módulo 1', cat: 'Organização do DNA', def: 'DNA enrolado e compactado com proteínas para caber no núcleo.' },
      { id: 'mrna', term: 'RNA mensageiro (mRNA)', aliases: ['mRNA', 'RNA mensageiro'], seen: 'Módulo 1', cat: 'Ácidos Nucleicos', def: 'RNA que leva a mensagem de um gene do núcleo até os ribossomos.' }
    ],
    'dna-regions': [
      { id: 'coding', term: 'DNA codificante', aliases: ['DNA codificante', 'regiões codificantes', 'codificante'], cat: 'Função do DNA', def: 'Regiões que originam RNAs ou proteínas.' },
      { id: 'noncoding', term: 'DNA não codificante', aliases: ['DNA não codificante', 'regiões não codificantes', 'não codificante', 'não codificam proteínas'], cat: 'Função do DNA', def: 'Regiões que não codificam proteínas, mas podem regular genes, organizar cromossomos e ter outras funções.' },
      { id: 'regulation', term: 'Regulação gênica', aliases: ['regulação da atividade gênica', 'regulação gênica', 'regulação'], cat: 'Controle', def: 'Conjunto de mecanismos que define quando, onde e quanto um gene é usado.' },
      { id: 'chromosomes', term: 'Cromossomos', aliases: ['cromossomos', 'cromossômica'], seen: 'Módulo 1', cat: 'Organização do DNA', def: 'DNA enrolado e compactado com proteínas para caber no núcleo.' }
    ],
    'gene-expression': [
      { id: 'expression', term: 'Expressão gênica', aliases: ['expressão gênica', 'expressar um gene'], cat: 'Uso da informação', def: 'Processo em que a informação de um gene é usada para produzir um RNA ou uma proteína.' },
      { id: 'funcrna', term: 'RNA funcional', aliases: ['RNA funcional', 'RNAs funcionais'], cat: 'Produto gênico', def: 'RNA que exerce função própria na célula, sem ser traduzido em proteína.' },
      { id: 'mrna', term: 'RNA mensageiro (mRNA)', aliases: ['mRNA', 'RNA mensageiro'], seen: 'Módulo 1', cat: 'Ácidos Nucleicos', def: 'RNA que leva a mensagem de um gene até os ribossomos.' },
      { id: 'ribosomes', term: 'Ribossomos', aliases: ['ribossomos', 'ribossomo'], seen: 'Módulo 1', cat: 'Síntese Proteica', def: 'Complexos que leem o mRNA e unem aminoácidos para formar proteínas.' }
    ],
    'cell-intro': [
      { id: 'dna', term: 'DNA (Ácido Desoxirribonucleico)', aliases: ['DNA'], cat: 'Material Genético', def: 'Molécula que armazena as instruções hereditárias da célula. Sua estrutura química será detalhada no Módulo 3, mas aqui basta saber que ela guarda a informação genética no núcleo.' },
      { id: 'eukaryote', term: 'Célula eucarionte', aliases: ['células eucariontes', 'célula eucarionte', 'eucariontes'], cat: 'Tipo Celular', def: 'Célula que possui núcleo delimitado por envoltório nuclear e compartimentos internos (organelas) separados por membranas.' },
      { id: 'organelles', term: 'Organelas celulares', aliases: ['organelas', 'organela'], cat: 'Organização Interna', def: 'Estruturas internas especializadas que dividem o trabalho da célula eucarionte, como produzir energia ou processar substâncias.' },
      { id: 'compartments', term: 'Compartimentos celulares', aliases: ['compartimentos', 'compartimento'], cat: 'Organização Interna', def: 'Regiões internas delimitadas por membranas que permitem separar reações químicas e concentrar moléculas específicas.' },
      { id: 'membrane', term: 'Membrana plasmática', aliases: ['membrana plasmática'], cat: 'Limite Celular', def: 'Barreira seletiva que envolve toda a célula, separando o meio intracelular do extracelular e controlando trocas de substâncias.' },
      { id: 'cytoplasm', term: 'Citoplasma e citosol', aliases: ['citoplasma', 'citosol'], cat: 'Região Interna', def: 'O citoplasma é todo o espaço entre a membrana plasmática e o núcleo; o citosol é a sua porção fluida aquosa.' },
      { id: 'cytoskeleton', term: 'Citoesqueleto', aliases: ['citoesqueleto'], cat: 'Sustentação', def: 'Rede interna de filamentos proteicos que dá forma à célula, organiza organelas e auxilia no transporte de materiais.' },
      { id: 'ribosomes', term: 'Ribossomos', aliases: ['ribossomos', 'ribossomo'], cat: 'Síntese Proteica', def: 'Estruturas moleculares que atuam na produção de proteínas a partir das instruções transportadas pelo RNA.' }
    ],
    'cell-regions': [
      { id: 'ions', term: 'Íons (Na⁺, K⁺, Ca²⁺, Cl⁻)', aliases: ['íons', 'íon'], cat: 'Química Celular', def: 'Átomos ou moléculas com carga elétrica dissolvidos nos fluidos celulares. A membrana controla sua passagem para manter o equilíbrio elétrico e osmótico da célula.' },
      { id: 'glycolysis', term: 'Glicólise', aliases: ['glicólise'], cat: 'Via Metabólica', def: 'Sequência inicial de reações que quebra a glicose no citosol para gerar energia (ATP) sem precisar de oxigênio.' },
      { id: 'metabolic-ways', term: 'Vias metabólicas', aliases: ['vias metabólicas', 'via metabólica'], cat: 'Bioquímica Básica', def: 'Cadeias organizadas de reações químicas em que o produto de uma reação serve de ponto de partida para a reação seguinte.' },
      { id: 'cytosol', term: 'Citosol', aliases: ['citosol'], cat: 'Fluido Celular', def: 'Porção líquida do citoplasma, rica em água, íons e enzimas dissolvidas — não é uma organela independente.' },
      { id: 'cytoplasm', term: 'Citoplasma', aliases: ['citoplasma'], cat: 'Região Celular', def: 'Conjunto do conteúdo celular situado fora do núcleo e dentro da membrana plasmática (inclui citosol, organelas e citoesqueleto).' },
      { id: 'cytoskeleton', term: 'Citoesqueleto', aliases: ['citoesqueleto', 'estruturas proteicas'], cat: 'Rede Estrutural', def: 'Conjunto de filamentos e túbulos de proteínas que sustenta a arquitetura celular e participa da divisão e do transporte interno.' }
    ],
    'cell-nucleus': [
      { id: 'chromosomes', term: 'Cromossomos', aliases: ['cromossomos', 'cromossomo'], cat: 'Organização do DNA', def: 'Estruturas formadas por longas moléculas de DNA enroladas e compactadas junto a proteínas para caberem de forma organizada dentro do núcleo.' },
      { id: 'nuclear-env', term: 'Envoltório nuclear e poros', aliases: ['envoltório nuclear', 'poros nucleares'], cat: 'Fronteira Nuclear', def: 'Dupla membrana que delimita o núcleo, perfurada por complexos de poros nucleares que selecionam o que entra e sai do núcleo.' },
      { id: 'genes', term: 'Genes', aliases: ['genes nucleares', 'genes', 'gene'], cat: 'Informação Genética', def: 'Trechos específicos do DNA que contêm instruções para produzir um RNA funcional ou uma proteína (serão explorados em detalhes no Módulo 2).' },
      { id: 'mrna', term: 'RNA mensageiro (mRNA)', aliases: ['RNA mensageiro (mRNA)', 'RNA mensageiro', 'mRNA'], cat: 'Ácidos Nucleicos', def: 'Molécula produzida a partir de um gene no núcleo que atravessa os poros nucleares levando a mensagem genética até os ribossomos.' },
      { id: 'ribosomes', term: 'Ribossomos', aliases: ['ribossomos', 'ribossomo'], cat: 'Síntese Proteica', def: 'Complexos moleculares presentes no citoplasma que leem a mensagem do mRNA e unem aminoácidos para formar proteínas.' }
    ],
    'cell-organelles': [
      { id: 'atp', term: 'ATP (Adenosina Trifosfato)', aliases: ['ATP'], cat: 'Bioenergética', def: 'Principal molécula transportadora de energia química imediata da célula. Funciona como uma "moeda energética" gasta nas atividades celulares.' },
      { id: 'resp', term: 'Respiração celular', aliases: ['respiração celular'], cat: 'Metabolismo Energético', def: 'Conjunto de reações metabólicas que extrai energia de nutrientes (como glicose) para produzir ATP, com etapas centrais nas mitocôndrias.' },
      { id: 'rer', term: 'Retículo endoplasmático rugoso (RER)', aliases: ['retículo endoplasmático rugoso (RER)', 'retículo endoplasmático rugoso', 'RER'], cat: 'Síntese Proteica', def: 'Rede de membranas com ribossomos aderidos à superfície, especializada na síntese de proteínas destinadas à secreção ou às membranas.' },
      { id: 'rel', term: 'Retículo endoplasmático liso (REL)', aliases: ['retículo endoplasmático liso (REL)', 'retículo endoplasmático liso', 'REL'], cat: 'Síntese Lipídica', def: 'Região do retículo endoplasmático sem ribossomos aderidos, voltada à produção de lipídios e desintoxicação celular.' },
      { id: 'lipids', term: 'Lipídios', aliases: ['lipídios', 'lipídio'], cat: 'Biomoléculas', def: 'Moléculas orgânicas pouco solúveis em água — como fosfolipídios de membrana e esteroides — sintetizadas principalmente no REL.' },
      { id: 'golgi', term: 'Complexo de Golgi', aliases: ['complexo de Golgi', 'Golgi'], cat: 'Endereçamento', def: 'Pilha de bolsas membranosas que modifica, empacota e direciona proteínas e lipídios recebidos do retículo endoplasmático.' },
      { id: 'endomembrane', term: 'Secreção e sistema de endomembranas', aliases: ['sistema de endomembranas', 'secreção'], cat: 'Tráfego Celular', def: 'Conjunto integrado de membranas internas (retículo endoplasmático, Golgi e vesículas) que transporta e exporta moléculas.' }
    ],
    'cell-review': [
      { id: 'compartment', term: 'Compartimentalização', aliases: ['compartimentos', 'compartimentalização'], cat: 'Princípio Estrutural', def: 'Divisão do interior da célula eucarionte em ambientes delimitados por membranas, permitindo que reações distintas ocorram simultaneamente.' },
      { id: 'selective', term: 'Trocas seletivas', aliases: ['trocas seletivas', 'permeabilidade seletiva'], cat: 'Transporte de Membrana', def: 'Capacidade da membrana plasmática de selecionar quais substâncias atravessam para dentro ou para fora da célula.' },
      { id: 'cytosol-rev', term: 'Citosol vs. Citoplasma', aliases: ['citosol', 'citoplasma'], cat: 'Revisão Conceitual', def: 'Citoplasma é toda a região fora do núcleo; citosol é especificamente a sua fração fluida.' }
    ]
  };

  let wikiSeen = new Set();
  const V29_TERMS = {"nucleotide": ["Nucleotídeo|Unidade de DNA ou RNA composta por açúcar, fosfato e base nitrogenada.", "Pentose|Açúcar de cinco carbonos.", "Grupo fosfato|Parte do esqueleto açúcar-fosfato."], "dna-structure": ["Reverso complementar|Complemento escrito na orientação oposta, normalmente 5′ para 3′.", "Replicação|Cópia do DNA utilizando as fitas anteriores como molde.", "Antiparalelas|Fitas orientadas em sentidos opostos."], "rna-structure": ["mRNA|RNA mensageiro que carrega informação para tradução.", "tRNA|RNA que transporta aminoácidos.", "rRNA|RNA que integra os ribossomos."], "dna-rna-compare": ["Substituição|Troca de uma base por outra.", "Deleção|Remoção de uma ou mais bases.", "Inserção|Acréscimo de bases."], "seq-formats": ["FASTQ|Formato de sequência com qualidade por base.", "FASTA|Formato de identificador e sequência sem qualidade por base.", "Adaptadores|Trechos técnicos adicionados durante o preparo."], "seq-assembly": ["Contig|Segmento contínuo reconstruído a partir de leituras.", "Consenso|Sequência representativa das bases sustentadas pelas leituras.", "Mapeamento|Alinhamento de leituras a uma referência."], "seq-compare": ["Cobertura|Fração da consulta incluída no alinhamento, neste contexto.", "Identidade|Fração de colunas idênticas no alinhamento.", "Variante|Diferença em relação à referência."], "yeast-its": ["ITS|Região espaçadora usada como marcador em fungos.", "Marcador|Região selecionada para diferenciar organismos."], "yeast-blast": ["Cobertura|Fração da consulta que participa do alinhamento.", "Identidade|Proporção de colunas idênticas.", "valor E|Número esperado de correspondências semelhantes ao acaso."], "yeast-conclusion": ["MALDI-TOF|Técnica de espectrometria de massas para comparar perfis de proteínas.", "D1/D2|Região do RNA ribossômico usada como marcador complementar."], "zika-curation": ["Curadoria|Conferência e organização dos dados.", "Metadados|Informações sobre a origem e contexto da amostra.", "Mutação|Alteração na sequência genética."], "zika-tree": ["Relógio molecular|Modelo que relaciona diferenças genéticas e tempo.", "Árvore filogenética|Hipótese de relações evolutivas.", "Ancestral comum|Linhagem ancestral compartilhada por descendentes."], "zika-2016": ["Intervalo|Faixa de valores que expressa incerteza.", "Metadados|Dados de contexto como local e data de coleta."], "data-search": ["RefSeq|Coleção de sequências de referência do NCBI.", "FASTA|Identificador e sequência.", "FASTQ|Sequência e qualidade por base."], "data-gene-protein": ["GFF3|Formato de anotação de elementos e coordenadas genômicas.", "PDB|Banco de estruturas macromoleculares.", "Montagem|Sequência de referência reconstruída."], "data-zika-reads": ["SRA|Arquivo de dados de sequenciamento.", "FASTQ|Formato de leituras e qualidade.", "Versão|Identifica a revisão específica de um registro."], "data-exercise": ["BioSample|Registro da amostra biológica.", "BioProject|Registro do projeto de pesquisa.", "GFF3|Arquivo de anotação de coordenadas."], "tools-map": ["Phred|Escala logarítmica de qualidade por base.", "BLASTn|Busca de semelhanças entre sequências de nucleotídeos.", "FastQC|Ferramenta de avaliação da qualidade das leituras."], "tools-reads": ["BAM|Formato binário de alinhamentos a uma referência.", "VCF|Formato de variantes candidatas.", "fastp|Ferramenta de filtragem e preparo de leituras."], "tools-compare": ["MAFFT|Ferramenta de alinhamento múltiplo.", "BEAST|Ferramenta de inferência evolutiva e temporal.", "BLASTp|Busca de semelhanças entre proteínas."], "libs-intro": ["Biblioteca|Código reutilizável chamado dentro de outro programa.", "pandas|Biblioteca de análise de tabelas.", "pysam|Biblioteca para trabalhar com alinhamentos e variantes."], "libs-script": ["PairwiseAligner|Alinhador de pares de sequências do Biopython.", "SeqIO|Módulo de leitura e escrita de sequências.", "Alinhamento local|Procura o trecho mais semelhante entre duas sequências."], "libs-results": ["TSV|Texto com colunas separadas por tabulação.", "Identidade|Proporção de colunas idênticas do alinhamento.", "Reprodutibilidade|Possibilidade de repetir uma análise com dados e parâmetros documentados."]};
  for (const [id, terms] of Object.entries(V29_TERMS)) {
    const list = PREREQ_GLOSSARY[id] || (PREREQ_GLOSSARY[id] = []);
    terms.forEach((v,i)=>{const [term,def]=v.split('|'); if (!list.some(t=>t.term.toLowerCase()===term.toLowerCase())) list.push({id:`v29-${i}`,term,def,cat:'Conceito',aliases:[term]});});
  }
  const hasGloss = l => !!PREREQ_GLOSSARY[l.id]?.length;

  const M2_FIGS = {
    'mol-intro': { t: 'Zoom: do organismo à sequência', h: 'Clique em cada nível para entrar na escala da informação genética.', mode: 'levels',
      items: [['🧍', 'Organismo', 'Formado por trilhões de células. A maioria das células nucleadas compartilha o mesmo genoma, com algumas exceções.'], ['🧫', 'Célula', 'Usa essas instruções para funcionar; nas eucariontes, o DNA fica quase todo no núcleo.'], ['⚪', 'Núcleo', 'Abriga o DNA organizado em cromossomos.'], ['🧶', 'Cromossomo', 'DNA enrolado e compactado com proteínas para caber no núcleo.'], ['🧬', 'DNA', 'Molécula longa formada por nucleotídeos encadeados.'], ['🔠', 'Sequência', 'A ordem dos nucleotídeos (A, T, C, G) é a informação genética que a Biologia Molecular e a Bioinformática analisam.']] },
    'gene-genome': { t: 'Percorra o genoma', h: 'Cada bloco é um trecho do material genético. Clique para descobrir o que ele é.', mode: 'strip',
      types: { g: ['Gene', '#10b981', 'Unidade de informação que origina um RNA funcional ou um mRNA usado para produzir proteína.'], n: ['Região fora de genes', '#94a3b8', 'Também faz parte do genoma: pode regular genes, organizar cromossomos ou ter outras funções.'] },
      segs: 'nggnngngggnng', all: 'O genoma é a faixa inteira: os genes mais as regiões fora de genes.' },
    'dna-regions': { t: 'Mapa das regiões do DNA', h: 'Use os filtros ou clique nos blocos para ver a função de cada região.', mode: 'strip', filters: true,
      types: { c: ['Codificante', '#10b981', 'Região de DNA que codifica a sequência de uma proteína.'], r: ['Reguladora', '#f59e0b', 'Controla quando, onde e quanto um gene é usado.'], s: ['Estrutural', '#6366f1', 'Ajuda a organizar e proteger os cromossomos.'], o: ['Outras funções', '#94a3b8', 'Região não codificante com funções variadas, muitas ainda em estudo.'] },
      segs: 'rcrcosrcosrcrs' },
    'gene-expression': { t: 'Mesmo DNA, genes diferentes', h: 'Escolha um tipo de célula e veja quais genes estão ativos nela.', mode: 'cells',
      genes: ['Insulina', 'Hemoglobina', 'Proteína sináptica', 'Enzima digestiva', 'RNA ribossomal'],
      cells: [['Célula beta do pâncreas', [1, 0, 0, 0, 1], 'Ativa o gene da insulina. Enzimas digestivas são produzidas principalmente por células acinares do pâncreas.'], ['Célula acinar do pâncreas', [0, 0, 0, 1, 1], 'Ativa genes de enzimas digestivas. Os padrões de expressão variam conforme o tipo celular.'], ['Neurônio', [0, 0, 1, 0, 1], 'Ativa genes ligados à comunicação nervosa. O DNA é o mesmo; o conjunto de genes ativos é outro.'], ['Precursor de glóbulo vermelho', [0, 1, 0, 0, 1], 'Ativa o gene da hemoglobina, proteína que transporta oxigênio.']] }
  };

  function mod2Figure(lesson) {
    const f = M2_FIGS[lesson.id];
    if (!f || state.view !== 'study') return '';
    let inner = '';
    if (f.mode === 'levels') {
      inner = `<div class="m2f-levels">${f.items.map((it, i) => `<button type="button" class="m2f-lv" data-m2f="lv" data-i="${i}" style="width:${100 - i * 10}%"><span>${it[0]}</span> ${it[1]}</button>`).join('')}</div>`;
    } else if (f.mode === 'strip') {
      inner = `${f.filters ? `<div class="m2f-chips">${Object.entries(f.types).map(([k, v]) => `<button type="button" class="m2f-chip" data-m2f="flt" data-k="${k}">${v[0]}</button>`).join('')}</div>` : ''}
        <div class="m2f-strip">${[...f.segs].map((k, i) => `<button type="button" class="m2f-seg" data-m2f="seg" data-k="${k}" style="background:${f.types[k][1]}" aria-label="Bloco ${i + 1}"></button>`).join('')}</div>
        ${f.all ? `<button type="button" class="m2f-chip" data-m2f="all">Ver o genoma inteiro</button>` : ''}`;
    } else {
      inner = `<div class="m2f-chips">${f.cells.map((c, i) => `<button type="button" class="m2f-chip" data-m2f="cell" data-i="${i}">${c[0]}</button>`).join('')}</div>
        <div class="m2f-genes">${f.genes.map(g => `<span class="m2f-gene">${g}</span>`).join('')}</div>`;
    }
    return `<section data-m2fig="${lesson.id}" class="m2f"><div class="m2f-title">✦ Figura interativa · ${f.t}</div><p class="m2f-h">${f.h}</p>${inner}<div data-m2-panel class="m2f-panel">Clique em um item para explorar.</div></section>`;
  }

  document.addEventListener('click', e => {
    const b = e.target.closest('[data-m2f]');
    const root = b && b.closest('[data-m2fig]');
    if (!root) return;
    const f = M2_FIGS[root.dataset.m2fig];
    const p = root.querySelector('[data-m2-panel]');
    const t = b.dataset.m2f;
    const segs = [...root.querySelectorAll('.m2f-seg')];
    const on = (sel, el) => { root.querySelectorAll(sel).forEach(x => x.classList.remove('m2f-on')); if (el) el.classList.add('m2f-on'); };
    if (t === 'lv') { on('.m2f-lv', b); const it = f.items[+b.dataset.i]; p.innerHTML = `<strong>${it[1]}</strong> — ${it[2]}`; }
    else if (t === 'seg') { on('.m2f-seg', b); on('.m2f-chip', null); segs.forEach(x => x.style.opacity = ''); const ty = f.types[b.dataset.k]; p.innerHTML = `<strong>${ty[0]}</strong> — ${ty[2]}`; }
    else if (t === 'flt') { on('.m2f-chip', b); on('.m2f-seg', null); segs.forEach(x => x.style.opacity = x.dataset.k === b.dataset.k ? '1' : '0.22'); const ty = f.types[b.dataset.k]; p.innerHTML = `<strong>${ty[0]}</strong> — ${ty[2]}`; }
    else if (t === 'all') { on('.m2f-chip', b); on('.m2f-seg', null); segs.forEach(x => x.style.opacity = ''); p.innerHTML = `<strong>Genoma</strong> — ${f.all}`; }
    else if (t === 'cell') { on('.m2f-chip', b); const c = f.cells[+b.dataset.i]; root.querySelectorAll('.m2f-gene').forEach((x, i) => x.classList.toggle('m2f-gene-on', !!c[1][i])); p.innerHTML = `<strong>${c[0]}</strong> — ${c[2]}`; }
  });

  let mod1GlossaryOpen = false; // Opcional e recolhido por padrão para leitura limpa

  function escapeRegex(str) {
    return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  // Injeta spans .wiki-term apenas em nós de texto seguros do Módulo 1 (nunca em SVG, diagramas ou títulos)
  function annotateModule1WikiTerms(lesson, htmlString) {
    if (!hasGloss(lesson) || state.view !== 'study') return htmlString;
    const entries = PREREQ_GLOSSARY[lesson.id];
    if (!entries || !entries.length) return htmlString;

    const aliasMap = new Map();
    const allAliases = [];
    entries.forEach(entry => {
      (entry.aliases || [entry.term]).forEach(al => {
        const lower = al.toLowerCase();
        if (!aliasMap.has(lower)) {
          aliasMap.set(lower, entry);
          allAliases.push(al);
        }
      });
    });

    allAliases.sort((a, b) => b.length - a.length);
    const regex = new RegExp(`(?<![\\p{L}\\p{N}_])(${allAliases.map(escapeRegex).join('|')})(?![\\p{L}\\p{N}_])`, 'giu');

    const tpl = document.createElement('template');
    tpl.innerHTML = htmlString;

    const walker = document.createTreeWalker(tpl.content, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        if (!node.nodeValue || !node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
        const parent = node.parentElement;
        if (!parent) return NodeFilter.FILTER_REJECT;
        if (parent.closest('svg, .figure-card, h1, h2, h3, button, script, style, pre, code, .wiki-term')) {
          return NodeFilter.FILTER_REJECT;
        }
        return NodeFilter.FILTER_ACCEPT;
      }
    });

    const textNodes = [];
    let current;
    while ((current = walker.nextNode())) textNodes.push(current);

    textNodes.forEach(node => {
      const text = node.nodeValue;
      regex.lastIndex = 0;
      if (!regex.test(text)) return;
      regex.lastIndex = 0;

      const frag = document.createDocumentFragment();
      let lastIdx = 0;
      let match;
      while ((match = regex.exec(text)) !== null) {
        if (match.index > lastIdx) {
          frag.appendChild(document.createTextNode(text.slice(lastIdx, match.index)));
        }
        const matchedText = match[0];
        const entry = aliasMap.get(matchedText.toLowerCase());
        if (entry && !wikiSeen.has(entry.id)) {
          wikiSeen.add(entry.id);
          const span = document.createElement('span');
          span.className = 'wiki-term';
          span.tabIndex = 0;
          span.setAttribute('role', 'button');
          span.setAttribute('aria-label', `Ver significado de ${entry.term}`);
          span.dataset.wikiLesson = lesson.id;
          span.dataset.wikiId = entry.id;
          span.textContent = matchedText;
          frag.appendChild(span);
        } else {
          frag.appendChild(document.createTextNode(matchedText));
        }
        lastIdx = match.index + matchedText.length;
      }
      if (lastIdx < text.length) {
        frag.appendChild(document.createTextNode(text.slice(lastIdx)));
      }
      node.parentNode.replaceChild(frag, node);
    });

    return tpl.innerHTML;
  }

  // Renderiza o Glossário Lateral Opcional no Desktop (exclusivo Módulo 1)
  function renderMod1LateralGlossary(lesson) {
    if (!hasGloss(lesson) || state.view !== 'study') return '';
    const items = PREREQ_GLOSSARY[lesson.id] || [];
    if (!items.length) return '';

    if (!mod1GlossaryOpen) {
      return `
        <aside id="mod1-glossary-aside" class="hidden xl:flex flex-col items-end shrink-0 sticky top-20 self-start pr-4 pt-6 z-20">
          <button type="button" id="btn-toggle-mod1-glossary"
            class="flex items-center gap-2.5 px-3.5 py-2.5 rounded-2xl border text-left transition hover:border-emerald-500 shadow-sm"
            style="background: var(--bg-surface); border-color: var(--border-strong); color: var(--ink-primary);"
            title="Abrir glossário lateral opcional desta aula">
            <span class="w-7 h-7 rounded-xl flex items-center justify-center text-sm shrink-0" style="background: var(--accent-emerald-soft); color: var(--accent-emerald);">📘</span>
            <div>
              <div class="text-[11px] font-extrabold leading-tight">Glossário da Aula</div>
              <div class="text-[10px] font-semibold" style="color: var(--ink-muted);">${items.length} termos · Opcional</div>
            </div>
          </button>
        </aside>
      `;
    }

    return `
      <aside id="mod1-glossary-aside" aria-label="Glossário lateral da aula"
        class="hidden xl:flex flex-col w-80 shrink-0 sticky top-16 h-[calc(100vh-4rem)] border-l overflow-hidden animate-pop"
        style="background: var(--bg-surface); border-color: var(--border-color);">
        <div class="p-4 border-b flex items-center justify-between gap-2" style="background: var(--bg-surface-alt); border-color: var(--border-color);">
          <div>
            <div class="text-[11px] font-extrabold uppercase tracking-wider" style="color: var(--accent-emerald);">📘 Glossário Lateral (Opcional)</div>
            <div class="text-[11px] font-medium" style="color: var(--ink-muted);">Consulta rápida sem sair do ponto de leitura</div>
          </div>
          <button type="button" id="btn-toggle-mod1-glossary" title="Recolher glossário lateral"
            class="px-2.5 py-1 rounded-lg text-xs font-bold border hover:opacity-80"
            style="background: var(--bg-surface); border-color: var(--border-color); color: var(--ink-secondary);">
            Ocultar ✕
          </button>
        </div>
        <div class="flex-1 overflow-y-auto p-3.5 space-y-2.5">
          ${items.map(it => `
            <div data-glossary-card="${it.id}" class="rounded-xl border p-3 transition" style="background: var(--bg-surface-alt); border-color: var(--border-color);">
              <div class="flex items-start justify-between gap-2 mb-1">
                <span class="text-xs font-extrabold leading-snug" style="color: var(--ink-primary);">${it.term}</span>
                <span class="text-[10px] font-bold px-2 py-0.5 rounded-full shrink-0" style="background: var(--accent-emerald-soft); color: var(--accent-emerald);">${it.cat}</span>
              </div>
              <p class="text-[11.5px] leading-relaxed" style="color: var(--ink-secondary);">${it.def}</p>
            </div>
          `).join('')}
        </div>
      </aside>
    `;
  }

  /* ========================================================================
     RELACIONAR COLUNAS POR CLIQUE (SEM COMBOBOX) + LINHAS CONECTORAS SVG
     ======================================================================== */
  const MATCH_COLORS = ['#10b981', '#3b82f6', '#8b5cf6', '#f59e0b', '#ec4899'];

  function syncMatchBoard(boardEl) {
    if (!boardEl) return;
    const prefix = boardEl.dataset.matchBoard;
    const total = Number(boardEl.dataset.matchTotal || 5);
    const sel = activityState.matchSelection;

    // Descobre quais itens estão pareados
    const leftButtons = [...boardEl.querySelectorAll('[data-match-side="left"]')];
    const rightButtons = [...boardEl.querySelectorAll('[data-match-side="right"]')];

    const rightToLeft = {};
    let pairedCount = 0;

    leftButtons.forEach((btn, idx) => {
      const key = btn.dataset.matchId;
      const fullKey = `${prefix}_${key}`;
      const pairedCode = activityState.answers[fullKey] || '';
      const color = MATCH_COLORS[idx % MATCH_COLORS.length];

      const isSelected = sel && sel.prefix === prefix && sel.side === 'left' && sel.id === key;
      btn.classList.toggle('is-selected', Boolean(isSelected));
      btn.classList.toggle('is-paired', Boolean(pairedCode) && !isSelected);
      if (pairedCode) {
        btn.style.setProperty('--pair-color', color);
        rightToLeft[pairedCode] = { idx, key, label: btn.dataset.matchTitle || key, color };
        pairedCount++;
      } else {
        btn.style.removeProperty('--pair-color');
      }

      const badge = btn.querySelector('[data-match-badge]');
      if (badge) {
        if (pairedCode) {
          badge.innerHTML = `
            <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-extrabold text-white" style="background: ${color};">
              Par ${pairedCode}
              <button type="button" data-match-unlink="${fullKey}" title="Desfazer ligação" aria-label="Desfazer ligação" class="ml-0.5 hover:opacity-80 font-black">✕</button>
            </span>
          `;
        } else {
          badge.innerHTML = `<span class="text-[11px] font-semibold px-2 py-0.5 rounded-md" style="color: var(--ink-muted); background: var(--bg-surface);">Clique</span>`;
        }
      }
    });

    rightButtons.forEach(btn => {
      const code = btn.dataset.matchId;
      const linked = rightToLeft[code];
      const isSelected = sel && sel.prefix === prefix && sel.side === 'right' && sel.id === code;
      btn.classList.toggle('is-selected', Boolean(isSelected));
      btn.classList.toggle('is-paired', Boolean(linked) && !isSelected);

      if (linked) {
        btn.style.setProperty('--pair-color', linked.color);
      } else {
        btn.style.removeProperty('--pair-color');
      }

      const badge = btn.querySelector('[data-match-badge]');
      if (badge) {
        if (linked) {
          badge.innerHTML = `
            <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg text-[11px] font-extrabold text-white shrink-0" style="background: ${linked.color};">
              ↔ #${linked.idx + 1}
              <button type="button" data-match-unlink="${prefix}_${linked.key}" title="Desfazer ligação" aria-label="Desfazer ligação" class="ml-0.5 hover:opacity-80 font-black">✕</button>
            </span>
          `;
        } else {
          badge.innerHTML = '';
        }
      }
    });

    // Atualiza barra de status e contador
    const countEl = boardEl.querySelector('[data-match-count]');
    if (countEl) {
      countEl.textContent = `${pairedCount}/${total} pares conectados`;
    }

    const clearBtn = boardEl.querySelector('[data-match-clear]');
    if (clearBtn) {
      clearBtn.classList.toggle('hidden', pairedCount === 0);
    }

    const statusEl = boardEl.querySelector('[data-match-status]');
    if (statusEl) {
      if (sel && sel.prefix === prefix) {
        const targetCol = sel.side === 'left' ? 'Coluna B' : 'Coluna A';
        statusEl.innerHTML = `<span style="color: var(--accent-amber);">● Selecionado:</span> <strong>${sel.label}</strong> — agora clique no par correspondente na <strong>${targetCol}</strong>.`;
      } else if (pairedCount === total) {
        statusEl.innerHTML = `<span style="color: var(--accent-emerald);">✓ Todos os ${total} pares foram ligados!</span> Clique em <strong>Verificar associação</strong> ou clique em qualquer item para alterar.`;
      } else {
        statusEl.textContent = 'Clique em um item de qualquer coluna e depois clique no par correspondente do outro lado.';
      }
    }

    // Desenha curvas SVG conectando os pontos âncora no layout lado a lado
    const svg = boardEl.querySelector('[data-match-svg]');
    if (svg) {
      const boardRect = boardEl.getBoundingClientRect();
      if (boardRect.width === 0 || boardRect.height === 0) {
        svg.innerHTML = '';
        return;
      }
      svg.setAttribute('viewBox', `0 0 ${boardRect.width} ${boardRect.height}`);
      let pathsHtml = '';
      leftButtons.forEach((btnL, idx) => {
        const key = btnL.dataset.matchId;
        const pairedCode = activityState.answers[`${prefix}_${key}`];
        if (!pairedCode) return;
        const btnR = boardEl.querySelector(`[data-match-side="right"][data-match-id="${pairedCode}"]`);
        const anchorL = btnL.querySelector('.match-anchor');
        const anchorR = btnR ? btnR.querySelector('.match-anchor') : null;
        if (!anchorL || !anchorR) return;

        const rL = anchorL.getBoundingClientRect();
        const rR = anchorR.getBoundingClientRect();
        const x1 = rL.left - boardRect.left + rL.width / 2;
        const y1 = rL.top - boardRect.top + rL.height / 2;
        const x2 = rR.left - boardRect.left + rR.width / 2;
        const y2 = rR.top - boardRect.top + rR.height / 2;

        // Só desenha linha se as colunas estiverem lado a lado (x2 > x1 + 12)
        if (x2 > x1 + 12) {
          const dx = (x2 - x1) * 0.45;
          const color = MATCH_COLORS[idx % MATCH_COLORS.length];
          pathsHtml += `
            <path d="M ${x1.toFixed(1)} ${y1.toFixed(1)} C ${(x1 + dx).toFixed(1)} ${y1.toFixed(1)}, ${(x2 - dx).toFixed(1)} ${y2.toFixed(1)}, ${x2.toFixed(1)} ${y2.toFixed(1)}"
              fill="none" stroke="${color}" stroke-width="3" stroke-linecap="round" opacity="0.92" />
            <circle cx="${x1.toFixed(1)}" cy="${y1.toFixed(1)}" r="4.5" fill="${color}" />
            <circle cx="${x2.toFixed(1)}" cy="${y2.toFixed(1)}" r="4.5" fill="${color}" />
          `;
        }
      });
      svg.innerHTML = pathsHtml;
    }
  }

  function syncAllMatchBoards() {
    $$('[data-match-board]').forEach(syncMatchBoard);
  }

  function handleMatchItemClick(cardEl) {
    const prefix = cardEl.dataset.matchPrefix;
    const side = cardEl.dataset.matchSide;
    const id = cardEl.dataset.matchId;
    const label = cardEl.dataset.matchLabel || id;
    const boardEl = cardEl.closest('[data-match-board]');

    const sel = activityState.matchSelection;

    // 1. Nenhuma seleção ativa -> seleciona este item
    if (!sel || sel.prefix !== prefix) {
      activityState.matchSelection = { prefix, side, id, label };
      syncMatchBoard(boardEl);
      return;
    }

    // 2. Clicou exatamente no mesmo item já selecionado -> desmarca
    if (sel.side === side && sel.id === id) {
      activityState.matchSelection = null;
      syncMatchBoard(boardEl);
      return;
    }

    // 3. Clicou em outro item da MESMA coluna -> troca o item selecionado
    if (sel.side === side) {
      activityState.matchSelection = { prefix, side, id, label };
      syncMatchBoard(boardEl);
      return;
    }

    // 4. Clicou no lado oposto -> conecta o par (1-para-1)!
    const leftKey = side === 'left' ? id : sel.id;
    const rightCode = side === 'right' ? id : sel.id;

    // Remove qualquer ligação anterior que já apontasse para rightCode (garante correspondência 1-para-1)
    Object.keys(activityState.answers).forEach(k => {
      if (k.startsWith(`${prefix}_`) && activityState.answers[k] === rightCode) {
        delete activityState.answers[k];
      }
    });

    activityState.answers[`${prefix}_${leftKey}`] = rightCode;
    activityState.matchSelection = null;
    syncMatchBoard(boardEl);
  }

  /* ========================================================================
     COMPONENTES DE ATIVIDADE TÁTIL (ESTILO BRILLIANT + DUOLINGO)
     ======================================================================== */
  function buildActivitySection(lesson) {
    if (state.view === 'study' && lesson.moduleIndex !== 1 && !lesson.gameGate) return renderStudyPractice(lesson);
    const type = lesson.activity;
    const isDone = state.completed.includes(lesson.id);

    const wrap = (title, desc, bodyHtml) => state.view === 'study' ? mod1StudyWrap(title, desc, bodyHtml) : `
      <section id="activity-box" class="mt-10 rounded-3xl border overflow-hidden transition-all" style="background: var(--bg-surface); border-color: var(--border-strong); box-shadow: var(--shadow-float);">
        <div class="px-5 sm:px-7 py-5 border-b flex flex-wrap items-center justify-between gap-3" style="background: var(--bg-surface-alt); border-color: var(--border-color);">
          <div>
            <div class="inline-flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-widest" style="color: var(--accent-emerald);">
              <span>⚡</span> ${lesson.gameQs ? 'Minigame de Campo · Missão Interativa' : 'Desafio Prático · Validação de Conhecimento'}
            </div>
            <h2 class="text-xl sm:text-2xl font-extrabold mt-1" style="color: var(--ink-primary);">${title}</h2>
            <p class="text-xs sm:text-sm mt-0.5" style="color: var(--ink-secondary);">${lesson.gameDesc || desc}</p>
          </div>
          <div class="px-3 py-1.5 rounded-full text-xs font-extrabold border" style="background: ${isDone ? 'var(--accent-emerald-soft)' : 'var(--bg-surface)'}; border-color: ${isDone ? 'var(--accent-emerald)' : 'var(--border-color)'}; color: ${isDone ? 'var(--accent-emerald)' : 'var(--ink-muted)'};">
            ${isDone ? '✓ Concluída' : 'Recompensa: até 100 XP'}
          </div>
        </div>

        <div class="p-5 sm:p-7 space-y-5">
          ${bodyHtml}
          ${lesson.gameQs ? '<div id="mg-root"></div>' : ''}

          <div id="activity-feedback" class="hidden rounded-2xl p-4 text-sm leading-relaxed border animate-pop"></div>

          <div class="flex flex-wrap items-center gap-3 pt-2">
            ${lesson.gameQs ? '' : `<button id="btn-verify-activity" type="button" class="btn-tactile btn-primary text-sm">
              <span>✓</span> Verificar respostas
            </button>`}
            <button id="btn-hint-activity" type="button" class="btn-tactile btn-secondary text-sm">
              <span>💡</span> Ver uma pista
            </button>
          </div>
        </div>
      </section>
    `;

    // No Módulo 1 em modo Aula ('study'), exibimos exercícios de fixação opcionais próprios da aula
    const isMod1Study = lesson.moduleIndex === 1 && state.view === 'study';

    const mod1StudyWrap = (title, desc, bodyHtml) => `
      <section id="activity-box" class="mt-10 rounded-3xl border overflow-hidden transition-all" style="background: var(--bg-surface); border-color: var(--border-strong); box-shadow: var(--shadow-float);">
        <div class="px-5 sm:px-7 py-5 border-b flex flex-wrap items-center justify-between gap-3" style="background: var(--bg-surface-alt); border-color: var(--border-color);">
          <div>
            <div class="inline-flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-widest" style="color: var(--accent-emerald);">
              <span>📝</span> Exercício de Fixação (Opcional) · Preparação para o Laboratório
            </div>
            <h2 class="text-xl sm:text-2xl font-extrabold mt-1" style="color: var(--ink-primary);">${title}</h2>
            <p class="text-xs sm:text-sm mt-0.5" style="color: var(--ink-secondary);">${desc}</p>
          </div>
          <div class="flex flex-wrap items-center gap-2">
            <div class="px-3 py-1.5 rounded-full text-xs font-extrabold border" style="background: ${isDone ? 'var(--accent-emerald-soft)' : 'var(--bg-surface)'}; border-color: ${isDone ? 'var(--accent-emerald)' : 'var(--border-color)'}; color: ${isDone ? 'var(--accent-emerald)' : 'var(--ink-muted)'};">
              ${isDone ? '✓ Laboratório concluído' : 'Etapa Opcional · Sem bloqueio'}
            </div>
            <button type="button" data-start-lab="${state.current}" class="btn-tactile btn-secondary text-xs py-2 px-3.5">
              🔬 Pular e ir para o Laboratório ${String(state.current + 1).padStart(2, '0')} →
            </button>
          </div>
        </div>
        <div class="p-5 sm:p-7 space-y-5">
          ${bodyHtml}
          <div id="activity-feedback" class="hidden rounded-2xl p-4 text-sm leading-relaxed border animate-pop"></div>
          <div class="flex flex-wrap items-center gap-3 pt-2">
            <button id="btn-verify-activity" type="button" class="btn-tactile btn-primary text-sm">
              <span>✓</span> ${lesson.moduleIndex === 1 ? 'Verificar associação' : 'Verificar respostas'}
            </button>
            <button id="btn-hint-activity" type="button" class="btn-tactile btn-secondary text-sm">
              <span>💡</span> Ver uma pista
            </button>
            <button type="button" data-start-lab="${state.current}" class="btn-tactile btn-secondary text-sm sm:ml-auto">
              🔬 Seguir direto para o Laboratório ${String(state.current + 1).padStart(2, '0')} →
            </button>
          </div>
        </div>
      </section>
    `;

    // Helper para "Relacionar Colunas por Clique" (Coluna A <-> Coluna B sem combobox)
    const renderMatchColumns = (prefix, leftItems, rightDefs) => `
      <div class="match-board" data-match-board="${prefix}" data-match-total="${leftItems.length}">
        <div class="flex flex-wrap items-center justify-between gap-2 mb-3.5 px-3.5 py-2.5 rounded-2xl border text-xs" style="background: var(--bg-surface-alt); border-color: var(--border-color);">
          <div data-match-status class="font-semibold" style="color: var(--ink-secondary);">
            Clique em um item de qualquer coluna e depois clique no par correspondente do outro lado.
          </div>
          <div class="flex items-center gap-2 shrink-0">
            <span data-match-count class="px-2.5 py-1 rounded-full font-extrabold text-[11px]" style="background: var(--bg-surface); color: var(--accent-emerald); border: 1px solid var(--border-color);">
              0/${leftItems.length} pares conectados
            </span>
            <button type="button" data-match-clear="${prefix}" class="hidden px-2.5 py-1 rounded-lg text-[11px] font-bold border transition hover:opacity-85" style="background: var(--bg-surface); border-color: var(--border-strong); color: var(--ink-secondary);">
              ↺ Limpar ligações
            </button>
          </div>
        </div>

        <svg class="match-svg-layer hidden lg:block" data-match-svg="${prefix}" aria-hidden="true"></svg>

        <div class="grid lg:grid-cols-[1fr_1.2fr] gap-6 lg:gap-12 items-start">
          <div class="space-y-2.5">
            <div class="text-xs font-extrabold uppercase tracking-wider px-1" style="color: var(--accent-emerald);">Coluna A · Estruturas da Aula</div>
            ${leftItems.map((item, idx) => `
              <div role="button" tabindex="0"
                class="match-item-btn flex items-center justify-between gap-2.5"
                data-match-side="left"
                data-match-prefix="${prefix}"
                data-match-id="${item.key}"
                data-match-title="${item.label}"
                data-match-label="${idx + 1}. ${item.label}"
                aria-label="Coluna A, item ${idx + 1}: ${item.label}">
                <div class="flex items-center gap-2.5 min-w-0">
                  <span class="w-7 h-7 rounded-lg flex items-center justify-center text-xs font-extrabold shrink-0" style="background: var(--bg-surface); color: var(--accent-emerald); border: 1px solid var(--border-color);">${idx + 1}</span>
                  <span class="text-xs sm:text-sm font-bold" style="color: var(--ink-primary);">${item.label}</span>
                </div>
                <div class="flex items-center gap-2 shrink-0">
                  <span data-match-badge></span>
                  <span class="match-anchor" aria-hidden="true"></span>
                </div>
              </div>
            `).join('')}
          </div>

          <div class="space-y-2.5">
            <div class="text-xs font-extrabold uppercase tracking-wider px-1" style="color: var(--ink-muted);">Coluna B · Funções e Características</div>
            ${rightDefs.map(d => `
              <div role="button" tabindex="0"
                class="match-item-btn flex items-start justify-between gap-2.5"
                data-match-side="right"
                data-match-prefix="${prefix}"
                data-match-id="${d.code}"
                data-match-label="Opção ${d.code}"
                aria-label="Coluna B, opção ${d.code}: ${d.text}">
                <div class="flex items-start gap-2.5 min-w-0">
                  <span class="match-anchor mt-1.5" aria-hidden="true"></span>
                  <span class="w-6 h-6 rounded-md flex items-center justify-center text-xs font-extrabold shrink-0 mt-0.5" style="background: var(--accent-emerald-soft); color: var(--accent-emerald);">${d.code}</span>
                  <span class="text-xs sm:text-sm leading-relaxed" style="color: var(--ink-secondary);">${d.text}</span>
                </div>
                <span data-match-badge class="shrink-0 mt-0.5"></span>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    `;

    // Helper para renderizar grupos de pílulas selecionáveis
    const pillGroup = (qKey, label, options) => (lesson.gameQs && state.view !== 'study') ? '' : `
      <div class="rounded-2xl border p-4" style="background: var(--bg-surface-alt); border-color: var(--border-color);">
        <div class="text-xs sm:text-sm font-bold mb-3" style="color: var(--ink-primary);">${label}</div>
        <div class="flex flex-wrap gap-2" role="group" aria-label="${label}">
          ${options.map(opt => `
            <button type="button" class="chip-btn" data-q="${qKey}" data-val="${opt.val}">
              ${opt.label}
            </button>
          `).join('')}
        </div>
      </div>
    `;

    if (lesson.quiz) {
      return wrap(lesson.quizTitle, lesson.quizDesc, '')
        .replace(/<button id="btn-verify-activity"[\s\S]*?<\/button>/, '')
        .replace('Desafio Prático · Validação de Conhecimento', 'Minigame de Campo · Missão Interativa')
        .replace('Ver uma pista', 'Pedir uma pista');
    }

    switch (type) {
      case 'cell-map':
        if (isMod1Study) {
          return mod1StudyWrap(
            'Relacione as Colunas: Organização Geral da Célula',
            'Clique em uma estrutura da Coluna A e conecte à sua função correspondente na Coluna B.',
            renderMatchColumns('m1a1',
              [
                { key: 'membrane', label: 'Membrana plasmática' },
                { key: 'nucleus', label: 'Núcleo celular' },
                { key: 'cytoplasm', label: 'Citoplasma' },
                { key: 'mito', label: 'Mitocôndrias' },
                { key: 'golgi', label: 'Complexo de Golgi' }
              ],
              [
                { code: 'A', text: 'Compartimento delimitado por envoltório onde fica armazenada a maior parte do DNA eucarionte.' },
                { code: 'B', text: 'Realizam a respiração celular e produzem ATP para fornecer energia imediata à célula.' },
                { code: 'C', text: 'Delimita a célula e controla seletivamente as trocas de substâncias com o meio.' },
                { code: 'D', text: 'Modifica, organiza e encaminha proteínas e lipídios para seus destinos.' },
                { code: 'E', text: 'Espaço interno entre a membrana e o núcleo que reúne o citosol e diversas estruturas.' }
              ]
            )
          );
        }
        return wrap('Alerta no laboratório celular', '', '');

      case 'cell-regions':
        if (isMod1Study) {
          return mod1StudyWrap(
            'Diferencie as Regiões e Estruturas da Aula 2',
            'Selecione o conceito correspondente a cada definição para consolidar a leitura (etapa opcional).',
            `
              ${pillGroup('cr1', '1. Porção fluida do citoplasma, composta principalmente por água e substâncias dissolvidas, onde ocorre a glicólise.', [
                { val: 'cytosol', label: 'Citosol' },
                { val: 'cytoplasm', label: 'Citoplasma' },
                { val: 'membrane', label: 'Membrana plasmática' },
                { val: 'cytoskeleton', label: 'Citoesqueleto' }
              ])}
              ${pillGroup('cr2', '2. Todo o conteúdo celular localizado entre a membrana plasmática e o núcleo (inclui citosol, organelas e citoesqueleto).', [
                { val: 'cytosol', label: 'Citosol' },
                { val: 'cytoplasm', label: 'Citoplasma' },
                { val: 'cytoskeleton', label: 'Citoesqueleto' },
                { val: 'nucleus', label: 'Núcleo' }
              ])}
              ${pillGroup('cr3', '3. Rede de estruturas proteicas que dá sustentação, organiza componentes e participa do movimento interno.', [
                { val: 'cytoskeleton', label: 'Citoesqueleto' },
                { val: 'cytoplasm', label: 'Citoplasma' },
                { val: 'membrane', label: 'Membrana plasmática' },
                { val: 'cytosol', label: 'Citosol' }
              ])}
              ${pillGroup('cr4', '4. Barreira seletiva que regula a entrada de nutrientes, saída de produtos e concentração de íons.', [
                { val: 'membrane', label: 'Membrana plasmática' },
                { val: 'cytoskeleton', label: 'Citoesqueleto' },
                { val: 'cytosol', label: 'Citosol' },
                { val: 'cytoplasm', label: 'Citoplasma' }
              ])}
            `
          );
        }
        return wrap('Equipe de manutenção celular', '', '');

      case 'cell-nucleus':
        if (isMod1Study) {
          return mod1StudyWrap(
            'Acompanhe o Percurso Espacial do RNA Mensageiro',
            'Identifique cada compartimento ou estrutura na sequência em que o mRNA se desloca do núcleo até o citoplasma (etapa opcional).',
            `
              <div class="grid md:grid-cols-3 gap-3">
                ${pillGroup('cn1', 'Etapa 1 · Onde o DNA nuclear está organizado em cromossomos e origina o RNA?', [
                  { val: 'nucleus', label: 'Núcleo' },
                  { val: 'cytoplasm', label: 'Citoplasma' },
                  { val: 'golgi', label: 'Complexo de Golgi' }
                ])}
                ${pillGroup('cn2', 'Etapa 2 · Que estruturas do envoltório nuclear controlam a saída do mRNA?', [
                  { val: 'pores', label: 'Poros nucleares' },
                  { val: 'membrane', label: 'Membrana plasmática' },
                  { val: 'mito', label: 'Cristas mitocondriais' }
                ])}
                ${pillGroup('cn3', 'Etapa 3 · Em qual região ficam os ribossomos que utilizarão o mRNA?', [
                  { val: 'cytoplasm', label: 'Citoplasma' },
                  { val: 'nucleus', label: 'Núcleo' },
                  { val: 'pores', label: 'Envoltório nuclear' }
                ])}
              </div>
              ${pillGroup('cn4', '4. Além do núcleo, qual organela pode possuir DNA próprio?', [
                { val: 'mit', label: 'Mitocôndria' },
                { val: 'golgi', label: 'Complexo de Golgi' },
                { val: 'rel', label: 'Retículo endoplasmático liso' },
                { val: 'ribosome', label: 'Ribossomo' }
              ])}
            `
          );
        }
        return wrap('Rota do mensageiro', '', '');

      case 'cell-organelles':
        if (isMod1Study) {
          return mod1StudyWrap(
            'Relacione as Colunas: Organelas e Divisão de Tarefas',
            'Clique em uma organela da Coluna A e conecte à sua função principal na Coluna B.',
            renderMatchColumns('m1a4',
              [
                { key: 'mito', label: 'Mitocôndria' },
                { key: 'ribosome', label: 'Ribossomo' },
                { key: 'rer', label: 'Retículo endoplasmático rugoso' },
                { key: 'rel', label: 'Retículo endoplasmático liso' },
                { key: 'golgi', label: 'Complexo de Golgi' }
              ],
              [
                { code: 'A', text: 'Produção de lipídios, sem ribossomos aderidos à sua superfície.' },
                { code: 'B', text: 'Modificação, organização e encaminhamento de proteínas e lipídios.' },
                { code: 'C', text: 'Produção de ATP durante a respiração celular.' },
                { code: 'D', text: 'Síntese de proteínas destinadas à secreção, membranas ou compartimentos.' },
                { code: 'E', text: 'Síntese de proteínas (podendo estar livre no citoplasma ou ligado ao retículo).' }
              ]
            ) +
            pillGroup('or5', '5. Uma célula precisa degradar material em compartimentos internos. Qual organela realiza essa função em células animais?', [
              { val: 'lis', label: 'Lisossomo' },
              { val: 'golgi', label: 'Complexo de Golgi' },
              { val: 'ribosome', label: 'Ribossomo' },
              { val: 'mit', label: 'Mitocôndria' }
            ])
          );
        }
        return wrap('Central de organelas', '', '');

      case 'cell-review':
        if (isMod1Study) {
          return mod1StudyWrap(
            'Checklist de Diagnóstico Celular (Revisão Módulo 1)',
            'Valide as quatro conclusões do diagnóstico ou siga direto para o desafio final no Laboratório 5 (etapa opcional).',
            `
              <div class="grid sm:grid-cols-2 gap-3.5">
                ${pillGroup('cv1', '1. Qual estrutura controla as trocas seletivas entre a célula e o meio?', [
                  { val: 'membrane', label: 'Membrana plasmática' },
                  { val: 'cytoskeleton', label: 'Citoesqueleto' },
                  { val: 'ribosome', label: 'Ribossomo' }
                ])}
                ${pillGroup('cv2', '2. Onde fica armazenada a maior parte do DNA da célula eucarionte?', [
                  { val: 'nucleus', label: 'Núcleo' },
                  { val: 'golgi', label: 'Complexo de Golgi' },
                  { val: 'rel', label: 'Retículo endoplasmático liso' }
                ])}
                ${pillGroup('cv3', '3. Qual organela modifica e encaminha proteínas e lipídios?', [
                  { val: 'golgi', label: 'Complexo de Golgi' },
                  { val: 'mito', label: 'Mitocôndria' },
                  { val: 'nucleus', label: 'Núcleo' }
                ])}
                ${pillGroup('cv4', '4. O citosol pode ser classificado como uma organela independente?', [
                  { val: 'no', label: 'Não; é a porção fluida do citoplasma.' },
                  { val: 'yes', label: 'Sim; é uma organela com membrana dupla.' }
                ])}
              </div>
            `
          );
        }
        return wrap('Diagnóstico integrado da célula', '', '');

      case 'mol-intro':
        return wrap(
          'Identifique a informação genética',
          'Analise o conceito e aplique-o a uma situação de pesquisa.',
          `
            ${lesson.gameQs ? '' : `<div class="space-y-2.5">
              <div class="text-xs sm:text-sm font-bold" style="color: var(--ink-primary);">1. O que melhor define a informação genética?</div>
              ${[
                ['A', 'O conjunto de reações químicas que ocorrem no citoplasma.'],
                ['B', 'A informação registrada na sequência de nucleotídeos do material genético.'],
                ['C', 'Apenas as proteínas que já foram produzidas.']
              ].map(([letter, text]) => `
                <button type="button" class="tactile-option" data-q="single" data-val="${letter}">
                  <span class="w-7 h-7 rounded-lg flex items-center justify-center text-xs font-extrabold shrink-0" style="background: var(--bg-surface-alt); color: var(--accent-emerald);">${letter}</span>
                  <span>${text}</span>
                </button>
              `).join('')}
            </div>`}

            ${pillGroup('mi2', '2. Uma equipe analisa como moléculas armazenam e utilizam informação para produzir moléculas funcionais. Qual área estuda diretamente esses mecanismos?', [
              { val: 'bioinfo', label: 'Biologia Molecular' },
              { val: 'ecology', label: 'Ecologia de populações' },
              { val: 'taxonomy', label: 'Taxonomia' }
            ])}

            ${pillGroup('mi3', '3. Em qual forma a informação genética está registrada?', [
              { val: 'sequence', label: 'Na sequência de nucleotídeos' },
              { val: 'shape', label: 'Somente no formato tridimensional da célula' },
              { val: 'protein', label: 'Apenas nas proteínas já prontas' }
            ])}
          `
        );

      case 'gene-genome':
        return wrap(
          'Gene ou genoma?',
          'Diferencie uma unidade de informação do conjunto completo do material genético e interprete o que um gene pode originar.',
          `
            ${pillGroup('gg1', '1. Unidade de informação que pode originar um RNA funcional ou um RNA utilizado para produzir proteína.', [
              { val: 'gene', label: 'Gene' },
              { val: 'genome', label: 'Genoma' }
            ])}
            ${pillGroup('gg2', '2. Conjunto do material genético de um organismo.', [
              { val: 'gene', label: 'Gene' },
              { val: 'genome', label: 'Genoma' }
            ])}
            ${pillGroup('gg3', '3. Qual alternativa descreve melhor os possíveis produtos de um gene?', [
              { val: 'rna', label: 'Somente proteínas' },
              { val: 'both', label: 'RNA funcional ou RNA utilizado na produção de proteína' },
              { val: 'dna', label: 'Sempre uma nova molécula de DNA' }
            ])}
          `
        );

      case 'dna-regions':
        return wrap(
          'Explore as possíveis funções das regiões do DNA',
          'Interprete o mapa conceitual e avalie o papel de regiões que não codificam proteínas.',
          `
            <div>
              <div class="flex items-center justify-between text-xs font-bold mb-2.5" style="color: var(--ink-muted);">
                <span>Clique nos 3 blocos do mapa de DNA para investigar:</span>
                <span id="explore-counter" style="color: var(--accent-emerald);">0/3 regiões exploradas</span>
              </div>
              <div class="grid sm:grid-cols-3 gap-2.5">
                ${[
                  ['reg', 'Regiões reguladoras', 'Atividade dos genes'],
                  ['gene', 'Regiões associadas a genes', 'Produção de RNA ou proteína'],
                  ['other', 'Outras regiões', 'Organização e outras funções']
                ].map(([k, title, sub]) => `
                  <button type="button" data-explore-region="${k}" class="rounded-2xl border p-3.5 text-left transition hover:border-emerald-500" style="background: var(--bg-surface-alt); border-color: var(--border-strong);">
                    <div class="text-xs font-extrabold flex items-center justify-between" style="color: var(--ink-primary);">
                      <span>${title}</span>
                      <span class="explore-dot text-[11px]" style="color: var(--accent-emerald);">○</span>
                    </div>
                    <div class="text-[11px] mt-1" style="color: var(--ink-muted);">${sub}</div>
                  </button>
                `).join('')}
              </div>
              <div id="region-explorer-card" class="mt-3 rounded-2xl border p-4 min-h-[80px]" style="background: var(--bg-surface-alt); border-color: var(--border-color);">
                <div class="text-xs font-extrabold uppercase tracking-wider" style="color: var(--accent-emerald);">Escolha uma região</div>
                <p class="text-xs sm:text-sm mt-1" style="color: var(--ink-secondary);">A explicação correspondente aparecerá aqui.</p>
              </div>
            </div>

            ${pillGroup('dr1', '1. Uma região não codificante pode participar da regulação da atividade gênica?', [
              { val: 'yes', label: 'Sim' },
              { val: 'no', label: 'Não' }
            ])}
            ${pillGroup('dr2', '2. Todo DNA que não codifica proteínas é necessariamente inútil?', [
              { val: 'yes', label: 'Sim' },
              { val: 'no', label: 'Não' }
            ])}
            ${pillGroup('dr3', '3. Qual conjunto reúne funções possíveis de regiões do DNA?', [
              { val: 'a', label: 'Regulação gênica, organização cromossômica e outras funções' },
              { val: 'b', label: 'Apenas produção de ATP' },
              { val: 'c', label: 'Somente formação de membrana plasmática' }
            ])}
            ${pillGroup('dr4', '4. Durante o splicing, o que normalmente é removido do RNA inicial?', [
              { val: 'in', label: 'Íntrons' },
              { val: 'ex', label: 'Éxons' },
              { val: 'pr', label: 'Promotores' },
              { val: 'all', label: 'O gene inteiro' }
            ])}
          `
        );

      case 'gene-expression':
        return wrap(
          'Interprete a expressão gênica',
          'Leia os cenários: expressão gênica é o uso da informação de um gene para produzir RNA ou proteína.',
          `
            ${pillGroup('ge1', '1. Um gene origina um RNA que exerce função própria e não será traduzido em proteína. Qual é o produto?', [
              { val: 'rna', label: 'RNA funcional' },
              { val: 'protein', label: 'Proteína diretamente' }
            ])}
            ${pillGroup('ge2', '2. Um gene origina um RNA mensageiro que será utilizado na produção de uma proteína. Esse exemplo se relaciona a:', [
              { val: 'rna-protein', label: 'Expressão gênica que leva à produção de proteína' },
              { val: 'no', label: 'Ausência de expressão gênica' }
            ])}
            ${pillGroup('ge3', '3. Qual afirmação resume a importância da expressão gênica?', [
              { val: 'a', label: 'Permite que a célula utilize determinadas informações conforme suas necessidades' },
              { val: 'b', label: 'Faz todos os genes produzirem proteína ao mesmo tempo' },
              { val: 'c', label: 'Transforma todo o DNA em proteína' }
            ])}
          `
        );

      case 'nucleotide':
        return wrap(
          'Reconheça as partes de um nucleotídeo',
          'Explore os três componentes e identifique qual açúcar pertence a cada molécula.',
          `
            <div>
              <div class="flex items-center justify-between text-xs font-bold mb-2" style="color: var(--ink-muted);">
                <span>Clique nos três componentes para inspecionar:</span>
                <span id="explore-counter" style="color: var(--accent-emerald);">0/3 explorados</span>
              </div>
              <div class="flex flex-wrap gap-2">
                ${[
                  ['phosphate', 'Grupo fosfato'],
                  ['sugar', 'Açúcar'],
                  ['base', 'Base nitrogenada']
                ].map(([k, name]) => `
                  <button type="button" class="chip-btn" data-explore-part="${k}">
                    <span class="explore-dot">○</span> ${name}
                  </button>
                `).join('')}
              </div>
              <div id="part-explorer-card" class="mt-3 rounded-2xl border p-4 min-h-[80px]" style="background: var(--bg-surface-alt); border-color: var(--border-color);">
                <div class="text-xs font-extrabold uppercase tracking-wider" style="color: var(--accent-emerald);">Explore os componentes</div>
                <p class="text-xs sm:text-sm mt-1" style="color: var(--ink-secondary);">Clique nos três nomes para ler o que cada componente faz.</p>
              </div>
            </div>

            ${pillGroup('nu1', '1. Quais partes formam um nucleotídeo?', [
              { val: 'all', label: 'Fosfato + açúcar + base nitrogenada' },
              { val: 'two', label: 'Açúcar + base nitrogenada' },
              { val: 'wrong', label: 'Fosfato + aminoácido + base' }
            ])}
            ${pillGroup('nu2', '2. Qual açúcar está presente no DNA?', [
              { val: 'ribose', label: 'Ribose' },
              { val: 'deoxy', label: 'Desoxirribose' }
            ])}
            ${pillGroup('nu3', '3. Qual é a diferença entre nucleotídeos de DNA e RNA?', [
              { val: 's', label: 'O açúcar e uma das bases típicas' },
              { val: 'p', label: 'A ausência de fosfato no RNA' },
              { val: 'b', label: 'O DNA não possui bases nitrogenadas' },
              { val: 'c', label: 'O RNA não possui pentose' }
            ])}
            ${pillGroup('nu4', '4. Se remover o grupo fosfato de um nucleotídeo, restam quais componentes?', [
              { val: 'sb', label: 'Açúcar e base nitrogenada' },
              { val: 'pb', label: 'Fosfato e base' },
              { val: 'ps', label: 'Fosfato e açúcar' },
              { val: 'p', label: 'Somente fosfato' }
            ])}
          `
        );

      case 'dna-structure':
        return wrap(
          'Sintetizador de Fita Complementar',
          'Clique nos botões de bases nitrogenadas (A, T, C, G) ou digite a sequência para parear cada base da fita molde.',
          `
            <!-- Bancada Visual de Pareamento de DNA (Estilo Brilliant) -->
            <div class="rounded-2xl border p-4 sm:p-5" style="background: var(--bg-surface-alt); border-color: var(--border-strong);">
              <div class="flex items-center justify-between flex-wrap gap-2 mb-3">
                <span class="text-xs font-extrabold uppercase tracking-wider" style="color: var(--accent-emerald);">Fita Molde &amp; Pareamento em Tempo Real</span>
                <span class="text-[11px] font-semibold" style="color: var(--ink-muted);">Regra: A–T (2 ligações) · C–G (3 ligações)</span>
              </div>

              <div class="overflow-x-auto pb-2">
                <div class="inline-flex items-center gap-2 sm:gap-3 min-w-max mx-auto">
                  <span class="font-mono text-xs font-extrabold px-2 py-1 rounded-lg" style="background: var(--bg-surface); color: var(--ink-muted);">5′</span>
                  ${['A', 'T', 'G', 'C', 'C', 'A'].map((base, idx) => `
                    <div class="flex flex-col items-center gap-1.5">
                      <!-- Base Molde -->
                      <div class="w-11 h-11 sm:w-12 sm:h-12 rounded-xl border-2 flex items-center justify-center font-mono text-base sm:text-lg font-extrabold base-pill-${base}">
                        ${base}
                      </div>
                      <!-- Pontes de Hidrogênio -->
                      <div id="hbond-${idx}" class="h-5 flex items-center justify-center font-mono text-[10px] font-extrabold tracking-widest" style="color: var(--ink-muted);">
                        ⋮
                      </div>
                      <!-- Slot da Fita Complementar -->
                      <button type="button" data-dna-slot="${idx}" aria-label="Posição ${idx + 1} da fita complementar"
                        class="w-11 h-11 sm:w-12 sm:h-12 rounded-xl border-2 border-dashed flex items-center justify-center font-mono text-base sm:text-lg font-extrabold transition"
                        style="background: var(--bg-surface); border-color: var(--border-strong); color: var(--ink-muted);">
                        ?
                      </button>
                    </div>
                  `).join('')}
                  <span class="font-mono text-xs font-extrabold px-2 py-1 rounded-lg" style="background: var(--bg-surface); color: var(--ink-muted);">3′</span>
                </div>
              </div>

              <!-- Teclado Tátil de Nucleotídeos -->
              <div class="mt-4 pt-4 border-t flex flex-wrap items-center justify-between gap-3" style="border-color: var(--border-color);">
                <div class="flex flex-wrap items-center gap-2">
                  ${[
                    ['A', 'Adenina'],
                    ['T', 'Timina'],
                    ['C', 'Citosina'],
                    ['G', 'Guanina']
                  ].map(([b, full]) => `
                    <button type="button" data-add-base="${b}" class="btn-tactile py-2 px-3.5 text-xs sm:text-sm font-mono font-extrabold border-2 base-pill-${b}">
                      + ${b} <span class="font-sans font-semibold text-[11px] opacity-80 hidden sm:inline">(${full})</span>
                    </button>
                  `).join('')}
                </div>
                <div class="flex items-center gap-2">
                  <button type="button" id="btn-dna-backspace" class="btn-tactile btn-secondary py-2 px-3 text-xs">⌫ Apagar</button>
                  <button type="button" id="btn-dna-clear" class="btn-tactile btn-secondary py-2 px-3 text-xs">Limpar</button>
                </div>
              </div>

              <!-- Campo de texto sincronizado -->
              <div class="mt-4">
                <label for="dna-answer-input" class="block text-xs font-bold mb-1.5" style="color: var(--ink-secondary);">
                  Sequência complementar (você também pode digitar diretamente):
                </label>
                <input type="text" id="dna-answer-input" maxlength="6" placeholder="Digite 6 bases" autocomplete="off" spellcheck="false"
                  class="w-full max-w-xs px-3.5 py-2.5 rounded-xl border font-mono text-sm font-extrabold uppercase tracking-widest"
                  style="background: var(--bg-surface); border-color: var(--border-strong); color: var(--ink-primary);">
              </div>
            </div>

            ${pillGroup('dna-direction', 'Qual é a orientação da fita complementar em relação à fita apresentada?', [
              { val: 'parallel', label: 'Paralela' },
              { val: 'anti', label: 'Antiparalela' }
            ])}
            ${pillGroup('ds-cg', 'Qual base pareia especificamente com a citosina (C) no DNA?', [
              { val: 'G', label: 'Guanina (G)' },
              { val: 'T', label: 'Timina (T)' },
              { val: 'A', label: 'Adenina (A)' },
              { val: 'U', label: 'Uracila (U)' }
            ])}
            ${pillGroup('ds-rev', 'Qual é o reverso complementar de 5′–ATGCCA–3′?', [
              { val: 'rev', label: '5′–TGGCAT–3′' },
              { val: 'comp', label: '5′–TACGGT–3′' },
              { val: 'same', label: '5′–ATGCCA–3′' },
              { val: 'reverse', label: '5′–ACCGTA–3′' }
            ])}
            ${pillGroup('ds-semi', 'Na replicação semiconservativa, cada molécula resultante tem:', [
              { val: 'oldnew', label: 'Uma fita antiga e uma nova' },
              { val: 'old', label: 'Duas fitas antigas' },
              { val: 'new', label: 'Duas fitas novas' },
              { val: 'rna', label: 'Uma fita de RNA e outra de DNA' }
            ])}
          `
        );

      case 'rna-structure':
        return wrap(
          'Associe cada tipo de RNA à sua função',
          'Escolha o tipo de RNA que melhor corresponde a cada descrição.',
          `
            <div class="grid sm:grid-cols-2 gap-3.5">
              ${pillGroup('rna1', '1. Leva informação para produção de proteínas até os ribossomos.', [
                { val: 'mrna', label: 'mRNA' },
                { val: 'trna', label: 'tRNA' },
                { val: 'rrna', label: 'rRNA' }
              ])}
              ${pillGroup('rna2', '2. Transporta aminoácidos e reconhece códons do mRNA.', [
                { val: 'mrna', label: 'mRNA' },
                { val: 'trna', label: 'tRNA' },
                { val: 'rrna', label: 'rRNA' }
              ])}
              ${pillGroup('rna3', '3. É parte fundamental dos ribossomos.', [
                { val: 'mrna', label: 'mRNA' },
                { val: 'trna', label: 'tRNA' },
                { val: 'rrna', label: 'rRNA' }
              ])}
              ${pillGroup('rna4', '4. Pode regular a expressão gênica e outros processos.', [
                { val: 'reg', label: 'RNAs regulatórios' },
                { val: 'mrna', label: 'mRNA' },
                { val: 'rrna', label: 'rRNA' }
              ])}
            </div>
          `
        );

      case 'dna-rna-compare':
        // Fallback de segurança: no fluxo atual o estudo usa renderStudyPractice (pois a aula não
        // tem gate) e o laboratório usa o minigame. O bloco estático só aparece se a aula ganhar
        // um gate no futuro, evitando uma tela de estudo vazia.
        return wrap(
          'Teste seus conhecimentos: DNA ou RNA?',
          'Classifique cada evidência molecular clicando em DNA ou RNA.',
          `
            ${lesson.gameQs ? '' : `<div class="space-y-2.5">
              ${[
                ['dc1', '1. Possui desoxirribose.'],
                ['dc2', '2. Utiliza uracila (U) no lugar da timina.'],
                ['dc3', '3. Sua estrutura mais comum é formada por duas fitas em dupla hélice.'],
                ['dc4', '4. Inclui moléculas que transportam aminoácidos até a maquinaria de síntese proteica.'],
                ['dc5', '5. Apresenta ribose como açúcar.'],
                ['dc6', '6. Sua função principal inclui armazenar a informação genética nos organismos celulares.']
              ].map(([qKey, statement]) => `
                <div class="rounded-2xl border p-3.5 sm:px-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3" style="background: var(--bg-surface-alt); border-color: var(--border-color);">
                  <span class="text-xs sm:text-sm font-semibold" style="color: var(--ink-primary);">${statement}</span>
                  <div class="flex items-center gap-2 shrink-0">
                    <button type="button" class="chip-btn px-4 py-2 text-xs font-extrabold" data-q="${qKey}" data-val="dna">🧬 DNA</button>
                    <button type="button" class="chip-btn px-4 py-2 text-xs font-extrabold" data-q="${qKey}" data-val="rna">🧪 RNA</button>
                  </div>
                </div>
              `).join('')}
            </div>`}
          `
        );
    }
    return '';
  }

  /* ========================================================================
     RENDERIZAÇÃO DA VISÃO 2: AULA & DESCOBERTA (BRILLIANT EDITORIAL)
     ======================================================================== */
  function renderStudyView() {
    const lesson = LESSONS[state.current];

    const isMod1 = hasGloss(lesson);
    const mod1Terms = isMod1 ? (PREREQ_GLOSSARY[lesson.id] || []) : [];
    wikiSeen = new Set();
    const renderedLead = annotateModule1WikiTerms(lesson, lesson.lead);
    const renderedBody = annotateModule1WikiTerms(lesson, lesson.body);

    return `
      <div class="flex">
        ${renderDesktopSidebar()}
        <div class="flex-1 min-w-0">
          <div class="max-w-4xl mx-auto px-4 sm:px-8 py-8 sm:py-12">
            <!-- Breadcrumb & Badge da Aula -->
            <div class="flex flex-wrap items-center justify-between gap-2 mb-4">
              <div class="text-xs font-semibold flex items-center gap-2" style="color: var(--ink-muted);">
                <button type="button" data-view="trail" class="hover:underline" style="color: var(--accent-emerald);">Trilha</button>
                <span>/</span>
                <span>${lesson.module}</span>
              </div>
              <div class="flex items-center gap-2">
                ${isMod1 && mod1Terms.length ? `
                  <button type="button" id="btn-open-mod1-drawer"
                    class="xl:hidden inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-extrabold border transition hover:border-emerald-500"
                    style="background: var(--bg-surface); border-color: var(--border-strong); color: var(--accent-emerald);">
                    📘 Glossário (${mod1Terms.length})
                  </button>
                ` : ''}
                <span class="px-3 py-1 rounded-full text-[11px] font-extrabold uppercase tracking-wider" style="background: var(--accent-emerald-soft); color: var(--accent-emerald);">
                  Aula ${String(state.current + 1).padStart(2, '0')} de ${LESSONS.length}
                </span>
              </div>
            </div>

            <!-- Título e Lead -->
            <h1 class="text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight leading-tight" style="color: var(--ink-primary);">
              ${lesson.title}
            </h1>
            <p class="text-base sm:text-lg mt-3 mb-8 leading-relaxed" style="color: var(--ink-secondary);">
              ${renderedLead}
            </p>

            <hr class="mb-8" style="border-color: var(--border-color);">

            <!-- Corpo Editorial com Diagramas Interativos (e tooltips estilo Wikipédia no Módulo 1) -->
            <article class="editorial-body">
              ${renderedBody}
              ${mod2Figure(lesson)}
            </article>

            <!-- Atividade Prática Integrada (Opcional no Módulo 1 antes do Laboratório) -->
            ${buildActivitySection(lesson)}

            <div class="mt-5 flex flex-wrap gap-2 items-center"><button type="button" id="btn-mark-read" class="btn-tactile btn-secondary text-xs">${state.readLessons.includes(lesson.id) ? '✓ Leitura registrada' : '✓ Marcar leitura concluída'}</button><span class="text-xs" style="color:var(--ink-muted)">Registre a leitura depois de estudar o conteúdo.</span></div>
            ${renderSimulation(lesson)}
            ${renderCheckPanel(lesson)}
            <!-- Navegação Inferior -->
            ${lesson.moduleIndex === 1 ? `
              <div class="flex flex-wrap items-center justify-between gap-3 mt-10 pt-6 border-t" style="border-color: var(--border-color);">
                <button type="button" ${state.current === 0 ? 'disabled' : `data-start-lab="${state.current - 1}"`} class="btn-tactile btn-secondary text-xs sm:text-sm">
                  ${state.current === 0 ? '← Início da Trilha' : `← Laboratório ${String(state.current).padStart(2, '0')}`}
                </button>
                <button type="button" data-view="trail" class="btn-tactile btn-secondary text-xs sm:text-sm">
                  🗺️ Ver Trilha
                </button>
                <button type="button" data-start-lab="${state.current}" class="btn-tactile btn-primary text-xs sm:text-sm">
                  🔬 Ir para Laboratório ${String(state.current + 1).padStart(2, '0')} →
                </button>
              </div>
            ` : `
              <div class="flex flex-wrap items-center justify-between gap-3 mt-10 pt-6 border-t" style="border-color: var(--border-color);">
                <button type="button" id="btn-prev-lesson" ${state.current === 0 ? 'disabled' : ''} class="btn-tactile btn-secondary text-xs sm:text-sm">
                  ← Aula anterior
                </button>
                <button type="button" data-view="lab" class="btn-tactile btn-secondary text-xs sm:text-sm">
                  🔬 Modo Laboratório Imersivo
                </button>
                <button type="button" id="btn-next-lesson" class="btn-tactile btn-primary text-xs sm:text-sm">
                  ${state.current === LESSONS.length - 1 ? 'Voltar à Trilha 🗺️' : 'Próxima aula →'}
                </button>
              </div>
            `}

            <p class="text-[11px] mt-8" style="color: var(--ink-muted);">
              BioLab 2.0 — Material didático de Introdução à Bioinformática. As figuras são esquemáticas e não estão em escala.
            </p>
          </div>
        </div>
        ${renderMod1LateralGlossary(lesson)}
      </div>
    `;
  }

  /* ========================================================================
     RENDERIZAÇÃO DA VISÃO 3: LABORATÓRIO DE MISSÕES (DARK LAB HUD)
     ======================================================================== */
  function renderLabView() {
    const lesson = LESSONS[state.current];
    const mission = MISSIONS[state.current];
    const isDone = state.completed.includes(lesson.id);
    const pct = Math.round((state.completed.length / LESSONS.length) * 100);

    return `
      <div class="flex">
        ${renderDesktopSidebar()}
        <div class="flex-1 min-w-0">
          <div class="max-w-4xl mx-auto px-4 sm:px-8 py-8 sm:py-10">
            <!-- Hero do Laboratório -->
            <section class="rounded-3xl border p-6 sm:p-7 mb-6 relative overflow-hidden" style="background: var(--bg-surface); border-color: var(--border-strong); box-shadow: var(--shadow-card);">
              <div class="flex flex-wrap items-center justify-between gap-3 mb-2">
                <span class="text-[10px] font-extrabold uppercase tracking-[0.18em]" style="color: var(--accent-emerald);">
                  BioLab 2.0 · Central de Missões
                </span>
                <span id="lab-progress-badge" class="px-2.5 py-1 rounded-full text-[11px] font-extrabold" style="background: var(--accent-emerald-soft); color: var(--accent-emerald);">
                  ${state.completed.length}/${LESSONS.length} Missões (${pct}%)
                </span>
              </div>
              <h1 class="text-2xl sm:text-3xl font-extrabold tracking-tight" style="color: var(--ink-primary);">
                Laboratório de Expedição Molecular
              </h1>
              <p class="text-xs sm:text-sm mt-1.5 leading-relaxed" style="color: var(--ink-secondary);">
                Aplique os conceitos estudados em minigames de campo: estoure bolhas, arraste respostas ao scanner e duele contra o relógio. Use as pistas quando precisar ou revise a aula correspondente.
              </p>
              <div class="h-2 rounded-full overflow-hidden mt-4" style="background: var(--bg-subtle);">
                <div id="lab-progress-bar" class="h-full rounded-full transition-all duration-500" style="width: ${pct}%; background: linear-gradient(90deg, #10b981, #2dd4bf);"></div>
              </div>
            </section>

            <!-- Briefing da Missão Atual -->
            <section class="rounded-3xl border p-5 sm:p-6 flex items-center justify-between gap-5" style="background: var(--bg-surface-alt); border-color: var(--border-strong);">
              <div class="space-y-2">
                <div class="flex flex-wrap items-center gap-2">
                  <span class="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider" style="background: var(--accent-emerald-soft); color: var(--accent-emerald);">
                    Missão ${String(state.current + 1).padStart(2, '0')} · Nível ${mission.difficulty}
                  </span>
                  <span class="text-[11px] font-bold" style="color: var(--ink-muted);">${lesson.module}</span>
                </div>
                <h2 class="text-xl sm:text-2xl font-extrabold" style="color: var(--ink-primary);">${mission.title}</h2>
                <p class="text-xs sm:text-sm leading-relaxed" style="color: var(--ink-secondary);">${mission.brief}</p>
                <div class="flex flex-wrap gap-2 pt-1">
                  <span class="px-3 py-1 rounded-full text-[11px] font-semibold border" style="background: var(--bg-surface); border-color: var(--border-color); color: var(--ink-primary);">
                    🎯 <strong>Objetivo:</strong> ${mission.goal}
                  </span>
                </div>
              </div>
              <div class="hidden sm:flex w-16 h-16 rounded-2xl border items-center justify-center text-3xl shrink-0 animate-float" style="background: var(--accent-emerald-soft); border-color: var(--accent-emerald); color: var(--accent-emerald);">
                ${mission.symbol}
              </div>
            </section>

            <!-- Atividade Prática -->
            ${buildActivitySection(lesson)}

            <!-- Barra de Ações do Laboratório -->
            <div class="flex flex-wrap items-center justify-between gap-3 mt-6">
              <button type="button" data-view="study" class="btn-tactile btn-secondary text-xs sm:text-sm">
                ← Rever conteúdo da aula
              </button>
              <span id="lab-status-pill" class="text-xs font-extrabold px-3.5 py-2 rounded-xl border" style="background: var(--bg-surface); border-color: var(--border-color); color: ${isDone ? 'var(--accent-emerald)' : 'var(--ink-muted)'};">
                ${isDone ? '✓ Missão já concluída' : '✦ Até 100 XP disponíveis'}
              </span>
            </div>

            <!-- Navegação entre Missões -->
            ${lesson.moduleIndex === 1 ? `
              <div class="flex flex-wrap items-center justify-between gap-3 mt-8 pt-6 border-t" style="border-color: var(--border-color);">
                <button type="button" data-start-lesson="${state.current}" class="btn-tactile btn-secondary text-xs sm:text-sm">
                  ← Voltar para Aula ${String(state.current + 1).padStart(2, '0')}
                </button>
                <button type="button" data-start-lesson="${state.current + 1}" class="btn-tactile btn-primary text-xs sm:text-sm">
                  📖 Avançar para Aula ${String(state.current + 2).padStart(2, '0')} →
                </button>
              </div>
            ` : `
              <div class="flex items-center justify-between gap-3 mt-8 pt-6 border-t" style="border-color: var(--border-color);">
                <button type="button" id="btn-prev-lesson" ${state.current === 0 ? 'disabled' : ''} class="btn-tactile btn-secondary text-xs sm:text-sm">
                  ← Missão anterior
                </button>
                <button type="button" id="btn-next-lesson" class="btn-tactile btn-primary text-xs sm:text-sm">
                  ${state.current === LESSONS.length - 1 ? 'Voltar à Trilha 🗺️' : 'Próxima missão →'}
                </button>
              </div>
            `}

            <p class="text-[11px] mt-8" style="color: var(--ink-muted);">
              As missões podem ser refeitas livremente, sem bloquear a leitura das demais aulas. O XP depende do aproveitamento; novas tentativas concedem apenas a diferença de XP.
            </p>
          </div>
        </div>
      </div>
    `;
  }

  /* ========================================================================
     RENDERIZAÇÃO PRINCIPAL E LIGAÇÃO DE EVENTOS
     ======================================================================== */
  function renderMain() {
    const root = $('#app-root');
    if (state.view === 'trail') {
      root.innerHTML = renderTrailView();
    } else if (state.view === 'study') {
      root.innerHTML = renderStudyView();
    } else {
      root.innerHTML = renderLabView();
    }

    if (state.view === 'lab' && (LESSONS[state.current].quiz || LESSONS[state.current].gameQs)) initMissionGame();

    // Sincroniza quadros de relacionar colunas por clique
    requestAnimationFrame(syncAllMatchBoards);

    // Se estiver na aula de DNA, inicializa o sintetizador interativo
    if (LESSONS[state.current].activity === 'dna-structure' && state.view !== 'trail') {
      syncDnaSynthesizer(activityState.answers.dnaSeq || '');
    }
    restoreActivityUI();
  }

  /* ========================================================================
     SINTETIZADOR INTERATIVO DE FITA COMPLEMENTAR DE DNA (AULA 11)
     ======================================================================== */
  const TEMPLATE_STRAND = ['A', 'T', 'G', 'C', 'C', 'A'];
  const COMPLEMENT_MAP = { A: 'T', T: 'A', C: 'G', G: 'C' };

  function syncDnaSynthesizer(rawSeq) {
    const clean = (rawSeq || '').toUpperCase().replace(/[^ATCG]/g, '').slice(0, 6);
    activityState.answers.dnaSeq = clean;

    const inputEl = $('#dna-answer-input');
    if (inputEl && inputEl.value.toUpperCase() !== clean) {
      inputEl.value = clean;
    }

    for (let i = 0; i < 6; i++) {
      const slot = $(`[data-dna-slot="${i}"]`);
      const hbond = $(`#hbond-${i}`);
      if (!slot || !hbond) continue;

      const placed = clean[i] || '';
      const templateBase = TEMPLATE_STRAND[i];

      if (placed) {
        slot.textContent = placed;
        slot.className = `w-11 h-11 sm:w-12 sm:h-12 rounded-xl border-2 flex items-center justify-center font-mono text-base sm:text-lg font-extrabold transition base-pill-${placed === 'U' ? 'T' : placed}`;
        slot.style.background = '';
        slot.style.borderColor = '';
        slot.style.color = '';

        // Mostra ligações de hidrogênio conforme pareamento químico
        const isPairAT = (templateBase === 'A' && placed === 'T') || (templateBase === 'T' && placed === 'A');
        const isPairCG = (templateBase === 'C' && placed === 'G') || (templateBase === 'G' && placed === 'C');

        if (isPairAT) {
          hbond.textContent = '══';
          hbond.style.color = '#10b981';
          hbond.title = '2 ligações de hidrogênio (A–T)';
        } else if (isPairCG) {
          hbond.textContent = '≡';
          hbond.style.color = '#10b981';
          hbond.title = '3 ligações de hidrogênio (C–G)';
        } else {
          hbond.textContent = '×';
          hbond.style.color = '#f43f5e';
          hbond.title = 'Pareamento não complementar';
        }
      } else {
        slot.textContent = '?';
        slot.className = 'w-11 h-11 sm:w-12 sm:h-12 rounded-xl border-2 border-dashed flex items-center justify-center font-mono text-base sm:text-lg font-extrabold transition';
        slot.style.background = 'var(--bg-surface)';
        slot.style.borderColor = 'var(--border-strong)';
        slot.style.color = 'var(--ink-muted)';
        hbond.textContent = '⋮';
        hbond.style.color = 'var(--ink-muted)';
      }
    }
  }

  /* ========================================================================
     VERIFICAÇÃO DE RESPOSTAS E PISTAS PEDAGÓGICAS
     ======================================================================== */
  function showActivityFeedback(type, htmlContent) {
    const box = $('#activity-feedback');
    if (!box) return;
    box.classList.remove('hidden');

    if (type === 'good') {
      box.style.background = 'var(--accent-emerald-soft)';
      box.style.borderColor = 'var(--accent-emerald)';
      box.style.color = 'var(--ink-primary)';
    } else if (type === 'bad') {
      box.style.background = 'var(--accent-coral-soft)';
      box.style.borderColor = 'var(--accent-coral)';
      box.style.color = 'var(--ink-primary)';
    } else {
      box.style.background = 'var(--accent-amber-soft)';
      box.style.borderColor = 'var(--accent-amber)';
      box.style.color = 'var(--ink-primary)';
    }
    box.innerHTML = htmlContent;
  }

  const LESSON_HINTS = {
    'cell-map': 'Explore os cinco conceitos: membrana, citoplasma, citosol, citoesqueleto e núcleo. O núcleo abriga a maior parte do DNA.',
    'cell-regions': 'Citosol é a parte fluida; citoplasma é toda a região fora do núcleo; citoesqueleto é uma rede estrutural.',
    'cell-nucleus': 'O caminho geral apresentado é: núcleo → poros nucleares → citoplasma e ribossomos.',
    'cell-organelles': 'Mitocôndria: ATP. Ribossomos: proteínas. REL: lipídios. Golgi: modificação e encaminhamento.',
    'cell-review': 'Retome a função da membrana, a localização do DNA e as funções de Golgi e citosol.',
    'mol-intro': 'A informação genética está registrada na sequência de nucleotídeos do material genético.',
    'gene-genome': 'Gene é uma unidade; genoma é o conjunto completo do material genético.',
    'dna-regions': 'Nem todo DNA codifica proteínas, mas regiões não codificantes podem ter funções regulatórias, estruturais ou outras.',
    'gene-expression': 'A expressão gênica utiliza informação de um gene para produzir RNA ou proteína.',
    'nucleotide': 'Lembre-se dos três componentes: fosfato, açúcar e base nitrogenada.',
    'dna-structure': 'Substitua A por T, T por A, C por G e G por C, seguindo a ordem apresentada (5′ — ATGCCA — 3′ → 3′ — TACGGT — 5′).',
    'rna-structure': 'mRNA: mensageiro. tRNA: transportador de aminoácidos. rRNA: componente dos ribossomos. RNAs regulatórios: regulação.',
    'dna-rna-compare': 'DNA: desoxirribose, timina e dupla fita. RNA: ribose, uracila e geralmente fita simples.'
  };

  function handleShowHint() {
    const hints = LESSON_HINTS;
    const act = LESSONS[state.current].activity;
    showActivityFeedback('hint', `<div class="font-extrabold text-xs uppercase tracking-wider mb-1" style="color: var(--accent-amber);">💡 Pista de Investigação</div><div>${LESSONS[state.current].hint || hints[act] || 'Revise o conteúdo desta aula.'}</div>`);
  }

  function handleVerifyActivity() {
    const lesson = LESSONS[state.current];
    const act = lesson.activity;
    const ans = activityState.answers;
    let ok = false;
    let msg = '';

    if (lesson.quiz) {
      ok = lesson.quiz.every(q => ans[q.id] === q.ans);
      msg = ok ? lesson.okMsg : lesson.badMsg;
    } else switch (act) {
      case 'cell-map':
        if (lesson.moduleIndex === 1 && state.view === 'study') {
          ok = ans.m1a1_membrane === 'C' && ans.m1a1_nucleus === 'A' && ans.m1a1_cytoplasm === 'E' && ans.m1a1_mito === 'B' && ans.m1a1_golgi === 'D';
          msg = ok
            ? 'Excelente! Você relacionou corretamente todas as estruturas da célula eucarionte às suas funções.'
            : 'Alguma ligação entre a Coluna A e a Coluna B não corresponde. Revise o papel de cada estrutura no diagrama acima.';
        } else {
          ok = ans['cell-q'] === 'nucleus' && ans.cm2 === 'membrane' && ans.cm3 === 'mito' && ans.cm4 === 'golgi';
          msg = ok
            ? 'Você identificou as estruturas e a organização geral da célula eucarionte corretamente.'
            : 'Revise as funções gerais de membrana, núcleo, mitocôndrias e complexo de Golgi.';
        }
        break;
      case 'cell-regions':
        ok = ans.cr1 === 'cytosol' && ans.cr2 === 'cytoplasm' && ans.cr3 === 'cytoskeleton' && (state.view !== 'study' || ans.cr4 === 'membrane');
        msg = ok
          ? 'Muito bem! Você diferenciou membrana, citosol, citoplasma e citoesqueleto.'
          : 'Revise a diferença entre o espaço celular fora do núcleo, sua porção fluida, a rede estrutural e a membrana.';
        break;
      case 'cell-nucleus':
        ok = ans.cn1 === 'nucleus' && ans.cn2 === 'pores' && ans.cn3 === 'cytoplasm' && ans.cn4 === 'mit';
        msg = ok
          ? 'Correto! Você reconheceu o percurso do mRNA e que mitocôndrias também possuem DNA próprio.'
          : 'Revise a sequência de compartimentos (núcleo → poros nucleares → citoplasma) e lembre-se de que mitocôndrias também possuem DNA.';
        break;
      case 'cell-organelles':
        if (lesson.moduleIndex === 1 && state.view === 'study') {
          ok = ans.m1a4_mito === 'C' && ans.m1a4_ribosome === 'E' && ans.m1a4_rer === 'D' && ans.m1a4_rel === 'A' && ans.m1a4_golgi === 'B' && ans.or5 === 'lis';
          msg = ok
            ? 'Associações perfeitas! Você dominou a divisão de tarefas entre as organelas, incluindo a degradação por lisossomos.'
            : 'Alguma organela foi ligada à função trocada. Consulte a tabela comparativa da aula e confira também o papel do lisossomo.';
        } else {
          ok = ans.co1 === 'mito' && ans.co2 === 'ribosome' && ans.co3 === 'rel' && ans.co4 === 'golgi';
          msg = ok
            ? 'Associações corretas! Você reconheceu as funções das principais organelas.'
            : 'Revise a função de cada organela na tabela da aula e tente novamente.';
        }
        break;
      case 'cell-review':
        ok = ans.cv1 === 'membrane' && ans.cv2 === 'nucleus' && ans.cv3 === 'golgi' && ans.cv4 === 'no';
        msg = ok
          ? 'Diagnóstico correto! Você integrou os conceitos do Módulo 1.'
          : 'Há conceitos a revisar. Confira a função da membrana, o papel do núcleo, do complexo de Golgi e a definição de citosol.';
        break;
      case 'mol-intro':
        ok = ans.single === 'B' && ans.mi2 === 'bioinfo' && ans.mi3 === 'sequence';
        msg = ok
          ? 'Correto! Você identificou a informação genética e o campo que estuda seu armazenamento e uso.'
          : 'Revise a definição de informação genética, o objeto da Biologia Molecular e onde a informação está registrada.';
        break;
      case 'gene-genome':
        ok = ans.gg1 === 'gene' && ans.gg2 === 'genome' && ans.gg3 === 'both';
        msg = ok
          ? 'Correto! Gene é uma unidade de informação; genoma é o conjunto do material genético. Um gene pode originar RNA funcional ou RNA utilizado na produção de proteína.'
          : 'Confira a diferença entre gene e genoma e os possíveis produtos de um gene.';
        break;
      case 'dna-regions':
        ok = activityState.explored.size === 3 && ans.dr1 === 'yes' && ans.dr2 === 'no' && ans.dr3 === 'a' && ans.dr4 === 'in';
        msg = ok
          ? 'Correto! Regiões não codificantes podem exercer funções regulatórias e estruturais, e o splicing remove íntrons do RNA inicial.'
          : 'Explore os três blocos do mapa de DNA, reveja as funções das regiões não codificantes e lembre-se de que o splicing remove íntrons.';
        break;
      case 'gene-expression':
        ok = ans.ge1 === 'rna' && ans.ge2 === 'rna-protein' && ans.ge3 === 'a';
        msg = ok
          ? 'Correto! A expressão gênica pode gerar RNA funcional ou RNA utilizado para produzir proteína, conforme as necessidades celulares.'
          : 'Revise os possíveis produtos da expressão gênica e sua importância para a adaptação celular.';
        break;
      case 'nucleotide':
        ok = activityState.explored.size === 3 && ans.nu1 === 'all' && ans.nu2 === 'deoxy' && ans.nu3 === 's' && ans.nu4 === 'sb';
        msg = ok
          ? 'Correto! Nucleotídeos possuem fosfato, açúcar e base; DNA e RNA diferem no açúcar e em uma base, e sem o fosfato restam açúcar e base.'
          : 'Explore os três componentes, confira o açúcar do DNA, a diferença entre nucleotídeos de DNA e RNA e o que resta sem o fosfato.';
        break;
      case 'dna-structure': {
        const normalizedSeq = (ans.dnaSeq || '').toUpperCase().replace(/\s/g, '');
        ok = normalizedSeq === 'TACGGT' && ans['dna-direction'] === 'anti' && ans['ds-cg'] === 'G' && ans['ds-rev'] === 'rev' && ans['ds-semi'] === 'oldnew';
        msg = ok
          ? 'Correto! Você aplicou o pareamento A–T/C–G, a orientação antiparalela, o reverso complementar e a replicação semiconservativa.'
          : 'Confira o pareamento A–T e C–G, a orientação antiparalela, o reverso complementar e a replicação semiconservativa.';
        break;
      }
      case 'rna-structure':
        ok = ans.rna1 === 'mrna' && ans.rna2 === 'trna' && ans.rna3 === 'rrna' && ans.rna4 === 'reg';
        msg = ok
          ? 'Muito bem! Você relacionou os quatro grupos de RNA às suas funções.'
          : 'Revise as funções específicas de mRNA, tRNA, rRNA e RNAs regulatórios.';
        break;
      case 'dna-rna-compare':
        ok = ans.dc1 === 'dna' && ans.dc2 === 'rna' && ans.dc3 === 'dna' && ans.dc4 === 'rna' && ans.dc5 === 'rna' && ans.dc6 === 'dna';
        msg = ok
          ? 'Excelente! Você reconheceu as diferenças de composição, estrutura e função entre DNA e RNA.'
          : 'Revise açúcar (desoxirribose vs. ribose), bases (T vs. U), estrutura mais comum e função principal de cada molécula.';
        break;
    }

    if (state.view !== 'study') return;
    if (ok) {
      // No Módulo 1 em modo Aula ('study'), concluir o exercício de fixação opcional convida para o Laboratório da mesma aula.
      if (state.view === 'study') {
        persistActivity();
        recordStudy();
        playSuccessTone();
        showActivityFeedback('good', `
          <div class="flex items-start gap-3">
            <div class="w-8 h-8 rounded-xl bg-emerald-500 text-white flex items-center justify-center font-extrabold shrink-0">✓</div>
            <div>
              <div class="font-extrabold text-sm" style="color: var(--accent-emerald);">
                Fixação concluída! Você está pronto para a prática
              </div>
              <div class="mt-1">${msg}</div>
              <button type="button" data-start-lab="${state.current}" class="btn-tactile btn-primary text-xs py-2 px-4 mt-3">🔬 Avançar para o Laboratório ${String(state.current + 1).padStart(2, '0')} →</button>
            </div>
          </div>
        `);
        return;
      }

    } else {
      showActivityFeedback('bad', `
        <div class="flex items-start gap-3">
          <div class="w-8 h-8 rounded-xl bg-rose-500 text-white flex items-center justify-center font-extrabold shrink-0">!</div>
          <div>
            <div class="font-extrabold text-sm" style="color: var(--accent-coral);">Ainda não está completo ou há alguma associação incorreta</div>
            <div class="mt-1">${msg}</div>
          </div>
        </div>
      `);
    }
  }

  /* ========================================================================
     MODAIS DE CONQUISTAS E ZERAR PROGRESSO
     ======================================================================== */
  function openAwardsModal() {
    const rank = getCurrentRank();
    const modal = $('#modal-awards');
    const body = $('#modal-awards-body');

    body.innerHTML = `
      <div class="rounded-2xl border p-4 mb-5 flex items-center gap-4" style="background: var(--bg-surface-alt); border-color: var(--border-strong);">
        <div class="w-14 h-14 rounded-2xl flex items-center justify-center text-3xl shrink-0" style="background: var(--accent-emerald-soft);">
          ${rank.icon}
        </div>
        <div>
          <div class="text-[11px] font-extrabold uppercase tracking-wider" style="color: var(--accent-emerald);">Patente Atual</div>
          <div class="text-lg font-extrabold" style="color: var(--ink-primary);">${rank.title}</div>
          <div class="text-xs" style="color: var(--ink-secondary);">${state.xp} XP acumulados · ${state.completed.length}/${LESSONS.length} missões · 🔥 ${state.streak} dia(s)</div>
        </div>
      </div>

      <div class="text-xs font-extrabold uppercase tracking-wider mb-3" style="color: var(--ink-muted);">Conquistas &amp; Medalhas</div>
      <div class="space-y-2.5">
        ${BADGES.map(b => {
          const unlocked = b.check(state);
          return `
            <div class="flex items-center gap-3.5 p-3.5 rounded-2xl border" style="background: ${unlocked ? 'var(--accent-emerald-soft)' : 'var(--bg-surface-alt)'}; border-color: ${unlocked ? 'var(--accent-emerald)' : 'var(--border-color)'}; opacity: ${unlocked ? '1' : '0.6'};">
              <div class="w-11 h-11 rounded-xl flex items-center justify-center text-2xl shrink-0" style="background: var(--bg-surface);">${unlocked ? b.icon : '🔒'}</div>
              <div class="min-w-0 flex-1">
                <div class="text-sm font-extrabold" style="color: var(--ink-primary);">${b.title}</div>
                <div class="text-xs" style="color: var(--ink-secondary);">${b.desc}</div>
              </div>
              <span class="text-[11px] font-extrabold px-2.5 py-1 rounded-full shrink-0" style="background: var(--bg-surface); color: ${unlocked ? 'var(--accent-emerald)' : 'var(--ink-muted)'};">
                ${unlocked ? 'Conquistada' : 'Bloqueada'}
              </span>
            </div>
          `;
        }).join('')}
      </div>
    `;

    modal.classList.remove('hidden');
    modal.classList.add('flex');
  }

  function closeAwardsModal() {
    const modal = $('#modal-awards');
    modal.classList.add('hidden');
    modal.classList.remove('flex');
  }

  function openResetModal() {
    const modal = $('#modal-reset');
    modal.classList.remove('hidden');
    modal.classList.add('flex');
  }

  function closeResetModal() {
    const modal = $('#modal-reset');
    modal.classList.add('hidden');
    modal.classList.remove('flex');
  }

  function openMobileDrawer() {
    $('#mobile-backdrop').classList.remove('hidden');
    $('#mobile-drawer').classList.remove('-translate-x-full');
  }

  function closeMobileDrawer() {
    $('#mobile-backdrop').classList.add('hidden');
    $('#mobile-drawer').classList.add('-translate-x-full');
  }


  /* ========================================================================
     MINIGAME DAS MISSÕES (ESTILO BRILLIANT + DUOLINGO)
     ======================================================================== */
  // Módulo 1: completa cada pergunta dos laboratórios com alternativas extras (total de 5 por pergunta)
  const MOD1_EXTRA_OPTS = {
    'mol-intro': [
      ['D|Somente a quantidade de DNA presente na célula', 'E|A temperatura e o pH em que a célula vive'],
      ['embryology|Embriologia', 'anatomy|Anatomia comparada'],
      ['cell-size|Apenas no tamanho do núcleo', 'temp|Na temperatura do citoplasma']
    ],
    'gene-genome': [
      ['chrom|Cromossomo', 'nucleotide|Nucleotídeo isolado', 'protein|Proteína'],
      ['chrom|Cromossomo', 'proteome|Conjunto de proteínas da célula', 'genes-only|Somente o conjunto dos genes que codificam proteínas'],
      ['lipid|Lipídios e carboidratos prontos', 'nothing|Nenhum produto; genes apenas guardam informação sem uso']
    ],
    'dna-regions': [
      ['!yes|Sim; regiões reguladoras influenciam quando e quanto um gene é usado', '!no|Não; só regiões codificantes participam da regulação', 'n2|Não; elas são apenas sobras evolutivas sem função', 'y2|Sim; mas só quando são traduzidas em proteína', 'y3|Sim; porque produzem ATP para o gene'],
      ['!no|Não; ausência de codificação proteica não significa ausência de função', '!yes|Sim; se não gera proteína, não tem função', 'n2|Não; mas só é útil se for transcrito em mRNA', 'y2|Sim; é DNA que a célula descarta ao se dividir', 'y3|Sim; é um erro de cópia acumulado'],
      ['d|Somente armazenar aminoácidos para o ribossomo', 'e|Exclusivamente codificar mRNA']
    ],
    'gene-expression': [
      ['!rna|RNA funcional, que atua sem ser traduzido', '!protein|Proteína produzida diretamente a partir do DNA', 'mrna|mRNA que será traduzido obrigatoriamente', 'dna2|Uma cópia do gene em outro cromossomo', 'lipid|Um lipídio de membrana'],
      ['!rna-protein|Expressão gênica que leva à produção de proteína', '!no|Ausência de expressão gênica', 'dup|Duplicação do DNA', 'mut|Mutação no gene', 'repl|Replicação do genoma completo'],
      ['d|Garante que a célula copie o DNA a cada segundo', 'e|Impede que genes sejam usados fora do núcleo']
    ],
    'cell-regions': [
      ['nucleoplasm|Nucleoplasma', 'organelle|Organela membranosa'],
      ['nucleoplasm|Nucleoplasma', 'cytoskeleton|Citoesqueleto'],
      ['membrane|Membrana plasmática', 'pores|Poros nucleares'],
      ['y2|Sim; é o mesmo que o núcleo celular', 'n2|Não; é o nome da membrana que reveste a célula', 'y3|Sim; é a organela que produz ATP']
    ],
    'cell-nucleus': [
      ['mito|Mitocôndria', 'membrane|Membrana plasmática'],
      ['golgi|Complexo de Golgi', 'cytoskeleton|Citoesqueleto'],
      ['golgi|Complexo de Golgi', 'mito|Mitocôndria']
    ],
    'cell-organelles': [
      ['ribosome|Ribossomo', 'rer|Retículo endoplasmático rugoso'],
      ['golgi|Complexo de Golgi', 'membrane|Membrana plasmática'],
      ['mito|Mitocôndria', 'ribosome|Ribossomo'],
      ['membrane|Membrana plasmática', 'cytoskeleton|Citoesqueleto']
    ],
    'cell-review': [
      ['nucleus|Núcleo', 'mito|Mitocôndria'],
      ['mito|Mitocôndria', 'membrane|Membrana plasmática'],
      ['ribosome|Ribossomo', 'cytoskeleton|Citoesqueleto'],
      ['y2|Sim; é a organela que contém o DNA', 'n2|Não; é um tipo de membrana interna', 'y3|Sim; é uma organela produtora de ATP']
    ],
    // Módulo 3: alternativas extras para evitar questões de 2 opções (chute de 50%).
    'nucleotide': [
      ['lipid|Fosfato + lipídio + base nitrogenada', 'aa|Açúcar + aminoácido + fosfato'],
      ['glucose|Glicose', 'fructose|Frutose']
    ],
    'dna-structure': [
      ['perpendicular|Perpendicular', 'discontinuous|Descontínua'],
      ['U|Uracila (U)', 'none|Nenhuma base nitrogenada'],
      ['TAGGGT|TAGGGT', 'TACGGG|TACGGG']
    ],
    'rna-structure': [
      ['dna|DNA', 'reg|RNAs regulatórios'],
      ['dna|DNA', 'reg|RNAs regulatórios'],
      ['dna|DNA', 'reg|RNAs regulatórios'],
      ['trna|tRNA', 'dna|DNA']
    ],
    'dna-rna-compare': [
      ['both|Ambas as moléculas', 'neither|Nenhuma das duas'],
      ['both|Ambas as moléculas', 'neither|Nenhuma das duas'],
      ['both|Ambas as moléculas', 'neither|Nenhuma das duas'],
      ['both|Ambas as moléculas', 'neither|Nenhuma das duas'],
      ['both|Ambas as moléculas', 'neither|Nenhuma das duas'],
      ['both|Ambas as moléculas', 'neither|Nenhuma das duas']
    ]
  };
  function mod1PadOptions(id) {
    const extras = MOD1_EXTRA_OPTS[id];
    const g = GAME_QS[id];
    if (!extras || !g || g.padded) return;
    g.padded = true;
    g.qs.forEach((q, i) => {
      const have = new Set(q.opts.map(o => o.split('|')[0]));
      (extras[i] || []).forEach(o => {
        if (o[0] === '!') { const v = o.slice(1).split('|')[0], k = q.opts.findIndex(x => x.split('|')[0] === v); if (k >= 0) q.opts[k] = o.slice(1); return; }
        if (q.opts.length < 5 && !have.has(o.split('|')[0])) { q.opts.push(o); have.add(o.split('|')[0]); }
      });
    });
  }

  const GAME_QS = {
    'cell-intro': {
      desc: 'Observe a célula e clique, na própria figura, na estrutura que responde a cada pergunta antes que o tempo acabe.',
      figure: true,
      gate: null,
      hint: 'O núcleo guarda a maior parte do DNA; a membrana delimita a célula; mitocôndrias geram ATP e o Golgi encaminha moléculas.',
      okMsg: 'Você dominou os compartimentos principais da célula eucarionte.',
      qs: [
        { q: 'Onde está armazenada a maior parte do DNA da célula eucarionte?', opts: ['nucleus|Núcleo celular', 'cytoplasm|Citoplasma', 'membrane|Membrana plasmática'], ans: 'nucleus', rule: 'O núcleo delimitado por envoltório abriga a maior parte do DNA nas células eucariontes.' },
        { q: 'Qual estrutura delimita a célula e controla as trocas com o meio?', opts: ['membrane|Membrana plasmática', 'golgi|Complexo de Golgi', 'mito|Mitocôndria'], ans: 'membrane', rule: 'A membrana plasmática é a fronteira seletiva entre o interior celular e o ambiente externo.' },
        { q: 'Quais organelas participam da respiração celular e da produção de ATP?', opts: ['mito|Mitocôndrias', 'nucleus|Núcleo', 'cytoplasm|Citosol'], ans: 'mito', rule: 'As mitocôndrias produzem ATP na respiração celular para fornecer energia imediata.' },
        { q: 'Qual estrutura modifica, organiza e encaminha proteínas e lipídios?', opts: ['golgi|Complexo de Golgi', 'membrane|Membrana plasmática', 'mito|Mitocôndria'], ans: 'golgi', rule: 'O complexo de Golgi recebe materiais do retículo endoplasmático, processa-os e os endereça.' },
        { q: 'Qual região reúne o citosol, as organelas e o citoesqueleto entre a membrana plasmática e o núcleo?', opts: ['cytoplasm|Citoplasma', 'nucleus|Núcleo celular', 'membrane|Membrana plasmática'], ans: 'cytoplasm', rule: 'O citoplasma engloba tudo o que está dentro da membrana plasmática e fora do núcleo.' }
      ]
    },
    'cell-regions': {
      desc: 'Não confunda espaço interno, porção fluida e rede estrutural. Arremesse ou estoure a resposta certa!',
      gate: null,
      hint: 'Citosol = porção fluida; citoplasma = toda a região fora do núcleo; citoesqueleto = rede proteica estrutural.',
      okMsg: 'Muito bem! Você diferenciou citosol, citoplasma e citoesqueleto sem hesitar.',
      qs: [
        { q: 'Porção fluida do citoplasma, formada principalmente por água e substâncias dissolvidas, onde ocorre a glicólise:', opts: ['cytosol|Citosol', 'cytoplasm|Citoplasma', 'cytoskeleton|Citoesqueleto'], ans: 'cytosol', rule: 'O citosol é o meio fluido do citoplasma onde ocorrem reações metabólicas como a glicólise.' },
        { q: 'Todo o conteúdo celular localizado entre a membrana plasmática e o núcleo:', opts: ['cytoplasm|Citoplasma', 'cytosol|Citosol', 'membrane|Membrana plasmática'], ans: 'cytoplasm', rule: 'O citoplasma engloba o citosol, as organelas e o citoesqueleto fora do núcleo.' },
        { q: 'Rede de estruturas proteicas que dá sustentação e movimenta materiais na célula:', opts: ['cytoskeleton|Citoesqueleto', 'cytosol|Citosol', 'cytoplasm|Citoplasma'], ans: 'cytoskeleton', rule: 'O citoesqueleto é a rede proteica responsável pela forma celular e pelo transporte interno.' },
        { q: 'O citosol pode ser classificado como uma organela independente?', opts: ['no|Não; é a porção fluida do citoplasma', 'yes|Sim; é uma organela membranosa'], ans: 'no', rule: 'Citosol é a fase fluida do citoplasma, não uma organela delimitada.' }
      ]
    },
    'cell-nucleus': {
      desc: 'Reconstrua o percurso espacial do RNA mensageiro do núcleo até os ribossomos e reconheça organelas com DNA próprio.',
      gate: null,
      hint: 'O percurso geral é: núcleo (onde o RNA é produzido) → poros nucleares → citoplasma (onde ficam os ribossomos). Além do núcleo, mitocôndrias também possuem DNA próprio.',
      okMsg: 'Correto! Você reconstruiu o trajeto do mRNA e identificou outra organela com DNA próprio.',
      qs: [
        { q: 'Etapa 1: Onde o DNA nuclear é utilizado para produzir RNA?', opts: ['nucleus|Núcleo', 'cytoplasm|Citoplasma', 'golgi|Complexo de Golgi'], ans: 'nucleus', rule: 'Genes nucleares são transcritos em RNA no interior do núcleo.' },
        { q: 'Etapa 2: Por quais estruturas do envoltório nuclear o mRNA sai do núcleo?', opts: ['pores|Poros nucleares', 'membrane|Membrana plasmática', 'mito|Mitocôndrias'], ans: 'pores', rule: 'Os poros nucleares regulam a passagem de moléculas entre núcleo e citoplasma.' },
        { q: 'Etapa 3: Onde o mRNA encontra ribossomos para a produção de proteínas?', opts: ['cytoplasm|Citoplasma', 'nucleus|Núcleo', 'pores|Envoltório nuclear'], ans: 'cytoplasm', rule: 'No citoplasma, os ribossomos utilizam a informação do mRNA para sintetizar proteínas.' }
      ]
    },
    'cell-organelles': {
      desc: 'Atenda às 5 solicitações da central conectando cada tarefa celular à organela correta.',
      gate: null,
      hint: 'Mitocôndria: ATP. Ribossomos: proteínas. REL: lipídios. Golgi: modificação e encaminhamento. Lisossomo: degradação de materiais.',
      okMsg: 'Associações corretas! Você domina a divisão de tarefas das organelas, incluindo a degradação por lisossomos.',
      qs: [
        { q: 'Solicitação 1: Fornecer ATP por meio da respiração celular.', opts: ['mito|Mitocôndria', 'golgi|Complexo de Golgi', 'rel|Retículo endoplasmático liso'], ans: 'mito', rule: 'A mitocôndria produz ATP na respiração celular.' },
        { q: 'Solicitação 2: Realizar a síntese de proteínas.', opts: ['ribosome|Ribossomo', 'rel|Retículo endoplasmático liso', 'mito|Mitocôndria'], ans: 'ribosome', rule: 'Ribossomos livres ou ligados ao RER sintetizam proteínas.' },
        { q: 'Solicitação 3: Produzir lipídios (sem ribossomos aderidos à superfície).', opts: ['rel|Retículo endoplasmático liso', 'rer|Retículo endoplasmático rugoso', 'golgi|Complexo de Golgi'], ans: 'rel', rule: 'O retículo endoplasmático liso (REL) atua na produção de lipídios.' },
        { q: 'Solicitação 4: Modificar, organizar e encaminhar proteínas e lipídios.', opts: ['golgi|Complexo de Golgi', 'ribosome|Ribossomo', 'mito|Mitocôndria'], ans: 'golgi', rule: 'O complexo de Golgi modifica e direciona proteínas e lipídios.' }
      ]
    },
    'cell-review': {
      desc: 'Valide as 4 conclusões do diagnóstico integrado do Módulo 1 contra o relógio.',
      gate: null,
      hint: 'Membrana controla trocas; núcleo guarda a maior parte do DNA; Golgi modifica/encaminha; citosol é fluido.',
      okMsg: 'Diagnóstico integrado concluído! Você fechou o Módulo 1 com precisão.',
      qs: [
        { q: '1. Qual estrutura controla as trocas seletivas entre a célula e o meio?', opts: ['membrane|Membrana plasmática', 'cytoskeleton|Citoesqueleto', 'ribosome|Ribossomo'], ans: 'membrane', rule: 'A membrana plasmática regula entradas e saídas da célula.' },
        { q: '2. Onde fica armazenada a maior parte do DNA da célula eucarionte?', opts: ['nucleus|Núcleo', 'golgi|Complexo de Golgi', 'rel|Retículo liso'], ans: 'nucleus', rule: 'A maior parte do DNA eucarionte está organizada em cromossomos no núcleo.' },
        { q: '3. Qual organela modifica e encaminha proteínas e lipídios?', opts: ['golgi|Complexo de Golgi', 'mito|Mitocôndria', 'nucleus|Núcleo'], ans: 'golgi', rule: 'O complexo de Golgi processa e encaminha substâncias vindas do retículo.' },
        { q: '4. O citosol é uma organela?', opts: ['no|Não; é a porção fluida do citoplasma', 'yes|Sim; é uma organela'], ans: 'no', rule: 'Citosol é a fração líquida do citoplasma, não uma organela.' }
      ]
    },
    'mol-intro': {
      desc: 'Classifique o objeto da Biologia Molecular e onde a informação genética está registrada.',
      gate: null,
      hint: 'A informação genética reside na sequência de nucleotídeos; a Biologia Molecular estuda como moléculas armazenam e usam essa informação.',
      okMsg: 'Correto! Você identificou o foco da Biologia Molecular e a natureza da informação genética.',
      qs: [
        { q: 'O que melhor define a informação genética?', opts: ['B|A informação registrada na sequência de nucleotídeos do material genético', 'A|O conjunto de reações químicas no citoplasma', 'C|Apenas as proteínas já produzidas'], ans: 'B', rule: 'A ordem dos nucleotídeos guarda as instruções utilizadas pela célula.' },
        { q: 'Qual área estuda como moléculas armazenam e utilizam informação para gerar moléculas funcionais?', opts: ['bioinfo|Biologia Molecular', 'ecology|Ecologia de populações', 'taxonomy|Taxonomia'], ans: 'bioinfo', rule: 'A Biologia Molecular investiga processos biológicos e informação genética em escala molecular.' },
        { q: 'Em qual forma a informação genética está registrada?', opts: ['sequence|Na sequência de nucleotídeos', 'shape|Somente no formato da célula', 'protein|Apenas nas proteínas prontas'], ans: 'sequence', rule: 'A informação depende da sequência em que os nucleotídeos aparecem.' }
      ]
    },
    'gene-genome': {
      desc: 'Separe unidade de informação de conjunto total do material genético no scanner de campo.',
      gate: null,
      hint: 'Gene = unidade de informação (gera RNA funcional ou mRNA para proteína). Genoma = todo o material genético.',
      okMsg: 'Perfeito! Você distinguiu gene, genoma e os possíveis produtos de um gene.',
      qs: [
        { q: 'Unidade de informação que pode originar um RNA funcional ou um RNA usado para produzir proteína:', opts: ['gene|Gene', 'genome|Genoma'], ans: 'gene', rule: 'Um gene é uma unidade funcional de informação registrada no material genético.' },
        { q: 'Conjunto completo do material genético de um organismo:', opts: ['genome|Genoma', 'gene|Gene'], ans: 'genome', rule: 'O genoma reúne genes e também regiões não codificantes.' },
        { q: 'Quais são os possíveis produtos da expressão de um gene?', opts: ['both|RNA funcional ou RNA utilizado na produção de proteína', 'rna|Somente proteínas', 'dna|Sempre uma nova molécula de DNA'], ans: 'both', rule: 'Nem todo gene vira proteína: muitos originam RNAs funcionais.' }
      ]
    },
    'dna-regions': {
      desc: 'Explore os 3 blocos do mapa de DNA para liberar o minigame sobre regiões que não codificam proteínas.',
      gate: 'explore3',
      hint: 'Regiões não codificantes participam da regulação gênica, organização cromossômica e outras funções.',
      okMsg: 'Correto! Nem todo DNA codifica proteínas, mas regiões não codificantes exercem papéis essenciais.',
      qs: [
        { q: 'Uma região não codificante pode participar da regulação da atividade gênica?', opts: ['yes|Sim', 'no|Não'], ans: 'yes', rule: 'Regiões reguladoras influenciam quando, onde e quanto um gene é utilizado.' },
        { q: 'Todo DNA que não codifica proteínas é necessariamente inútil?', opts: ['no|Não', 'yes|Sim'], ans: 'no', rule: 'Ausência de codificação proteica não significa ausência de função biológica.' },
        { q: 'Qual conjunto reúne funções possíveis de regiões do DNA?', opts: ['a|Regulação gênica, organização cromossômica e outras funções', 'b|Apenas produção de ATP', 'c|Somente formação de membrana'], ans: 'a', rule: 'O DNA inclui trechos codificantes, reguladores, estruturais e associados a RNAs funcionais.' }
      ]
    },
    'gene-expression': {
      desc: 'Analise como a célula ativa genes conforme suas necessidades para gerar produtos funcionais.',
      gate: null,
      hint: 'Expressão gênica = usar a informação de um gene para produzir RNA funcional ou proteína.',
      okMsg: 'Correto! Você compreendeu o significado biológico da expressão gênica.',
      qs: [
        { q: 'Um gene origina um RNA que exerce função própria sem ser traduzido. Qual é o produto?', opts: ['rna|RNA funcional', 'protein|Proteína diretamente'], ans: 'rna', rule: 'Diversos genes produzem RNAs funcionais que atuam sem tradução.' },
        { q: 'Um gene origina um mRNA que guiará a síntese de uma proteína. Isso representa:', opts: ['rna-protein|Expressão gênica que leva à produção de proteína', 'no|Ausência de expressão gênica'], ans: 'rna-protein', rule: 'Expressar um gene codificador resulta na produção de RNA e da proteína correspondente.' },
        { q: 'Qual afirmação resume a importância da expressão gênica?', opts: ['a|Permite que a célula utilize informações conforme suas necessidades', 'b|Faz todos os genes produzirem proteína juntos', 'c|Transforma todo o DNA em proteína'], ans: 'a', rule: 'A expressão varia segundo o tipo celular, desenvolvimento e ambiente.' }
      ]
    },
    'nucleotide': {
      desc: 'Explore os 3 componentes do nucleotídeo para liberar o minigame.',
      gate: 'explore3',
      hint: 'Nucleotídeo = fosfato + pentose + base nitrogenada. No DNA o açúcar é a desoxirribose.',
      okMsg: 'Correto! Você identificou os 3 componentes e o açúcar do DNA.',
      qs: [
        { q: 'Quais partes formam um nucleotídeo?', opts: ['all|Fosfato + açúcar + base nitrogenada', 'two|Açúcar + base nitrogenada', 'wrong|Fosfato + aminoácido + base'], ans: 'all', rule: 'Todo nucleotídeo é composto por grupo fosfato, pentose e base nitrogenada.' },
        { q: 'Qual açúcar está presente no DNA?', opts: ['deoxy|Desoxirribose', 'ribose|Ribose'], ans: 'deoxy', rule: 'O DNA contém desoxirribose; o RNA contém ribose.' }
      ]
    },
    'dna-structure': {
      desc: 'Monte a fita complementar correta no sintetizador (A–T e C–G) para liberar o minigame sobre a estrutura do DNA.',
      gate: 'dna',
      hint: 'Para 5′ — ATGCCA — 3′, o par complementar é TACGGT, e as duas cadeias são antiparalelas.',
      okMsg: 'Correto! Complementaridade (A–T, C–G) e fitas antiparalelas dominadas.',
      qs: [
        { q: 'Qual é a orientação da fita complementar em relação à fita molde?', opts: ['anti|Antiparalela', 'parallel|Paralela'], ans: 'anti', rule: 'As duas cadeias do DNA correm em direções opostas (5′→3′ e 3′→5′).' },
        { q: 'Qual base pareia especificamente com a Citosina (C) no DNA?', opts: ['G|Guanina (G)', 'T|Timina (T)', 'A|Adenina (A)'], ans: 'G', rule: 'Na dupla hélice, C pareia com G e A pareia com T.' },
        { q: 'Qual é o par complementar da sequência 5′ — ATGCCA — 3′?', opts: ['TACGGT|TACGGT', 'ATGGCA|ATGGCA', 'UACGGU|UACGGU'], ans: 'TACGGT', rule: 'A↔T, T↔A, G↔C, C↔G, C↔G, A↔T resulta em TACGGT.' }
      ]
    },
    'rna-structure': {
      desc: 'Identifique o papel de mRNA, tRNA, rRNA e RNAs regulatórios nas missões da central.',
      gate: null,
      hint: 'mRNA = mensageiro; tRNA = transportador de aminoácidos; rRNA = ribossomo; regulatórios = controle.',
      okMsg: 'Muito bem! Você associou cada classe de RNA à sua função.',
      qs: [
        { q: 'Leva a informação para produção de proteínas até os ribossomos:', opts: ['mrna|mRNA (RNA mensageiro)', 'trna|tRNA (RNA transportador)', 'rrna|rRNA (RNA ribossômico)'], ans: 'mrna', rule: 'O mRNA atua como intermediário levando a mensagem até os ribossomos.' },
        { q: 'Transporta aminoácidos e reconhece códons do mRNA durante a tradução:', opts: ['trna|tRNA (RNA transportador)', 'mrna|mRNA', 'rrna|rRNA'], ans: 'trna', rule: 'O tRNA conecta cada códon ao aminoácido correspondente.' },
        { q: 'É parte fundamental dos ribossomos e participa da ligação entre aminoácidos:', opts: ['rrna|rRNA (RNA ribossômico)', 'mrna|mRNA', 'trna|tRNA'], ans: 'rrna', rule: 'O rRNA compõe os ribossomos e catalisa etapas da síntese proteica.' },
        { q: 'Participa da regulação da expressão gênica e de outros processos celulares:', opts: ['reg|RNAs regulatórios', 'mrna|mRNA', 'rrna|rRNA'], ans: 'reg', rule: 'RNAs regulatórios controlam o uso da informação genética sem virar proteína.' }
      ]
    },
    'dna-rna-compare': {
      desc: 'Classifique cada evidência como DNA ou RNA e interprete substituições e deleções como variações de sequência.',
      gate: null,
      hint: 'DNA: desoxirribose, timina e dupla fita. RNA: ribose, uracila e fita simples.',
      okMsg: 'Excelente! Você diferenciou DNA e RNA em todas as evidências.',
      qs: [
        { q: '1. Possui desoxirribose como açúcar:', opts: ['dna|🧬 DNA', 'rna|🧪 RNA'], ans: 'dna', rule: 'Desoxirribose é a pentose exclusiva do DNA.' },
        { q: '2. Utiliza uracila (U) no lugar da timina:', opts: ['rna|🧪 RNA', 'dna|🧬 DNA'], ans: 'rna', rule: 'O RNA substitui a timina (T) pela uracila (U).' },
        { q: '3. Estrutura mais comum formada por duas fitas em dupla hélice:', opts: ['dna|🧬 DNA', 'rna|🧪 RNA'], ans: 'dna', rule: 'O DNA apresenta tipicamente duas cadeias complementares em dupla hélice.' },
        { q: '4. Inclui moléculas que transportam aminoácidos até os ribossomos:', opts: ['rna|🧪 RNA', 'dna|🧬 DNA'], ans: 'rna', rule: 'O tRNA é um tipo de RNA que transporta aminoácidos.' },
        { q: '5. Apresenta ribose como açúcar:', opts: ['rna|🧪 RNA', 'dna|🧬 DNA'], ans: 'rna', rule: 'Ribose é a pentose presente no RNA.' },
        { q: '6. Função principal inclui armazenar a informação genética nas células:', opts: ['dna|🧬 DNA', 'rna|🧪 RNA'], ans: 'dna', rule: 'O DNA armazena a informação hereditária nos organismos celulares.' }
      ]
    }
  };

  LESSONS.forEach(l => {
    if (l.quiz) {
      l.gameDesc = 'Estoure a bolha certa, arraste ao scanner ou vença o duelo contra o relógio!';
      l.gameQs = l.quiz.map(q => ({
        q: q.q,
        opts: q.opts,
        ans: q.ans,
        rule: l.hint
      }));
    } else if (GAME_QS[l.id]) {
      l.gameDesc = GAME_QS[l.id].desc;
      l.gameFigure = !!GAME_QS[l.id].figure;
      mod1PadOptions(l.id);
      l.gameGate = GAME_QS[l.id].gate;
      l.hint = GAME_QS[l.id].hint;
      l.okMsg = GAME_QS[l.id].okMsg;
      l.gameQs = GAME_QS[l.id].qs;
    }
  });


  const V29_DISTRACTORS = {"seq-formats": [["FASTA de referência", "GFF3 de anotação", "VCF de variantes"], ["Base substituída por A durante a montagem", "Base que apresenta uma variante confirmada", "Posição retirada do alinhamento"], ["Relatório de cobertura apenas", "VCF de variantes", "FASTA de anotação"]], "seq-assembly": [["ACGTGTTA", "ACGTA", "CGTTA"], ["Montar somente a referência sem usar as leituras", "Alinhar os contigs entre si sem consultar a referência", "Comparar apenas o tamanho das leituras"], ["O tamanho total do consenso", "A sequência de referência", "A presença de todas as bases predominantes"]], "seq-compare": [["A proporção de colunas idênticas", "A porcentagem de bases G e C", "O número de leituras em cada posição"], ["Variante confirmada independentemente da qualidade", "Diferença necessariamente herdada", "Erro confirmado sem outras evidências"], ["Para normalizar automaticamente os nomes", "Para substituir os arquivos de entrada", "Para tornar desnecessária a avaliação de qualidade"]], "yeast-its": [["Porque seu tamanho é idêntico em todas as espécies", "Porque representa todas as regiões codificantes", "Porque o ITS não varia entre espécies"], ["Sim, se o alinhamento tiver lacunas", "Sim, se a consulta tiver 100 bases", "Sim, se a sequência vier de um banco de dados"], ["Ter o mesmo comprimento, ainda que de regiões distintas", "Ser da espécie esperada sem conferir a região", "Ter o mesmo formato, independentemente da identificação"]], "yeast-blast": [["A (30% de cobertura, 100% de identidade)", "A e B necessariamente têm a mesma evidência", "Nenhum resultado pode ser avaliado sem identidade de 100%"], ["A consulta inteira foi alinhada", "30% das bases alinhadas diferem", "Confirma a espécie independentemente do restante da sequência"], ["Usar apenas o menor identificador de acesso", "Considerar apenas a maior identidade, ignorando cobertura", "Juntar as referências em um único registro"]], "yeast-conclusion": [["BLASTn", "Sequenciamento ITS", "Alinhamento múltiplo de DNA"], ["Escolher a de maior cobertura mesmo quando as duas são equivalentes", "Relatar as duas como espécies confirmadas na amostra", "Escolher a espécie mais frequente na literatura"], ["Região do promotor de um gene arbitrário", "Qualquer trecho não anotado da referência", "A qualidade Phred das bases"]], "zika-curation": [["Data de depósito no banco", "Data de publicação do artigo", "Data de download"], ["Altera somente o nome do registro", "Melhora necessariamente a precisão", "Não altera a análise quando o modelo usa as datas"], ["Sim, se estiver na região codificante", "Sim, se aparecer em duas sequências", "Sim, quando a cobertura da consulta for 100%"]], "zika-tree": [["Sim, quando as pontas são próximas", "Sim, se a árvore tiver datas", "Sim, se a identidade for 100%"], ["Uma data de coleta para cada amostra", "A data exata do primeiro caso", "Uma classificação de qualidade Phred"], ["Maior precisão", "Maior cobertura de sequenciamento", "Maior número de amostras naquele nó"]], "zika-2016": [["Maio de 2015, na confirmação dos casos", "Dezembro de 2016, após o estudo", "Janeiro de 2015, como data exata"], ["Como data de depósito dos genomas", "Como intervalo entre os primeiros casos confirmados", "Como duração comprovada de toda a epidemia"], ["Confirmar sempre a estimativa sem mudança", "Substituir as datas de coleta por datas de depósito", "Eliminar a necessidade de modelos temporais"]], "data-search": [["FASTA de referência", "GFF3 de anotação", "VCF de variantes"], ["Para usar somente a espécie mais frequente", "Para considerar os registros como uma única linhagem", "Para aumentar artificialmente a identidade"], ["Um arquivo de leituras brutas", "Um conjunto de árvores filogenéticas", "Um formato de anotação de coordenadas"]], "data-gene-protein": [["Gelsolina humana", "Todas as cadeias de 1YAG são actina de levedura", "Nenhuma cadeia, pois 1YAG é um FASTQ"], ["Porque ambos são proteínas", "Porque ambos representam o mesmo gene", "Porque ambos contêm as mesmas coordenadas"], ["Ter a mesma espécie, mesmo com montagens distintas", "Ter o mesmo nome de arquivo", "Ter o mesmo número de registros"]], "data-zika-reads": [["Sim, desde que o identificador sem versão seja igual", "Sim, se a data de acesso for igual", "Sim, se os arquivos estiverem em FASTA"], ["2015-01-01 como data de coleta exata", "A data de publicação do artigo", "O mês do primeiro caso no país"], ["FASTA do consenso", "GFF3 da referência", "Tabela de metadados sem leituras"]], "data-exercise": [["BioProject", "SRA Run", "Taxonomy"], ["FASTA da sequência", "FASTQ das leituras", "VCF de variantes"], ["Um genoma de outra montagem da mesma espécie", "Somente o FASTA da proteína", "Uma árvore filogenética sem coordenadas"]], "tools-map": [["FASTA de referência", "GFF3", "VCF sem informação das leituras"], ["Q40, erro de 1 em 10.000", "Q35, erro de cerca de 0,03%", "Q3, erro de aproximadamente 50%"], ["FastQC", "MAFFT", "SPAdes"]], "tools-reads": [["FastQC", "BLASTn", "MAFFT"], ["Mapear contra uma referência muito distante sem avaliar o resultado", "Gerar um VCF sem referência", "Usar FastQC para montar contigs"], ["Função biológica confirmada", "Toda diferença é necessariamente um erro", "A alteração ocorre em todas as células da amostra"]], "tools-compare": [["Uma árvore datada", "Um relatório de qualidade", "Um arquivo de variantes"], ["Somente o resultado do BLAST", "Somente a data de depósito", "Somente uma tabela de identidade"], ["Sim, se houver qualquer alinhamento", "Sim, se a cobertura for baixa", "Sim, se o nome da proteína coincidir"]], "libs-intro": [["Biblioteca é sempre executada apenas pelo terminal", "Ferramenta e biblioteca são necessariamente interfaces gráficas", "Biblioteca é um formato de dados"], ["pysam", "PairwiseAligner", "FastQC"], ["SeqIO do Biopython", "MAFFT", "pandas como leitor específico de BAM"]], "libs-script": [["250 bases a partir do início", "99 bases entre as posições 151 e 249", "100 bases das posições 150 a 249 em contagem iniciada em 1"], ["Para forçar o alinhamento de ponta a ponta", "Para descartar toda diferença", "Para selecionar a referência mais longa"], ["O N é automaticamente trocado por A", "O N é sempre ignorado no cálculo", "O programa converte N em uma lacuna"]], "libs-results": [["Porque qualquer ITS identifica a espécie de forma definitiva", "Porque o alinhamento local garante 100% de identidade", "Porque a referência tem exatamente 100 bases"], ["Confirma a espécie com 99% de certeza", "Prova que as espécies são iguais", "Significa que 99% do genoma inteiro é idêntico"], ["Alterar todos os parâmetros simultaneamente", "Alterar os dados e os parâmetros sem registrar", "Repetir apenas o resultado que tem maior identidade"]]};
  const V29_NEW = {"cell-nucleus": [["Qual organela pode possuir DNA próprio além do núcleo?", ["mit|Mitocôndria", "gol|Golgi", "rel|Retículo liso", "rib|Ribossomo"], "mit", "Mitocôndrias possuem genoma próprio."]], "cell-organelles": [["Uma célula precisa degradar material em compartimentos internos. Qual organela realiza essa função em células animais?", ["lis|Lisossomo", "gol|Golgi", "rib|Ribossomo", "mit|Mitocôndria"], "lis", "Lisossomos participam da degradação de materiais."]], "dna-regions": [["Durante o splicing, o que normalmente é removido?", ["in|Íntrons", "ex|Éxons", "pr|Promotores", "all|O gene inteiro"], "in", "Íntrons são removidos do RNA inicial."]], "gene-expression": [["Qual etapa produz RNA a partir de um molde de DNA?", ["tr|Transcrição", "tl|Tradução", "sp|Splicing", "rep|Replicação"], "tr", "A transcrição produz RNA a partir de DNA."], ["Na tabela genética padrão, o que UAA sinaliza durante a tradução?", ["stop|Parada", "start|Início", "ala|Alanina", "gly|Glicina"], "stop", "UAA é um códon de parada no código padrão."]], "nucleotide": [["Qual é a diferença entre nucleotídeos de DNA e RNA?", ["s|O açúcar e uma das bases típicas", "p|A ausência de fosfato no RNA", "b|O DNA não possui bases nitrogenadas", "c|O RNA não possui pentose"], "s", "DNA tem desoxirribose e timina; RNA tem ribose e uracila."], ["Se remover o grupo fosfato de um nucleotídeo, restam quais componentes?", ["sb|Açúcar e base nitrogenada", "pb|Fosfato e base", "ps|Fosfato e açúcar", "p|Somente fosfato"], "sb", "Açúcar e base formam um nucleosídeo."]], "dna-structure": [["Qual é o reverso complementar de 5′–ATGCCA–3′?", ["rev|5′–TGGCAT–3′", "comp|5′–TACGGT–3′", "same|5′–ATGCCA–3′", "reverse|5′–ACCGTA–3′"], "rev", "O reverso complementar é obtido por pareamento e inversão da ordem."], ["Na replicação semiconservativa, cada molécula resultante tem:", ["oldnew|Uma fita antiga e uma nova", "old|Duas fitas antigas", "new|Duas fitas novas", "rna|Uma fita de RNA e outra de DNA"], "oldnew", "Cada fita original serve de molde para uma nova fita."]], "dna-rna-compare": [["ACGT → AGT é exemplo de:", ["del|Deleção", "ins|Inserção", "sub|Substituição", "rep|Replicação"], "del", "A base C foi removida."]], "yeast-blast": [["Dois resultados têm cobertura e identidade semelhantes. Qual valor E indica maior significância estatística?", ["a|10⁻²⁰", "b|0,1", "c|1", "d|10"], "a", "Quanto menor o valor E, menor a quantidade esperada de correspondências semelhantes ao acaso."]]};
  const V29_PRACTICE = {"cell-intro": ["Uma célula de levedura possui núcleo, parede celular e não possui cloroplastos. Identifique o grupo.", "fungo", "Leveduras são fungos eucariontes.", ["Bactéria", "Fungo", "Planta", "Animal"]], "cell-regions": ["Qual região fluida recebe moléculas transportadas do núcleo?", "citosol", "Citosol é a porção fluida do citoplasma.", ["Citosol", "Membrana", "Citoesqueleto", "Parede celular"]], "cell-nucleus": ["Ordene o caminho do mRNA até a produção da proteína.", "Núcleo|Poros nucleares|Ribossomo", "O mRNA processado deixa o núcleo pelos poros e chega aos ribossomos.", ["Ribossomo", "Núcleo", "Poros nucleares"]], "cell-organelles": ["Ordene o caminho simplificado de uma proteína destinada à secreção.", "Ribossomo do RER|Golgi|Vesícula", "A proteína é produzida no RER, processada no Golgi e transportada por vesículas.", ["Golgi", "Vesícula", "Ribossomo do RER"]], "cell-review": ["Uma célula tem produção de ATP reduzida. Qual organela investigaria primeiro?", "mitocôndria", "Mitocôndrias participam da produção de ATP.", ["Golgi", "Mitocôndria", "Nucléolo", "Lisossomo"]], "mol-intro": ["Digite a sequência formada pelas bases adenina, citosina, guanina e timina.", "ACGT", "Sequências representam a ordem das bases."], "gene-genome": ["Ordene do menor segmento ao conjunto mais amplo.", "Nucleotídeo|Gene|Cromossomo|Genoma", "Um gene é um segmento de DNA; o genoma é o conjunto do material genético.", ["Genoma", "Gene", "Nucleotídeo", "Cromossomo"]], "dna-regions": ["Uma região do DNA é chamada de não codificante quando:", "não é traduzida em proteína", "Não codificante significa que a região não é traduzida em proteína; isso não implica ausência de função.", ["é traduzida em proteína", "não é traduzida em proteína", "é sempre descartada", "produz ATP"]], "gene-expression": ["Ordene o fluxo para um gene codificante eucarionte que passa por splicing.", "DNA|RNA inicial|mRNA maduro|Proteína", "Transcrição, processamento e tradução conectam essas etapas.", ["Proteína", "RNA inicial", "DNA", "mRNA maduro"]], "nucleotide": ["Monte um nucleotídeo escolhendo os três componentes na ordem solicitada: grupo químico, açúcar e base.", "Fosfato|Pentose|Base nitrogenada", "Esses são os três componentes de um nucleotídeo.", ["Base nitrogenada", "Pentose", "Fosfato"]], "dna-structure": ["Qual é o reverso complementar (5′ → 3′) de 5′–GATTAC–3′?", "GTAATC", "Primeiro complemente as bases e depois inverta a ordem."], "rna-structure": ["Transcreva a fita codificante 5′–ATGGCTTAA–3′ em mRNA 5′ → 3′.", "AUGGCUUAA", "O mRNA tem a mesma sequência da fita codificante, com U em vez de T."], "dna-rna-compare": ["ACGT → ACCT representa qual tipo de alteração?", "substituição", "Uma base G foi trocada por C.", ["Substituição", "Inserção", "Deleção", "Transcrição"]], "seq-formats": ["Ordene as quatro linhas de um FASTQ simplificado.", "@amostra|ACGT|+|IIII", "FASTQ: identificador, sequência, separador, qualidade.", ["IIII", "+", "@amostra", "ACGT"]], "seq-assembly": ["Una TTAC e ACGG usando a sobreposição AC. Digite o contig.", "TTACGG", "A região compartilhada AC é usada uma única vez."], "seq-compare": ["Uma consulta de 100 bases tem 80 bases alinhadas. Qual a cobertura em porcentagem? Digite apenas o número.", "80", "80 ÷ 100 × 100 = 80%."], "yeast-its": ["Ordene o fluxo simplificado de identificação por ITS.", "Sequenciar ITS|Comparar referências|Avaliar evidências", "O marcador é sequenciado, comparado e interpretado.", ["Avaliar evidências", "Comparar referências", "Sequenciar ITS"]], "yeast-blast": ["Uma consulta tem 100 bases, todas alinhadas, com 98 identidades. Digite a identidade em porcentagem.", "98", "98 colunas idênticas em 100 = 98%."], "yeast-conclusion": ["Dois resultados ITS igualmente bons não distinguem as espécies. Escolha o próximo passo.", "buscar outro marcador", "Uma evidência independente pode aumentar a resolução.", ["Buscar outro marcador", "Confirmar ambas as espécies", "Escolher a primeira", "Ignorar a cobertura"]], "zika-curation": ["A coleta ocorreu em 2016, depósito em 2018. Digite o ano a usar no relógio molecular.", "2016", "Use a data de coleta, não a de depósito."], "zika-tree": ["Árvore esquemática: ((A,B),C). Quais duas amostras compartilham um ancestral mais recente entre si?", "AB", "A e B formam o grupo mais próximo na árvore apresentada."], "zika-2016": ["Ordene cronologicamente os eventos (estimativa, confirmação, publicação).", "2013|2015|2016", "A introdução estimada precede a confirmação e a publicação do estudo.", ["2016", "2013", "2015"]], "data-search": ["Ordene o fluxo de recuperação de uma sequência.", "Definir pergunta|Buscar registros|Conferir versão|Baixar FASTA", "A pergunta orienta a busca; a versão identifica o registro recuperado.", ["Baixar FASTA", "Conferir versão", "Definir pergunta", "Buscar registros"]], "data-gene-protein": ["Selecione o formato necessário para localizar éxons em uma montagem.", "GFF3", "A anotação GFF3 descreve coordenadas de elementos genômicos.", ["FASTQ", "GFF3", "TSV de identidade", "VCF"]], "data-zika-reads": ["Qual banco do NCBI reúne as leituras brutas de sequenciamento?", "SRA", "O SRA armazena as leituras brutas; o FASTQ é o formato de exportação.", ["SRA", "RefSeq", "GFF3", "PDB"]], "data-exercise": ["Qual identificador agrupa um projeto inteiro e seus experimentos?", "BioProject", "BioProject reúne o projeto e seus dados associados.", ["BioSample", "BioProject", "RefSeq", "BLAST"]], "tools-map": ["Organize um fluxo para inspecionar e filtrar leituras e verificar o resultado.", "FASTQ bruto|FastQC inicial|fastp|FastQC final", "O FastQC inspeciona, o fastp filtra, e nova inspeção verifica o resultado.", ["FastQC final", "fastp", "FASTQ bruto", "FastQC inicial"]], "tools-reads": ["Ordene um fluxo simplificado para investigar variantes com referência.", "FASTQ filtrado|Mapeamento|BAM|Chamada de variantes|VCF", "Mapeamento gera alinhamentos; a chamada de variantes gera VCF.", ["VCF", "BAM", "FASTQ filtrado", "Chamada de variantes", "Mapeamento"]], "tools-compare": ["Ordene o fluxo para comparar várias sequências e inferir parentesco.", "FASTA|MAFFT|IQ-TREE", "O alinhamento múltiplo é a entrada da inferência filogenética.", ["IQ-TREE", "FASTA", "MAFFT"]], "libs-intro": ["Qual biblioteca do Biopython é usada para alinhamentos par-a-par de sequências?", "PairwiseAligner", "PairwiseAligner compara duas sequências.", ["pandas", "pysam", "PairwiseAligner", "FastQC"]], "libs-script": ["Em Python, qual é o último índice incluído por seq[150:250]?", "249", "O limite superior é exclusivo; o último índice incluído é 249."], "libs-results": ["Ordene um experimento reprodutível para testar um novo parâmetro.", "Salvar resultado inicial|Mudar um parâmetro|Executar novamente|Comparar e registrar", "Altere uma variável por vez e preserve o resultado inicial.", ["Comparar e registrar", "Executar novamente", "Mudar um parâmetro", "Salvar resultado inicial"]]};
  for (const l of LESSONS) {
    if (V29_DISTRACTORS[l.id]) l.gameQs.forEach((q,i) => {
      const correct = q.opts.find(o => o.split('|')[0] === q.ans);
      q.opts = [correct,...V29_DISTRACTORS[l.id][i].map((v,j)=>`v29_${j}|${v}`)];
    });
    if (V29_NEW[l.id]) for (const [q,opts,ans,rule] of V29_NEW[l.id]) l.gameQs.push({q,opts,ans,rule});
  }

  const MG_MODES = ['bubbles', 'scanner', 'duel'];
  const MG_MODE_LABEL = {
    bubbles: '🫧 Bolhas flutuantes · estoure a certa (ou teclas 1-5)',
    scanner: '🧲 Scanner molecular · arraste ou clique na peça',
    duel: '⚡ Duelo relâmpago · escolha rápida',
    figure: '🧫 Figura interativa · clique na estrutura correta'
  };
  const MG_SLOTS = [
    ['6%', '8%'], ['50%', '10%'], ['8%', '55%'], ['50%', '57%']
  ];
  const MG_SLOTS5 = [
    ['4%', '3%'], ['52%', '6%'], ['4%', '36%'], ['52%', '39%'], ['27%', '70%']
  ];

  // Figura da célula (Lab 1 do Módulo 1): cada estrutura é uma região clicável; rótulos só aparecem após a resposta
  function mgFigureHtml() {
    const lbl = (x, y, t) => `<text class="mg-hot-label" x="${x}" y="${y}">${t}</text>`;
    return `
      <div class="mg-figure">
        <svg viewBox="0 0 600 360" role="group" aria-label="Figura de uma célula eucarionte: clique na estrutura que responde à pergunta" style="width:100%;height:auto;max-height:400px;display:block;">
          <g class="mg-hot" data-mg-pick="cytoplasm" tabindex="0" role="button" aria-label="Região interna da célula">
            <ellipse class="hs hs-soft" cx="300" cy="185" rx="270" ry="150" fill="#dff3ea"/>
            ${lbl(300, 314, 'Citoplasma')}
          </g>
          <g aria-hidden="true" style="pointer-events:none;">
            <path d="M95 250 q30 -22 62 -4 t60 -6" fill="none" stroke="#9fc9d9" stroke-width="5" stroke-linecap="round"/>
            <path d="M370 95 q28 14 54 -4" fill="none" stroke="#9fc9d9" stroke-width="5" stroke-linecap="round"/>
            <circle cx="215" cy="110" r="4" fill="#7fb3c8"/><circle cx="232" cy="122" r="4" fill="#7fb3c8"/>
            <circle cx="372" cy="292" r="4" fill="#7fb3c8"/><circle cx="388" cy="280" r="4" fill="#7fb3c8"/>
            <circle cx="120" cy="215" r="4" fill="#7fb3c8"/>
          </g>
          <g class="mg-hot" data-mg-pick="membrane" tabindex="0" role="button" aria-label="Contorno da célula">
            <ellipse class="hs hs-ring" cx="300" cy="185" rx="270" ry="150" fill="none" stroke="#1f7a58" stroke-width="14"/>
            ${lbl(300, 20, 'Membrana plasmática')}
          </g>
          <g class="mg-hot" data-mg-pick="nucleus" tabindex="0" role="button" aria-label="Estrutura central grande">
            <ellipse class="hs" cx="300" cy="185" rx="82" ry="66" fill="#d9d2f2" stroke="#7c5fc4" stroke-width="3" stroke-dasharray="7 4"/>
            <circle cx="300" cy="185" r="15" fill="#7c5fc4" style="pointer-events:none;"/>
            ${lbl(300, 270, 'Núcleo celular')}
          </g>
          <g class="mg-hot" data-mg-pick="mito" tabindex="0" role="button" aria-label="Estrutura alongada com dobras internas">
            <g transform="rotate(-20 150 150)"><ellipse class="hs" cx="150" cy="150" rx="42" ry="22" fill="#f6c9a5" stroke="#c0693a" stroke-width="3"/>
            <path d="M126 150 q8 -10 14 0 t14 0 t14 0" fill="none" stroke="#c0693a" stroke-width="2" style="pointer-events:none;"/></g>
            ${lbl(150, 196, 'Mitocôndrias')}
          </g>
          <g class="mg-hot" data-mg-pick="mito" tabindex="0" role="button" aria-label="Estrutura alongada com dobras internas">
            <g transform="rotate(22 445 245)"><ellipse class="hs" cx="445" cy="245" rx="42" ry="22" fill="#f6c9a5" stroke="#c0693a" stroke-width="3"/>
            <path d="M421 245 q8 -10 14 0 t14 0 t14 0" fill="none" stroke="#c0693a" stroke-width="2" style="pointer-events:none;"/></g>
            ${lbl(445, 288, 'Mitocôndrias')}
          </g>
          <g class="mg-hot" data-mg-pick="golgi" tabindex="0" role="button" aria-label="Pilha de bolsas achatadas">
            <rect x="392" y="86" width="126" height="76" rx="14" fill="transparent"/>
            <g class="hs-lines" fill="none" stroke="#2c8a63" stroke-width="9" stroke-linecap="round">
              <path d="M410 108 q53 -20 90 0"/><path d="M404 126 q57 -22 102 0"/><path d="M410 144 q53 -20 90 0"/>
            </g>
            ${lbl(455, 178, 'Complexo de Golgi')}
          </g>
        </svg>
      </div>`;
  }
  let mg = null;
  let mgKeyBound = false;

  function mgClearTimers() {
    if (!mg) return;
    if (mg.tick) clearInterval(mg.tick);
    if (mg.nextTo) clearTimeout(mg.nextTo);
    mg.tick = null;
    mg.nextTo = null;
  }

  function mgShuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function mgGate(lesson) {
    if (lesson.gameGate === 'explore3') {
      const n = activityState.explored.size;
      return { ok: n >= 3, msg: `Explore os 3 blocos acima primeiro (${n}/3 explorados) para liberar a missão.` };
    }
    if (lesson.gameGate === 'dna') {
      const seq = (activityState.answers.dnaSeq || '').toUpperCase().replace(/\s/g, '');
      return { ok: seq === 'TACGGT', msg: 'Monte a fita complementar antiparalela no sintetizador acima para liberar a missão.' };
    }
    return { ok: true };
  }

  function initMissionGame() {
    mgClearTimers();
    const root = $('#mg-root');
    if (!root) return;
    const lesson = LESSONS[state.current];
    if (!lesson || !lesson.gameQs) return;

    mg = {
      lesson,
      qs: lesson.gameQs,
      idx: 0,
      lives: 3,
      score: 0,
      streak: 0,
      bestStreak: 0,
      wrong: [],
      locked: false,
      started: false,
      timeLeft: 18,
      maxTime: 18,
      tick: null,
      nextTo: null,
      order: [], correct: 0, timed: true, misses: [], phase: 'ready'
    };

    if (!mgKeyBound) {
      mgKeyBound = true;
      document.addEventListener('keydown', e => {
        if (!mg || !mg.started || mg.locked || state.view !== 'lab' || e.repeat || /INPUT|TEXTAREA|SELECT/.test(e.target?.tagName)) return;
        if ((e.key === 'Enter' || e.key === ' ') && e.target && e.target.classList && e.target.classList.contains('mg-hot')) {
          e.preventDefault();
          mgSubmit(e.target.dataset.mgPick);
          return;
        }
        const k = Number(e.key);
        if (k >= 1 && k <= 5 && mg.order[k - 1]) {
          mgSubmit(mg.order[k - 1].val);
        }
      });
    }

    const rawSaved = state.missionSessions[lesson.id];
    const saved = missionDrafts.get(lesson.id) || (rawSaved && restoreMission(rawSaved, lesson));
    if (saved) {
      mg = saved;
      if (mg.phase === 'question') { mgRenderQuestion(true); return; }
      if (mg.phase === 'feedback') { mgRenderQuestion(true); renderMissionFeedback(mg.lastPick); return; }
      if (mg.phase === 'result') { root.innerHTML = mg.result; return; }
    }
    const gate = mgGate(lesson);
    if (!gate.ok) {
      root.innerHTML = `
        <div id="mg-gate-box" class="rounded-2xl border p-5 text-center space-y-3" style="background: var(--bg-surface-alt); border-color: var(--border-strong);">
          <div class="text-2xl">🔒</div>
          <div class="text-sm font-extrabold" style="color: var(--ink-primary);">Preparação de Bancada Necessária</div>
          <p id="mg-gate-msg" class="text-xs sm:text-sm" style="color: var(--ink-secondary);">${gate.msg}</p>
        </div>
      `;
      return;
    }

    renderMissionReady();
  }

  function mgRefreshGate() {
    const box = $('#mg-gate-box');
    if (!box || !mg) return;
    const gate = mgGate(mg.lesson);
    if (gate.ok) {
      renderMissionReady();
    } else {
      const m = $('#mg-gate-msg');
      if (m) m.textContent = gate.msg;
    }
  }

  function mgStart() {
    if (!mg) return;
    mgClearTimers();
    // Mantém a ordem pedagógica das etapas: várias perguntas já trazem
    // numeração no próprio texto ("1.", "2.", "Etapa 1", "Solicitação 2").
    mg.qs = mg.lesson.gameQs.slice();
    mg.idx = 0;
    mg.correct = 0; mg.misses = []; mg.phase = 'question';
    mg.lives = 3;
    mg.score = 0;
    mg.streak = 0;
    mg.bestStreak = 0;
    mg.wrong = [];
    mg.started = true;
    mg.locked = false;
    const fb = $('#activity-feedback');
    if (fb) fb.classList.add('hidden');
    mgRenderQuestion(); storeMission();
  }

  function mgHeartsHtml() {
    return [0, 1, 2].map(i => `<span class="mg-heart ${i >= mg.lives ? 'lost' : ''}" aria-hidden="true">❤️</span>`).join('');
  }

  function mgRenderQuestion(resume = false) {
    const root = $('#mg-root');
    if (!root || !mg) return;
    mgClearTimers();
    mg.locked = false;
    const item = mg.qs[mg.idx];
    if (!resume) { mg.maxTime = Math.max(30, Math.min(90, 20 + Math.ceil((item.q.length + item.opts.join('').length)/12))); mg.timeLeft = mg.maxTime; mg.misses = []; }
    mg.phase = 'question';
    const isFigureMode = !!mg.lesson.gameFigure;
    const mode = isFigureMode ? 'figure' : (!mg.timed ? 'duel' : MG_MODES[mg.idx % MG_MODES.length]);
    const parsed = item.opts.map(raw => {
      const sep = raw.indexOf('|');
      return { val: raw.slice(0, sep), label: raw.slice(sep + 1) };
    });
    if (!resume) mg.order = isFigureMode ? [] : mgShuffle(parsed);

    let body = '';
    if (mode === 'bubbles') {
      const isMod1 = mg.lesson.moduleIndex <= 2;
      const many = mg.order.length >= 4;
      const slots = mgShuffle(mg.order.length === 5 ? MG_SLOTS5 : MG_SLOTS);
      body = `
        <div class="mg-arena ${isMod1 ? 'mg-arena-mod1' : ''} ${many ? 'mg-arena-5' : ''}">
          ${mg.order.map((opt, i) => {
            const [left, top] = slots[i % slots.length];
            const dur = (6 + (i % 3) * 1.3).toFixed(1) + 's';
            const del = (-i * 1.4).toFixed(1) + 's';
            const x1 = (i % 2 ? -12 : 12) + 'px';
            const y1 = (i < 2 ? 10 : -10) + 'px';
            const x2 = (i % 2 ? 10 : -10) + 'px';
            const y2 = (i < 2 ? -8 : 8) + 'px';
            const x3 = (i % 2 ? -6 : 6) + 'px';
            const y3 = (i < 2 ? 6 : -6) + 'px';
            return `
              <button type="button" class="mg-bubble" data-mg-pick="${opt.val}"
                style="left:${left}; top:${top}; --dur:${dur}; --del:${del}; --x1:${x1}; --y1:${y1}; --x2:${x2}; --y2:${y2}; --x3:${x3}; --y3:${y3};">
                <span class="mg-key">${i + 1}</span>${opt.label}
              </button>
            `;
          }).join('')}
        </div>
      `;
    } else if (mode === 'figure') {
      body = mgFigureHtml();
    } else if (mode === 'scanner') {
      body = `
        <div class="mg-scanner">
          <div id="mg-drop-slot" class="mg-slot">
            <span>🔬 Arraste a resposta certa para o scanner (ou clique na peça)</span>
          </div>
        </div>
        <div class="mg-tray">
          ${mg.order.map((opt, i) => `
            <button type="button" class="mg-chip" data-mg-drag="${opt.val}" data-mg-pick="${opt.val}">
              <span class="mg-key">${i + 1}</span>${opt.label}
            </button>
          `).join('')}
        </div>
      `;
    } else {
      body = `
        <div class="mg-duel-grid">
          ${mg.order.map((opt, i) => `
            <button type="button" class="mg-duel" data-mg-pick="${opt.val}">
              <span class="mg-key">${i + 1}</span>${opt.label}
            </button>
          `).join('')}
        </div>
      `;
    }

    root.innerHTML = `
      <div id="mg-stage" class="mg-stage animate-pop">
        <div class="mg-hud">
          <div class="flex items-center gap-2">
            <span class="mg-pill">Etapa ${mg.idx + 1}/${mg.qs.length}</span>
            <span class="mg-pill">⚡ ${mg.score} pts</span>
            ${mg.streak >= 2 ? `<span class="mg-pill" style="color: var(--accent-amber);">🔥 ${mg.streak}x</span>` : ''}
          </div>
          <div aria-label="${mg.lives} vidas restantes">${mgHeartsHtml()}</div>
        </div>
        ${mg.timed ? `<div id="mg-timer-bar" class="mg-timer"><i id="mg-timer-fill" style="width:${mg.timeLeft/mg.maxTime*100}%"></i></div>` : `<div class="mg-mode">Treino sem cronômetro</div>`}
        <div class="mg-mode">${MG_MODE_LABEL[mode]}</div>
        <div class="mg-question">${stripQNum(item.q)}</div>
        ${body}
      </div>
    `;

    if (mode === 'scanner') mgBindDrag();

    if (resume) mg.misses.forEach(v => { $$(`[data-mg-pick="${v}"]`).forEach(el => { el.classList.add(mg.lesson.gameFigure ? 'mg-hot-wrong' : 'mg-burst'); if (el.tagName === 'BUTTON') el.disabled = true; }); });
    if (!mg.timed) return;
    if (document.hidden) { mg.visibilityPaused=true; return; }
    mg.tick = setInterval(() => {
      if (!mg || mg.locked) return;
      mg.timeLeft = Math.max(0, +(mg.timeLeft - 0.1).toFixed(1));
      const pct = (mg.timeLeft / mg.maxTime) * 100;
      const fill = $('#mg-timer-fill');
      const bar = $('#mg-timer-bar');
      if (fill) fill.style.width = `${pct}%`;
      if (bar) bar.classList.toggle('low', pct <= 30);
      if (mg.timeLeft <= 0) {
        mgSubmit('__timeout__');
      }
    }, 100);
  }

  function mgBindDrag() {
    const slot = $('#mg-drop-slot');
    if (!slot) return;
    $$('[data-mg-drag]').forEach(chip => {
      let startX = 0, startY = 0, moved = false;
      chip.addEventListener('pointerdown', e => {
        if (mg.locked) return;
        startX = e.clientX;
        startY = e.clientY;
        moved = false;
        chip.setPointerCapture(e.pointerId);
        chip.classList.add('dragging');
      });
      chip.addEventListener('pointermove', e => {
        if (!chip.classList.contains('dragging')) return;
        const dx = e.clientX - startX;
        const dy = e.clientY - startY;
        if (Math.abs(dx) > 6 || Math.abs(dy) > 6) moved = true;
        chip.style.transform = `translate(${dx}px, ${dy}px) scale(1.04)`;
        const r = slot.getBoundingClientRect();
        const over = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
        slot.classList.toggle('hot', over);
      });
      chip.addEventListener('pointercancel', () => { chip.classList.remove('dragging'); chip.style.transform = ''; slot.classList.remove('hot'); });
      chip.addEventListener('pointerup', e => {
        if (!chip.classList.contains('dragging')) return;
        chip.classList.remove('dragging');
        slot.classList.remove('hot');
        chip.style.transform = '';
        const r = slot.getBoundingClientRect();
        const over = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
        if (over || !moved) {
          mgSubmit(chip.dataset.mgDrag);
        }
      });
    });
  }

  function mgFloatText(text, isBad = false) {
    const stage = $('#mg-stage');
    if (!stage) return;
    const el = document.createElement('div');
    el.className = 'mg-float';
    if (isBad) el.style.color = 'var(--accent-coral)';
    el.textContent = text;
    stage.appendChild(el);
    setTimeout(() => el.remove(), 1150);
  }

  function rememberWrong(item) {
    if (!mg.wrong.includes(item)) mg.wrong.push(item);
    const key = mg.lesson.id;
    state.review[key] = [...new Set([...(state.review[key] || []), item.q])];
    state.reviewSchedule[`${key}::${item.q}`] = {lesson:key,q:item.q,stage:0,due:todayStr()};
    saveState();
  }
  function mgSubmit(val) {
    if (!mg || mg.locked || !mg.started || mg.phase !== 'question' || state.view !== 'lab') return;
    const item = mg.qs[mg.idx];
    const stage = $('#mg-stage');
    const picked = $(`[data-mg-pick="${val}"]`);
    if (val !== '__timeout__' && !item.opts.some(o => o.split('|')[0] === val) && !(mg.lesson.gameFigure && ['membrane','cytoplasm','nucleus','mito','golgi'].includes(val))) return;
    if (mg.misses.includes(val)) return;
    if (val !== '__timeout__') recordStudy();
    // Mantém a mecânica de estourar bolhas / explorar a figura, sem contar acerto após erro como domínio.
    const retry = val !== item.ans && val !== '__timeout__' && (mg.lesson.gameFigure || (mg.lesson.moduleIndex <= 2 && picked?.classList.contains('mg-bubble')));
    if (val !== item.ans) {
      mg.misses.push(val); rememberWrong(item); mg.streak = 0;
      if (mg.timed) mg.lives = Math.max(0, mg.lives - 1);
      if (retry && mg.lives > 0) {
        $$(`[data-mg-pick="${val}"]`).forEach(el => { el.classList.add(mg.lesson.gameFigure ? 'mg-hot-wrong' : 'mg-burst'); if (el.tagName === 'BUTTON') el.disabled = true; });
        const hearts = stage?.querySelector('[aria-label*="vidas"]'); if (hearts) { hearts.innerHTML = mgHeartsHtml(); hearts.setAttribute('aria-label', `${mg.lives} vidas restantes`); }
        mgFloatText('✕ Tente outra estrutura ou opção', true); storeMission(); return;
      }
    } else {
      if (!mg.misses.length) { mg.correct++; mg.streak++; mg.bestStreak = Math.max(mg.bestStreak, mg.streak); }
      mg.score += 100 + (mg.timed ? Math.round(mg.timeLeft * 5) : 0) + mg.streak * 15;
      playSuccessTone();
    }
    renderMissionFeedback(val);
    storeMission();
  }
  function renderMissionFeedback(val) {
    mgClearTimers(); mg.locked = true; mg.phase = 'feedback'; mg.lastPick = val;
    const item = mg.qs[mg.idx], stage = $('#mg-stage');
    $$('[data-mg-pick]').forEach(el => {
      if (el.dataset.mgPick === item.ans) el.classList.add('mg-correct');
      else if (el.dataset.mgPick === val) el.classList.add('mg-wrong');
      el.classList.add('mg-locked'); if (el.tagName === 'BUTTON') el.disabled = true; else el.tabIndex = -1;
    });
    const hearts = stage?.querySelector('[aria-label*="vidas"]'); if (hearts) { hearts.innerHTML = mgHeartsHtml(); hearts.setAttribute('aria-label', `${mg.lives} vidas restantes`); }
    const label = item.opts.find(o => o.split('|')[0] === item.ans)?.split('|').slice(1).join('|');
    stage?.insertAdjacentHTML('beforeend', `<div class="mg-rule mt-3" role="status"><strong>${val === item.ans && !mg.misses.length ? '✓ Acerto na primeira tentativa' : 'Revise esta etapa'}</strong><div class="mt-1">Resposta: ${esc(label || '')}. ${esc(item.rule || '')}</div><button type="button" id="btn-mg-next" class="btn-tactile btn-primary text-xs mt-3">${mg.idx+1 === mg.qs.length || mg.lives === 0 ? 'Ver resultado' : 'Próxima etapa →'}</button></div>`);
  }
  function mgNext() {
    if (!mg || mg.phase !== 'feedback') return;
    if (mg.lives === 0 || mg.idx+1 >= mg.qs.length) mgFinish();
    else { mg.idx++; mgRenderQuestion(); storeMission(); }
  }
  function wrongHtml(items) {
    return items.map(w => `<div class="mg-rule"><strong>${esc(stripQNum(w.q))}</strong><div class="mt-1">${esc(w.opts.find(o=>o.split('|')[0]===w.ans)?.split('|').slice(1).join('|') || '')} — ${esc(w.rule || '')}</div></div>`).join('');
  }
  function mgFinish() {
    mgClearTimers(); mg.started = false; mg.locked = true; mg.phase = 'result';
    const total = mg.qs.length;
    const pct = 100 * mg.correct / total;
    const need = passNeed(total);
    const passed = mg.correct >= need && mg.idx+1 === total && mg.lives > 0;
    const stars = starsFor(mg.correct, total, passed);
    const xpByStar = [0,50,75,100];
    const lesson = mg.lesson, prev = state.stars[lesson.id] || 0;
    let delta = 0;
    if (passed) {
      if (!state.completed.includes(lesson.id)) state.completed.push(lesson.id);
      if (stars > prev) { state.stars[lesson.id] = stars; delta = xpByStar[stars]-xpByStar[prev]; state.xp += delta; }
      if (delta) showToast(`Missão concluída! +${delta} XP`, lesson.title, '🏆');
      BADGES.forEach(b => { if (b.check(state) && !state.unlockedBadges.includes(b.id)) { state.unlockedBadges.push(b.id); showToast(`Medalha desbloqueada: ${b.title}`, b.desc, b.icon); } });
      if (pct === 100) delete state.review[lesson.id]; // A revisão espaçada continua agendada.
      playSuccessTone();
    }
    saveState(); updateHUD();
    const next = state.current < LESSONS.length-1 ? `<button type="button" id="btn-feedback-next" class="btn-tactile btn-primary text-sm">Próxima etapa →</button>` : `<button type="button" data-view="trail" class="btn-tactile btn-primary text-sm">Ver trilha 🗺️</button>`;
    mg.result = `<div class="mg-stage text-center space-y-4 animate-pop"><div>${[1,2,3].map(i=>`<span class="mg-star ${i<=stars?'':'off'}">★</span>`).join('')}</div><h3 class="text-xl font-extrabold" style="color:var(--ink-primary)">${passed?'Missão concluída!':'Missão ainda não concluída'}</h3><div class="flex flex-wrap justify-center gap-2"><span class="mg-pill">${mg.correct}/${mg.qs.length} acertos na primeira tentativa (${pct.toFixed(0)}%)</span><span class="mg-pill">+${delta} XP</span><span class="mg-pill">⚡ ${mg.score} pts</span>${mg.timed?`<span class="mg-pill">❤️ ${mg.lives}/3 vidas</span>`:''}</div><p class="text-sm" style="color:var(--ink-secondary)">${passed?'Bom trabalho. Revise eventuais erros abaixo.':`É necessário acertar pelo menos ${need} de ${total} questões na primeira tentativa, completar as etapas e conservar uma vida (no modo cronometrado).`} </p><div class="grid gap-2 text-left">${wrongHtml(mg.wrong)}</div><div class="flex flex-wrap justify-center gap-3"><button type="button" id="btn-mg-retry" class="btn-tactile btn-secondary text-sm">🔄 Tentar novamente</button>${passed?next:''}</div></div>`;
    const root = $('#mg-root'); if (root) root.innerHTML = mg.result; storeMission();
  }

  /* ========================================================================
     DELEGAÇÃO GLOBAL DE EVENTOS (CLIQUE, TECLADO E INPUT)
     ======================================================================== */
  document.addEventListener('click', e => {
    // 0. Desfazer ligação individual ou limpar todas as ligações de colunas
    const unlinkBtn = e.target.closest('[data-match-unlink]');
    if (unlinkBtn) {
      e.stopPropagation();
      const fullKey = unlinkBtn.dataset.matchUnlink;
      const boardEl = unlinkBtn.closest('[data-match-board]');
      delete activityState.answers[fullKey];
      activityState.matchSelection = null;
      syncMatchBoard(boardEl);
      return;
    }

    const clearMatchBtn = e.target.closest('[data-match-clear]');
    if (clearMatchBtn) {
      const prefix = clearMatchBtn.dataset.matchClear;
      const boardEl = clearMatchBtn.closest('[data-match-board]');
      Object.keys(activityState.answers).forEach(k => {
        if (k.startsWith(`${prefix}_`)) delete activityState.answers[k];
      });
      activityState.matchSelection = null;
      syncMatchBoard(boardEl);
      return;
    }

    // 0b. Clique em item da Coluna A ou Coluna B para ligar pares
    const matchCard = e.target.closest('[data-match-side]');
    if (matchCard) {
      handleMatchItemClick(matchCard);
      return;
    }

    // 1. Navegação entre modos (Trilha / Estudar / Laboratório)
    const viewBtn = e.target.closest('[data-view]');
    if (viewBtn) {
      switchView(viewBtn.dataset.view);
      return;
    }

    // 2. Saltar para aula específica (Sidebar / Drawer)
    const jumpBtn = e.target.closest('[data-jump-lesson]');
    if (jumpBtn) {
      const idx = Number(jumpBtn.dataset.jumpLesson);
      const targetView = state.view === 'trail' ? 'study' : state.view;
      switchView(targetView, idx);
      return;
    }

    // 3. Botões da trilha ("Estudar" / "Praticar" / Nó circular)
    const startLessonBtn = e.target.closest('[data-start-lesson]');
    if (startLessonBtn) {
      switchView('study', Number(startLessonBtn.dataset.startLesson));
      return;
    }

    const startLabBtn = e.target.closest('[data-start-lab]');
    if (startLabBtn) {
      switchView('lab', Number(startLabBtn.dataset.startLab));
      return;
    }

    const nodeBtn = e.target.closest('[data-node-select]');
    if (nodeBtn) {
      switchView('study', Number(nodeBtn.dataset.nodeSelect));
      return;
    }

    // 4. Hotspots nos Diagramas SVG (Estilo Brilliant)
    const spotEl = e.target.closest('[data-spot], [data-spot-btn]');
    if (spotEl) {
      const spotKey = spotEl.dataset.spot || spotEl.dataset.spotBtn;
      const info = DIAGRAM_HOTSPOTS[spotKey];
      const figureCard = spotEl.closest('.figure-card');
      if (info && figureCard) {
        figureCard.querySelectorAll('.svg-hotspot').forEach(el => {
          el.classList.toggle('active-spot', el.dataset.spot === spotKey);
        });
        figureCard.querySelectorAll('[data-spot-btn]').forEach(btn => {
          btn.classList.toggle('selected', btn.dataset.spotBtn === spotKey);
        });
        const inspector = figureCard.querySelector('.diagram-inspector');
        if (inspector) {
          if (typeof info === 'object' && !Array.isArray(info)) {
            inspector.innerHTML = `
              <div class="flex flex-wrap items-center justify-between gap-2 pb-2 mb-2.5 border-b" style="border-color: var(--border-color);">
                <span class="text-sm sm:text-base font-extrabold" style="color: var(--accent-emerald);">🔬 ${info.title}</span>
                <span class="text-[11px] font-bold px-2.5 py-0.5 rounded-full" style="background: var(--bg-surface); color: var(--ink-muted); border: 1px solid var(--border-color);">${info.tag}</span>
              </div>
              <div class="space-y-2 text-xs sm:text-sm leading-relaxed">
                <p><strong style="color: var(--ink-primary);">O que é:</strong> ${info.whatIs}</p>
                <p><strong style="color: var(--ink-primary);">O que faz na célula:</strong> ${info.whatDoes}</p>
                <p class="p-2.5 rounded-xl border" style="background: var(--bg-surface); border-color: var(--border-color);">
                  <strong style="color: var(--accent-emerald);">🧬 Conexão com a Biologia Molecular:</strong> ${info.molLink}
                </p>
              </div>
            `;
          } else {
            const [title, desc] = info;
            inspector.innerHTML = `<strong style="color: var(--accent-emerald);">${title}:</strong> ${desc}`;
          }
        }
      }
      return;
    }

    // 5. Explorador de regiões do DNA (Aula 8)
    const regBtn = e.target.closest('[data-explore-region]');
    if (regBtn) {
      const k = regBtn.dataset.exploreRegion;
      activityState.explored.add(k);
      const map = {
        reg: ['Regiões reguladoras', 'Contribuem para controlar quando, onde e com que intensidade um gene será utilizado pela célula.'],
        gene: ['Regiões associadas a genes', 'Contêm informação utilizada para produzir RNAs funcionais ou RNAs envolvidos na síntese de proteínas.'],
        other: ['Outras regiões do DNA', 'Participam da organização e manutenção dos cromossomos e de outros processos celulares; muitas ainda são objeto de estudo.']
      };
      const card = $('#region-explorer-card');
      if (card && map[k]) {
        card.innerHTML = `
          <div class="text-xs font-extrabold uppercase tracking-wider" style="color: var(--accent-emerald);">${map[k][0]}</div>
          <p class="text-xs sm:text-sm mt-1" style="color: var(--ink-secondary);">${map[k][1]}</p>
        `;
      }
      const dot = regBtn.querySelector('.explore-dot');
      if (dot) dot.textContent = '✓';
      regBtn.classList.add('selected');
      regBtn.style.borderColor = 'var(--accent-emerald)';
      const counter = $('#explore-counter');
      if (counter) counter.textContent = `${activityState.explored.size}/3 regiões exploradas`;
      mgRefreshGate();
      return;
    }

    // 6. Explorador de partes do Nucleotídeo (Aula 10)
    const partBtn = e.target.closest('[data-explore-part]');
    if (partBtn) {
      const k = partBtn.dataset.explorePart;
      activityState.explored.add(k);
      const map = {
        phosphate: ['Grupo fosfato', 'Participa da ligação entre nucleotídeos, formando o esqueleto externo de DNA e RNA.'],
        sugar: ['Açúcar (Pentose)', 'Açúcar de cinco carbonos: desoxirribose no DNA e ribose no RNA.'],
        base: ['Base nitrogenada', 'Componente que varia entre os nucleotídeos: A, T, C e G no DNA; A, U, C e G no RNA.']
      };
      const card = $('#part-explorer-card');
      if (card && map[k]) {
        card.innerHTML = `
          <div class="text-xs font-extrabold uppercase tracking-wider" style="color: var(--accent-emerald);">${map[k][0]}</div>
          <p class="text-xs sm:text-sm mt-1" style="color: var(--ink-secondary);">${map[k][1]}</p>
        `;
      }
      partBtn.classList.add('selected');
      const dot = partBtn.querySelector('.explore-dot');
      if (dot) dot.textContent = '✓';
      const counter = $('#explore-counter');
      if (counter) counter.textContent = `${activityState.explored.size}/3 explorados`;
      mgRefreshGate();
      return;
    }

    // 7. Pílulas e Cartões de Resposta (data-q / data-val)
    const optBtn = e.target.closest('[data-q][data-val]');
    if (optBtn) {
      const qKey = optBtn.dataset.q;
      const val = optBtn.dataset.val;
      activityState.answers[qKey] = val;
      $$(`[data-q="${qKey}"]`).forEach(el => {
        el.classList.toggle('selected', el === optBtn);
      });
      return;
    }

    // 8. Sintetizador de DNA (Botões de bases + Apagar + Limpar)
    const addBaseBtn = e.target.closest('[data-add-base]');
    if (addBaseBtn) {
      const currentSeq = activityState.answers.dnaSeq || '';
      if (currentSeq.length < 6) {
        syncDnaSynthesizer(currentSeq + addBaseBtn.dataset.addBase);
        mgRefreshGate();
      }
      return;
    }

    if (e.target.closest('#btn-dna-backspace')) {
      const currentSeq = activityState.answers.dnaSeq || '';
      syncDnaSynthesizer(currentSeq.slice(0, -1));
      mgRefreshGate();
      return;
    }

    if (e.target.closest('#btn-dna-clear')) {
      syncDnaSynthesizer('');
      mgRefreshGate();
      return;
    }

    // 8b. Minigame: clique em opção ou botão de reiniciar
    const mgPick = e.target.closest('[data-mg-pick]');
    if (mgPick) {
      mgSubmit(mgPick.dataset.mgPick);
      return;
    }
    if (e.target.closest('#btn-mg-retry')) {
      renderMissionReady();
      return;
    }

    // 9. Verificar Atividade & Pedir Pista
    if (e.target.closest('#btn-verify-activity')) {
      handleVerifyActivity();
      return;
    }

    if (e.target.closest('#btn-hint-activity')) {
      handleShowHint();
      return;
    }

    // 10. Navegação Anterior / Próxima Aula
    if (e.target.closest('#btn-prev-lesson')) {
      if (state.current > 0) switchView(state.view, state.current - 1);
      return;
    }

    if (e.target.closest('#btn-next-lesson') || e.target.closest('#btn-feedback-next')) {
      if (state.current < LESSONS.length - 1) {
        switchView(state.view, state.current + 1);
      } else {
        switchView('trail');
      }
      return;
    }
  });

  // Suporte de teclado (Enter / Espaço) para os itens de relacionar colunas por clique
  document.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') {
      const matchCard = e.target.closest('[data-match-side]');
      if (matchCard) {
        e.preventDefault();
        handleMatchItemClick(matchCard);
      }
    }
  });

  // Sincronização de digitação no input de DNA
  document.addEventListener('input', e => {
    if (e.target && e.target.id === 'dna-answer-input') {
      syncDnaSynthesizer(e.target.value);
      mgRefreshGate();
    }
  });

  // Redimensionamento da janela recalcula linhas SVG de relacionar colunas
  window.addEventListener('resize', syncAllMatchBoards);

  // Botões fixos do cabeçalho, modais e drawer mobile
  $('#brand-home').addEventListener('click', () => switchView('trail'));
  $('#btn-toggle-theme').addEventListener('click', () => {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    state.manualTheme = true;
    applyTheme();
    saveState();
    syncAllMatchBoards();
  });

  $('#btn-open-awards').addEventListener('click', openAwardsModal);
  $('#btn-close-awards').addEventListener('click', closeAwardsModal);
  $('#modal-awards').addEventListener('click', e => {
    if (e.target.id === 'modal-awards') closeAwardsModal();
  });

  $('#btn-open-reset').addEventListener('click', openResetModal);
  $('#btn-mobile-reset').addEventListener('click', () => {
    closeMobileDrawer();
    openResetModal();
  });
  $('#btn-cancel-reset').addEventListener('click', closeResetModal);
  $('#modal-reset').addEventListener('click', e => {
    if (e.target.id === 'modal-reset') closeResetModal();
  });

  $('#btn-confirm-reset').addEventListener('click', () => {
    mgClearTimers(); mg = null; missionDrafts.clear(); $('#toast-container').replaceChildren();
    try { localStorage.removeItem(STORAGE_KEY); } catch(e) {}
    state = {
      view: 'trail',
      current: 0,
      completed: [],
      readLessons: [],
      xp: 0,
      streak: 0,
      lastDate: '',
      theme: 'light',
      unlockedBadges: [],
      stars: {}, drafts: {}, review: {}, reviewSchedule: {}, checks: {}, missionSessions: {}, manualTheme: false
    };
    activityState = { explored: new Set(), answers: {}, matchSelection: null };
    applyTheme();
    saveState();
    updateHUD();
    renderMain();
    closeResetModal();
    showToast('Progresso zerado', 'Sua expedição foi reiniciada do zero.', '🔄');
  });

  // Delegação para botão "Ver todas" dentro da Trilha
  document.addEventListener('click', e => {
    if (e.target.closest('#btn-sidebar-awards')) openAwardsModal();
  });

  $('#btn-mobile-drawer').addEventListener('click', openMobileDrawer);
  $('#btn-close-drawer').addEventListener('click', closeMobileDrawer);
  $('#mobile-backdrop').addEventListener('click', closeMobileDrawer);

  /* ========================================================================
     CONTROLADOR DE TOOLTIPS ESTILO WIKIPÉDIA & GLOSSÁRIO LATERAL (MÓDULO 1)
     ======================================================================== */
  let activeWikiTermEl = null;
  let wikiPinned = false;
  let wikiHideTimer = null;

  function hideWikiTooltip(force = false) {
    if (wikiPinned && !force) return;
    const pop = $('#wiki-tooltip-popover');
    if (pop) {
      pop.classList.remove('is-visible');
      pop.setAttribute('aria-hidden', 'true');
    }
    if (activeWikiTermEl) {
      activeWikiTermEl.classList.remove('is-active');
      activeWikiTermEl = null;
    }
    if (force) wikiPinned = false;
  }

  function showWikiTooltip(termEl, pin = false) {
    clearTimeout(wikiHideTimer);
    const pop = $('#wiki-tooltip-popover');
    if (!pop || !termEl) return;

    const lessonId = termEl.dataset.wikiLesson;
    const wikiId = termEl.dataset.wikiId;
    const entry = (PREREQ_GLOSSARY[lessonId] || []).find(item => item.id === wikiId);
    if (!entry) return;

    if (activeWikiTermEl && activeWikiTermEl !== termEl) {
      activeWikiTermEl.classList.remove('is-active');
    }
    activeWikiTermEl = termEl;
    activeWikiTermEl.classList.add('is-active');
    if (pin) wikiPinned = true;

    pop.innerHTML = `
      <div class="flex items-center justify-between gap-2 mb-1.5">
        <span class="text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-full"
          style="background: var(--accent-emerald-soft); color: var(--accent-emerald);">${entry.cat}</span>
        <button type="button" data-close-wiki aria-label="Fechar definição"
          class="text-xs font-bold px-1.5 py-0.5 rounded hover:opacity-75" style="color: var(--ink-muted);">✕</button>
      </div>
      <div class="text-sm font-extrabold mb-1" style="color: var(--ink-primary);">${entry.term}</div>
      <p class="text-xs leading-relaxed" style="color: var(--ink-secondary);">${entry.def}</p>
      <div class="mt-2.5 pt-2 border-t flex items-center justify-between text-[11px]" style="border-color: var(--border-color);">
        <span style="color: var(--ink-muted);">${entry.seen ? '↩ Já visto no ' + entry.seen : '📖 Conceito-base'}</span>
        <button type="button" data-focus-glossary="${entry.id}" class="font-bold hover:underline" style="color: var(--accent-emerald);">
          Ver no glossário lateral →
        </button>
      </div>
    `;

    pop.classList.add('is-visible');
    pop.setAttribute('aria-hidden', 'false');

    const rect = termEl.getBoundingClientRect();
    const popRect = pop.getBoundingClientRect();
    const margin = 12;

    let left = rect.left + rect.width / 2 - popRect.width / 2;
    left = Math.max(margin, Math.min(window.innerWidth - popRect.width - margin, left));

    const spaceBelow = window.innerHeight - rect.bottom;
    const top = spaceBelow >= popRect.height + 14
      ? rect.bottom + 8
      : Math.max(margin, rect.top - popRect.height - 8);

    pop.style.left = `${Math.round(left)}px`;
    pop.style.top = `${Math.round(top)}px`;
  }

  function openMod1GlossaryDrawer() {
    const lesson = LESSONS[state.current];
    const items = (lesson && hasGloss(lesson)) ? (PREREQ_GLOSSARY[lesson.id] || []) : [];
    const body = $('#mod1-glossary-drawer-body');
    if (body) {
      body.innerHTML = items.map(it => `
        <div data-glossary-card="${it.id}" class="rounded-xl border p-3 transition" style="background: var(--bg-surface-alt); border-color: var(--border-color);">
          <div class="flex items-start justify-between gap-2 mb-1">
            <span class="text-xs font-extrabold" style="color: var(--ink-primary);">${it.term}</span>
            <span class="text-[10px] font-bold px-2 py-0.5 rounded-full shrink-0" style="background: var(--accent-emerald-soft); color: var(--accent-emerald);">${it.cat}</span>
          </div>
          <p class="text-xs leading-relaxed" style="color: var(--ink-secondary);">${it.def}</p>
        </div>
      `).join('');
    }
    $('#mod1-glossary-backdrop')?.classList.remove('hidden');
    $('#mod1-glossary-drawer')?.classList.remove('translate-x-full');
  }

  function closeMod1GlossaryDrawer() {
    $('#mod1-glossary-backdrop')?.classList.add('hidden');
    $('#mod1-glossary-drawer')?.classList.add('translate-x-full');
  }

  // Hover (desktop) nos termos estilo Wikipédia
  document.addEventListener('mouseover', e => {
    const termEl = e.target.closest('.wiki-term');
    if (termEl) {
      if (!wikiPinned || activeWikiTermEl === termEl) showWikiTooltip(termEl, false);
      return;
    }
    if (e.target.closest('#wiki-tooltip-popover')) {
      clearTimeout(wikiHideTimer);
    }
  });

  document.addEventListener('mouseout', e => {
    const fromTerm = e.target.closest('.wiki-term');
    const fromPop = e.target.closest('#wiki-tooltip-popover');
    if ((fromTerm || fromPop) && !wikiPinned) {
      clearTimeout(wikiHideTimer);
      wikiHideTimer = setTimeout(() => hideWikiTooltip(false), 180);
    }
  });

  // Clique / Toque nos termos estilo Wikipédia e controles do Glossário Lateral
  document.addEventListener('click', e => {
    if (e.target.closest('[data-close-wiki]')) {
      hideWikiTooltip(true);
      return;
    }

    const focusGlossBtn = e.target.closest('[data-focus-glossary]');
    if (focusGlossBtn) {
      const targetId = focusGlossBtn.dataset.focusGlossary;
      hideWikiTooltip(true);
      if (window.innerWidth >= 1280) {
        mod1GlossaryOpen = true;
        refreshGlossaryAside();
      } else {
        openMod1GlossaryDrawer();
      }
      requestAnimationFrame(() => {
        const card = $(`[data-glossary-card="${targetId}"]`);
        if (card) {
          card.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
          card.classList.add('glossary-card-highlight');
          setTimeout(() => card.classList.remove('glossary-card-highlight'), 1800);
        }
      });
      return;
    }

    const termEl = e.target.closest('.wiki-term');
    if (termEl) {
      e.preventDefault();
      if (wikiPinned && activeWikiTermEl === termEl) {
        hideWikiTooltip(true);
      } else {
        showWikiTooltip(termEl, true);
      }
      return;
    }

    if (!e.target.closest('#wiki-tooltip-popover')) {
      hideWikiTooltip(true);
    }

    if (e.target.closest('#btn-toggle-mod1-glossary')) {
      mod1GlossaryOpen = !mod1GlossaryOpen;
      refreshGlossaryAside();
      return;
    }

    if (e.target.closest('#btn-open-mod1-drawer')) {
      openMod1GlossaryDrawer();
      return;
    }
  });

  $('#btn-close-mod1-glossary')?.addEventListener('click', closeMod1GlossaryDrawer);
  $('#mod1-glossary-backdrop')?.addEventListener('click', closeMod1GlossaryDrawer);
  window.addEventListener('scroll', () => { if (!wikiPinned) hideWikiTooltip(false); }, { passive: true });
  document.addEventListener('keydown', e => {
    if ((e.key === 'Enter' || e.key === ' ') && e.target && e.target.classList && e.target.classList.contains('wiki-term')) {
      e.preventDefault();
      if (wikiPinned && activeWikiTermEl === e.target) hideWikiTooltip(true);
      else showWikiTooltip(e.target, true);
      return;
    }
    if (e.key === 'Escape') {
      hideWikiTooltip(true);
      closeMod1GlossaryDrawer();
    }
  });



  const V29_SIM = {
    'cell-intro':{type:'cell', title:'Monte o modelo de célula',desc:'Arraste os nomes para as estruturas do desenho ou escolha um nome e clique na região correspondente.'},
    'gene-expression':{title:'Monte o RNA maduro',desc:'Modelo simplificado. O RNA inicial tem três segmentos. Selecione apenas as regiões que permanecem após o splicing.',visual:'<div class="flex flex-wrap gap-2"><span class="mg-pill">Éxon 1 · AUG</span><span class="mg-pill">Íntron · UUU</span><span class="mg-pill">Éxon 2 · GCUUAA</span></div>',tasks:[{q:'Qual é a sequência de RNA maduro? Digite as bases em ordem 5′ → 3′.',a:'AUGGCUUAA',why:'A união dos éxons 1 e 2 elimina o trecho intrônico UUU.'}]},
    'rna-structure':{title:'Decodifique o mRNA',desc:'Use apenas os três códons da tabela didática, sem decorar todo o código genético.',visual:'<table class="bio-table"><thead><tr><th>Códon</th><th>Significado</th></tr></thead><tbody><tr><td>AUG</td><td>Metionina (Met)</td></tr><tr><td>GCU</td><td>Alanina (Ala)</td></tr><tr><td>UAA</td><td>Parada</td></tr></tbody></table>',tasks:[{q:'Qual sequência de aminoácidos é formada por AUG GCU UAA?',a:'Met-Ala',opts:['Met-Ala','Ala-Met','Met-Ala-UAA','Ala-Ala'],why:'AUG codifica metionina, GCU codifica alanina e UAA sinaliza a parada.'}]},
    'seq-assembly':{title:'Construa um consenso',desc:'Quatro leituras estão alinhadas. Considere a maioria das bases em cada coluna, neste exemplo simplificado.',visual:'<div class="callout-box callout-example"><pre>Leitura 1  A C G T\nLeitura 2  A C G T\nLeitura 3  A C A T\nLeitura 4  A C G T</pre></div>',tasks:[{q:'Digite o consenso de quatro bases.',a:'ACGT',why:'G é sustentada por três das quatro leituras na terceira posição.'}]},
    'seq-formats':{title:'Triagem de qualidade',desc:'Exemplo simulado de FASTQ (Phred+33). O caractere I corresponde a Q40; # corresponde a Q2.',visual:'<div class="callout-box callout-example"><pre>@read1\nACGT\n+\nII#I</pre></div>',tasks:[{q:'Qual posição, contando a partir de 1, tem a menor qualidade?',a:'3',why:'A terceira base tem qualidade # (Q2), menor que as demais.'},{q:'Qual ação é mais adequada antes de descartar a leitura?',a:'Avaliar critérios de filtragem',opts:['Avaliar critérios de filtragem','Trocar G automaticamente por A','Converter tudo em FASTA antes de avaliar','Confirmar a variante G'],why:'Qualidade baixa sinaliza incerteza; filtragem depende dos critérios escolhidos.'}]},
    'yeast-blast':{title:'Bancada BLAST · resultados simulados',desc:'Compare as três referências da mesma região. Os valores são ilustrativos, não resultados de uma consulta real.',visual:'<table class="bio-table"><thead><tr><th>Referência</th><th>Cobertura</th><th>Identidade</th></tr></thead><tbody><tr><td>A</td><td>30%</td><td>100%</td></tr><tr><td>B</td><td>100%</td><td>98%</td></tr><tr><td>C</td><td>100%</td><td>97%</td></tr></tbody></table>',tasks:[{q:'Qual resultado oferece a melhor evidência inicial entre os três, considerando cobertura e identidade?',a:'B',opts:['A','B','C'],why:'B cobre toda a consulta e tem identidade superior à C. A cobre só uma pequena parte.'},{q:'O que é possível concluir?',a:'B é uma candidata, não uma identificação definitiva',opts:['B é uma candidata, não uma identificação definitiva','A é a espécie confirmada','C deve ser descartada sem considerar outras evidências'],why:'Um marcador curto pode ser semelhante em espécies próximas.'}]},
    'zika-tree':{title:'Leia uma árvore filogenética',desc:'A árvore abaixo é esquemática. Os comprimentos dos ramos não representam tempo.',visual:'<div class="figure-card"><svg viewBox="0 0 460 180" role="img" aria-label="Árvore: A e B compartilham um nó; C diverge antes"><g stroke="var(--accent-emerald)" stroke-width="4" fill="none"><path d="M35 91H100V49H200V25H360M200 49V73H360M100 91V142H360"/></g><g fill="var(--ink-primary)" font-size="18" font-weight="bold"><text x="375" y="31">A</text><text x="375" y="79">B</text><text x="375" y="148">C</text></g><circle cx="200" cy="49" r="6" fill="#d97706"/></svg></div>',tasks:[{q:'Quais duas pontas compartilham o ancestral mais recente entre si?',a:'A e B',opts:['A e B','A e C','B e C'],why:'A e B têm um nó compartilhado que é posterior ao ancestral de A, B e C.'},{q:'A árvore, sozinha, revela quem infectou quem?',a:'Não',opts:['Sim','Não'],why:'Parentesco entre sequências não demonstra uma cadeia de transmissão direta.'}]},
    'zika-curation':{title:'Curadoria de metadados simulada',desc:'O caderno de coleta indica que a amostra B foi coletada em 2016. Compare com a planilha abaixo.',visual:'<table class="bio-table"><thead><tr><th>Amostra</th><th>Coleta registrada</th><th>Depósito</th></tr></thead><tbody><tr><td>A</td><td>2015</td><td>2017</td></tr><tr><td>B</td><td>2012</td><td>2018</td></tr><tr><td>C</td><td>2016</td><td>2018</td></tr></tbody></table>',tasks:[{q:'Qual amostra requer conferência da data?',a:'B',opts:['A','B','C'],why:'A data de B diverge do caderno de coleta; é necessário corrigir a informação com evidência documental.'}]},
    'data-exercise':{title:'Recupere os arquivos certos',desc:'Busca fictícia em um catálogo. Você quer localizar um éxon na referência da montagem X.',visual:'<table class="bio-table"><thead><tr><th>Registro</th><th>Tipo</th><th>Montagem</th></tr></thead><tbody><tr><td>A</td><td>FASTA</td><td>X</td></tr><tr><td>B</td><td>GFF3</td><td>Y</td></tr><tr><td>C</td><td>GFF3</td><td>X</td></tr><tr><td>D</td><td>FASTQ</td><td>—</td></tr></tbody></table>',tasks:[{q:'Quais dois registros devem ser reunidos?',a:'A e C',opts:['A e B','A e C','B e D','C e D'],why:'Sequência de referência e anotação precisam usar a mesma montagem.'}]},
    'tools-reads':{title:'Escolha o arquivo em cada etapa',desc:'Você tem uma referência e pretende investigar variantes candidatas.',visual:'<div class="m2f-panel">FASTQ filtrado → mapeamento → arquivo de alinhamento → chamada de variantes → arquivo de variantes</div>',tasks:[{q:'Qual formato representa os alinhamentos de leituras?',a:'BAM',opts:['BAM','VCF','GFF3','FASTQ'],why:'BAM armazena alinhamentos.'},{q:'Qual formato representa as variantes candidatas?',a:'VCF',opts:['BAM','VCF','FASTA','GFF3'],why:'VCF registra variantes relativas à referência.'}]},
    'libs-script':{title:'Laboratório de código',desc:'O arquivo local contém um registro de DNA em formato FASTA. Encontre a configuração correta.',visual:'<div class="callout-box callout-example"><pre>from Bio import SeqIO\nregistro = SeqIO.read("amostra.fasta", ???)\nprint(len(registro.seq[150:250]))</pre></div>',tasks:[{q:'Qual valor deve substituir ??? (inclua apenas o nome do formato)?',a:'fasta',why:'SeqIO.read recebe o nome do arquivo e o formato do registro.'},{q:'Qual saída é esperada se o registro tiver 500 bases?',a:'100',why:'O recorte em Python inclui 150 até 249; são 100 bases.'}]}
  };
  const CELL_SLOTS=[['nucleus','Núcleo'],['mito','Mitocôndria'],['golgi','Complexo de Golgi'],['membrane','Membrana plasmática']];
  function renderSimulation(l){
    const sim=V29_SIM[l.id];if(!sim)return '';
    let inner='';
    if(sim.type==='cell'){
      inner=`<div class="flex flex-wrap gap-2" aria-label="Estruturas disponíveis">${[...CELL_SLOTS].reverse().map(([v,label])=>`<button type="button" class="chip-btn" draggable="true" data-sim-choice="${v}">${label}</button>`).join('')}</div><div class="figure-card"><svg viewBox="0 0 520 300" aria-label="Modelo de célula com quatro regiões clicáveis"><ellipse cx="260" cy="145" rx="196" ry="110" fill="#e5f3eb" stroke="#1e7b56" stroke-width="8"/><g class="sim-slot" data-sim-slot="membrane" tabindex="0" role="button" aria-label="Região 1: limite externo"><ellipse class="sim-spot" cx="260" cy="145" rx="196" ry="110" fill="none" stroke="transparent" style="stroke-width:16;stroke:#10b981;stroke-opacity:.4"/><text x="260" y="32" font-size="14" text-anchor="middle" fill="#1e3a31" font-weight="800" data-sim-label="membrane">1</text></g><g class="sim-slot" data-sim-slot="nucleus" tabindex="0" role="button" aria-label="Região 2: estrutura central"><ellipse class="sim-spot" cx="255" cy="144" rx="70" ry="57" fill="#d8cef2"/><circle cx="270" cy="132" r="16" fill="#7c66b0"/><text x="255" y="205" font-size="14" text-anchor="middle" fill="#1e3a31" font-weight="800" data-sim-label="nucleus">2</text></g><g class="sim-slot" data-sim-slot="mito" tabindex="0" role="button" aria-label="Região 3: estrutura alongada com dobras"><ellipse class="sim-spot" cx="135" cy="117" rx="38" ry="18" fill="#ecc098"/><path d="M103 117q8 -12 16 0t16 0t16 0t16 0" stroke="#9c5c34" stroke-width="3" fill="none"/><text x="135" y="151" font-size="14" text-anchor="middle" fill="#1e3a31" font-weight="800" data-sim-label="mito">3</text></g><g class="sim-slot" data-sim-slot="golgi" tabindex="0" role="button" aria-label="Região 4: sacos empilhados"><rect class="sim-spot" x="340" y="110" width="92" height="76" rx="16" fill="#c2e6d3"/><path d="M355 124q30 -12 58 0M350 137q35 -12 67 0M355 150q30 -12 58 0M360 163q25 -12 48 0" fill="none" stroke="#1f8a68" stroke-width="5" stroke-linecap="round"/><text x="385" y="201" font-size="14" text-anchor="middle" fill="#1e3a31" font-weight="800" data-sim-label="golgi">4</text></g></svg></div>`;
    }else inner=(sim.visual||'')+sim.tasks.map((t,i)=>`<div class="mg-rule"><p class="font-bold mb-2">${esc(t.q)}</p>${t.opts?`<div class="flex flex-wrap gap-2">${mgShuffle(t.opts).map(v=>`<button type="button" class="chip-btn" data-q="sim_${i}" data-val="${esc(v)}">${esc(v)}</button>`).join('')}</div>`:`<input data-sim-input="${i}" type="text" autocomplete="off" aria-label="${esc(t.q)}" value="${esc(activityState.answers['sim_'+i]||'')}" class="rounded-xl border p-2 w-full" style="background:var(--bg-surface);border-color:var(--border-strong)">`}<p class="mt-2" data-sim-fb="${i}" role="status"></p></div>`).join('');
    return `<section class="mt-6 rounded-3xl border p-5 space-y-3" style="background:var(--bg-surface);border-color:var(--border-strong);box-shadow:var(--shadow-card)" id="simulation-box"><div class="text-xs font-extrabold uppercase tracking-wider" style="color:var(--accent-emerald)">🔬 Simulação de bancada · Opcional</div><h3 class="font-extrabold">${sim.title}</h3><p class="text-sm" style="color:var(--ink-secondary)">${sim.desc}</p>${inner}<div class="flex gap-2 flex-wrap"><button type="button" id="btn-sim-check" class="btn-tactile btn-primary text-xs">Conferir simulação</button><button type="button" id="btn-sim-clear" class="btn-tactile btn-secondary text-xs">Recomeçar</button></div><div id="sim-feedback" role="status" class="text-sm"></div></section>`;
  }
  let cellChoice=null;
  function syncCellSimulation(){
    CELL_SLOTS.forEach(([v],i)=>{const el=$(`[data-sim-label="${v}"]`),slot=$(`[data-sim-slot="${v}"]`),assigned=activityState.answers[`cell_${v}`];if(el)el.textContent=CELL_SLOTS.find(a=>a[0]===assigned)?.[1]||(['2','3','4','1'][i]);if(slot)slot.dataset.filled=String(!!assigned);});
    $$('[data-sim-choice]').forEach(el=>el.classList.toggle('selected',el.dataset.simChoice===cellChoice));
  }
  function putCellSlot(slot,value){if(!CELL_SLOTS.some(x=>x[0]===value))return;for(const [k] of CELL_SLOTS)if(activityState.answers[`cell_${k}`]===value)delete activityState.answers[`cell_${k}`];activityState.answers[`cell_${slot}`]=value;cellChoice=null;syncCellSimulation();persistActivity();}
  function checkSimulation(){
    const sim=V29_SIM[LESSONS[state.current].id];if(!sim)return;const fb=$('#sim-feedback');let correct=0,total=0,attempted=0;
    if(sim.type==='cell'){total=CELL_SLOTS.length;for(const [k] of CELL_SLOTS){if(activityState.answers[`cell_${k}`])attempted++;if(activityState.answers[`cell_${k}`]===k)correct++;}fb.textContent=correct===total?'✓ Modelo montado corretamente.':'Confira as estruturas. Núcleo: região central; mitocôndria: dobras; Golgi: pilhas; membrana: contorno.';}
    else{total=sim.tasks.length;const norm=v=>String(v||'').trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/\s+/g,'');sim.tasks.forEach((t,i)=>{const v=activityState.answers[`sim_${i}`];if(v)attempted++;const ok=norm(v)===norm(t.a);if(ok)correct++;$(`[data-sim-fb="${i}"]`).textContent=ok?`✓ Correto. ${t.why}`:`Revise: ${t.why}`;});fb.textContent=`${correct}/${total} corretas.`;}
    fb.style.color=correct===total?'var(--accent-emerald)':'var(--ink-secondary)';if(attempted)recordStudy();persistActivity();
  }
  document.addEventListener('click',e=>{const c=e.target.closest('[data-sim-choice]');if(c){cellChoice=c.dataset.simChoice;syncCellSimulation();return;}const slot=e.target.closest('[data-sim-slot]');if(slot&&cellChoice){putCellSlot(slot.dataset.simSlot,cellChoice);return;}if(e.target.closest('#btn-sim-check'))checkSimulation();if(e.target.closest('#btn-sim-clear')){Object.keys(activityState.answers).filter(k=>k.startsWith('sim_')||k.startsWith('cell_')).forEach(k=>delete activityState.answers[k]);cellChoice=null;syncCellSimulation();$$('[data-sim-input]').forEach(el=>el.value='');$$('[data-q^="sim_"]').forEach(el=>el.classList.remove('selected'));$$('[data-sim-fb]').forEach(el=>el.textContent='');$('#sim-feedback').textContent='';persistActivity();}});
  document.addEventListener('input',e=>{if(e.target.dataset.simInput!==undefined){activityState.answers[`sim_${e.target.dataset.simInput}`]=e.target.value;persistActivity();}});
  document.addEventListener('keydown',e=>{const slot=e.target.closest?.('[data-sim-slot]');if(slot&&cellChoice&&['Enter',' '].includes(e.key)){e.preventDefault();putCellSlot(slot.dataset.simSlot,cellChoice);}});
  document.addEventListener('dragstart',e=>{const c=e.target.closest('[data-sim-choice]');if(c){cellChoice=c.dataset.simChoice;e.dataTransfer.setData('text/plain',cellChoice);e.dataTransfer.effectAllowed='move';}});
  document.addEventListener('dragover',e=>{if(e.target.closest('[data-sim-slot]'))e.preventDefault();});
  document.addEventListener('drop',e=>{const slot=e.target.closest('[data-sim-slot]');if(slot){e.preventDefault();putCellSlot(slot.dataset.simSlot,e.dataTransfer.getData('text/plain'));}});

  const missionDrafts = new Map();
  function esc(v) { return String(v ?? '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;'); }
  // Remove numeração fixa do enunciado; a ordem é indicada pela etapa/posição.
  function stripQNum(v) { return String(v ?? '').replace(/^\s*\d+\.\s*/, ''); }
  // Aprovação proporcional ao número de questões (evita exigir 100% em labs curtos).
  function passNeed(total) { return Math.max(1, Math.round(total * 0.7)); }
  // Estrelas por desempenho: 3 = gabarito, 2 = no máximo 1 erro, 1 = aprovado com mais erros.
  function starsFor(correct, total, passed) { return !passed ? 0 : correct >= total ? 3 : correct >= total - 1 ? 2 : 1; }
  function activityKey(){ return `${state.view}:${LESSONS[state.current].id}`; }
  function persistActivity(){
    if (state.view === 'trail') return;
    state.drafts[activityKey()] = {answers:{...activityState.answers}, explored:[...activityState.explored]};
    saveState();
  }
  function restoreActivity(){
    const lesson = LESSONS[state.current];
    const v = state.drafts[activityKey()] || {};
    const answers = {...(v.answers || {})};
    const explored = new Set(v.explored || []);
    if (state.view === 'lab' && lesson?.gameGate) {
      const studyDraft = state.drafts[`study:${lesson.id}`] || {};
      if (!answers.dnaSeq && studyDraft.answers?.dnaSeq) answers.dnaSeq = studyDraft.answers.dnaSeq;
      if (!explored.size && Array.isArray(studyDraft.explored)) studyDraft.explored.forEach(x => explored.add(x));
    }
    return {answers, explored, matchSelection:null};
  }
  function restoreActivityUI(){
    if (state.view === 'trail') return;
    $$('[data-q][data-val]').forEach(el=>el.classList.toggle('selected',activityState.answers[el.dataset.q]===el.dataset.val));
    for(const el of $$('[data-explore-region],[data-explore-part]')) if(activityState.explored.has(el.dataset.exploreRegion||el.dataset.explorePart)){el.classList.add('selected');if(el.dataset.exploreRegion)el.style.borderColor='var(--accent-emerald)';const dot=el.querySelector('.explore-dot');if(dot)dot.textContent='✓';}
    const counter=$('#explore-counter'); if(counter){const unit=$('#region-explorer-card')?'regiões exploradas':'explorados';counter.textContent=`${activityState.explored.size}/3 ${unit}`;}
    skillDisplay();
    if (state.view==='lab') mgRefreshGate();
    syncAllMatchBoards();
    cellChoice=null; if($('#simulation-box')) syncCellSimulation();
  }
  function refreshGlossaryAside(){ const aside=$('#mod1-glossary-aside'); if(aside) aside.outerHTML=renderMod1LateralGlossary(LESSONS[state.current]); requestAnimationFrame(syncAllMatchBoards); }
  function storeMission(){
    if(!mg || !['question','feedback','result'].includes(mg.phase)) return;
    const l=mg.lesson;
    state.missionSessions[l.id]={idx:mg.idx,lives:mg.lives,score:mg.score,streak:mg.streak,bestStreak:mg.bestStreak,correct:mg.correct,timed:mg.timed,misses:mg.misses,phase:mg.phase,timeLeft:mg.timeLeft,maxTime:mg.maxTime,order:mg.order,started:mg.started,locked:mg.locked,lastPick:mg.lastPick,result:mg.result,qs:mg.qs.map(q=>l.gameQs.indexOf(q)),wrong:mg.wrong.map(q=>l.gameQs.indexOf(q))};
    saveState();
  }
  function restoreMission(raw,l){
    // Sessões antigas salvas com as perguntas embaralhadas são descartadas,
    // para que a missão recomece na primeira etapa na ordem pedagógica.
    if(!Array.isArray(raw.qs)||raw.qs.length!==l.gameQs.length||raw.qs.some((i,pos)=>i!==pos)||raw.idx<0||raw.idx>=raw.qs.length) return null;
    return {...raw,lesson:l,qs:raw.qs.map(i=>l.gameQs[i]),wrong:(raw.wrong||[]).map(i=>l.gameQs[i]).filter(Boolean),tick:null,nextTo:null};
  }
  function pauseMission(){ if(!mg) return; mgClearTimers(); if(mg.started || mg.phase==='result'){missionDrafts.set(mg.lesson.id,mg);storeMission();} mg=null; }
  function renderMissionReady(){
    if(!mg) return;
    const root=$('#mg-root'); if(!root) return;
    mgClearTimers(); mg.started=false; mg.locked=true; mg.phase='ready'; missionDrafts.delete(mg.lesson.id); delete state.missionSessions[mg.lesson.id]; saveState();
    const total=mg.lesson.gameQs.length, need=passNeed(total);
    root.innerHTML=`<div class="mg-stage text-center space-y-3"><div class="text-3xl">🔬</div><h3 class="font-extrabold text-lg">Preparado para a missão?</h3><p class="text-sm" style="color:var(--ink-secondary)">${total} etapas · mínimo de ${need} de ${total} acertos na primeira tentativa. Revise cada resposta antes de continuar. No modo cronometrado, conserve pelo menos uma vida.</p><div class="flex flex-wrap gap-3 justify-center"><button type="button" class="btn-tactile btn-primary text-sm" data-mg-start="timed">Iniciar missão</button><button type="button" class="btn-tactile btn-secondary text-sm" data-mg-start="practice">Sem cronômetro</button></div></div>`;
  }
  function renderStudyPractice(lesson){
    const qs=lesson.gameQs;
    return `<section id="activity-box" class="mt-10 rounded-3xl border overflow-hidden" style="background:var(--bg-surface);border-color:var(--border-strong);box-shadow:var(--shadow-float)"><div class="p-5 border-b" style="background:var(--bg-surface-alt);border-color:var(--border-color)"><div class="text-xs font-extrabold uppercase tracking-widest" style="color:var(--accent-emerald)">📝 Exercício de Fixação (Opcional)</div><h2 class="text-xl font-extrabold">${esc(lesson.quizTitle||'Revise o que aprendeu')}</h2><p class="text-sm" style="color:var(--ink-secondary)">Sem cronômetro e sem XP. Confira suas respostas antes do laboratório.</p></div><div class="p-5 space-y-3">${qs.map((q,i)=>`<div class="mg-rule"><div class="font-bold mb-2">${esc(stripQNum(q.q))}</div><div class="flex flex-wrap gap-2">${mgShuffle(q.opts).map(o=>{const [v,...label]=o.split('|');return `<button type="button" class="chip-btn" data-q="fix_${i}" data-val="${esc(v)}">${esc(label.join('|'))}</button>`}).join('')}</div><div data-fix-feedback="${i}" class="text-xs mt-2" role="status"></div></div>`).join('')}<div id="activity-feedback" class="hidden rounded-2xl border p-4 text-sm" role="status"></div><div class="flex flex-wrap gap-2"><button type="button" id="btn-fix-check" class="btn-tactile btn-primary text-sm">Verificar respostas</button><button type="button" id="btn-hint-activity" class="btn-tactile btn-secondary text-sm">Ver uma pista</button><button type="button" data-start-lab="${state.current}" class="btn-tactile btn-secondary text-sm">Ir para o Laboratório →</button></div></div></section>`;
  }
  function checkFix(){
    const l=LESSONS[state.current];let hits=0, answered=0;
    l.gameQs.forEach((q,i)=>{const v=activityState.answers[`fix_${i}`];if(v!==undefined)answered++;const ok=v===q.ans;if(ok)hits++;const fb=$(`[data-fix-feedback="${i}"]`);if(fb){fb.textContent=v===undefined?'Ainda sem resposta':ok?'✓ Correto':`Revise: ${q.opts.find(o=>o.split('|')[0]===q.ans).split('|').slice(1).join('|')}. ${q.rule||''}`;fb.style.color=ok?'var(--accent-emerald)':'var(--ink-secondary)';}});
    if(answered)recordStudy();persistActivity();showActivityFeedback(hits===l.gameQs.length?'good':'note',`${hits}/${l.gameQs.length} corretas. ${hits===l.gameQs.length?'Fixação concluída.':'Revise as respostas e tente novamente.'}`);
  }
  function renderCheckPanel(l){
    const task=V29_PRACTICE[l.id];if(!task)return '';
    const [q,expected,feedback,opts]=task;const order=expected.includes('|');const saved=activityState.answers.skill||'';
    const options=opts?`<div class="flex flex-wrap gap-2" data-skill-options>${opts.map(v=>`<button type="button" class="chip-btn" data-skill-opt="${esc(v)}">${esc(v)}</button>`).join('')}</div>`:`<input id="skill-answer" type="text" autocomplete="off" value="${esc(saved)}" class="w-full rounded-xl border p-3" style="background:var(--bg-surface);border-color:var(--border-strong);color:var(--ink-primary)" aria-label="Resposta da atividade aplicada" placeholder="Digite a resposta">`;
    const last=LESSONS.filter(x=>x.moduleIndex===l.moduleIndex).at(-1).id===l.id;
    return `<section class="mt-6 rounded-3xl border p-5 space-y-3" style="background:var(--bg-surface);border-color:var(--border-strong);box-shadow:var(--shadow-card)"><div class="text-xs font-extrabold uppercase tracking-wider" style="color:var(--accent-emerald)">⚗️ Prática aplicada · Opcional</div><h3 class="font-extrabold">${esc(q)}</h3>${order?'<p class="text-xs" style="color:var(--ink-secondary)">Clique nas peças na ordem correta.</p>':''}${options}${opts?`<div id="skill-sequence" class="m2f-panel" aria-live="polite">${esc(saved.split('|').join(' → ')||'Selecione as peças.')}</div>`:''}<div class="flex gap-2 flex-wrap"><button type="button" id="btn-skill-check" class="btn-tactile btn-primary text-xs">Conferir</button><button type="button" id="btn-skill-clear" class="btn-tactile btn-secondary text-xs">Limpar</button></div><div id="skill-feedback" class="text-sm" role="status"></div></section>${last?`<section class="mt-6 rounded-3xl border p-5 space-y-3" style="background:var(--bg-surface-alt);border-color:var(--border-strong)"><h3 class="font-extrabold">Desafio cumulativo · Módulo ${l.moduleIndex}</h3><p class="text-sm" style="color:var(--ink-secondary)">Revise questões de todas as aulas do módulo. Sem XP e sem cronômetro.</p><button type="button" class="btn-tactile btn-secondary text-xs" data-review-set="${l.moduleIndex}">Iniciar revisão do módulo</button></section>`:''}<section class="mt-6 rounded-3xl border p-5 space-y-3" style="background:var(--bg-surface);border-color:var(--border-strong)"><h3 class="font-extrabold">Revisão da expedição</h3><p class="text-sm" style="color:var(--ink-secondary)">Pratique os conceitos em que errou. A revisão espaçada retoma os erros em 1, 3 e 7 dias após respostas corretas. Os desafios não alteram o XP.</p><div class="flex flex-wrap gap-2"><button type="button" class="btn-tactile btn-secondary text-xs" data-review-set="wrong">Revisar erros (${Object.values(state.review).reduce((a,b)=>a+b.length,0)})</button><button type="button" class="btn-tactile btn-secondary text-xs" data-review-set="spaced">Revisão espaçada (${dueReviewCount()} pendentes)</button><button type="button" class="btn-tactile btn-secondary text-xs" data-review-set="final">Avaliação final</button></div><div id="review-panel"></div></section>`;
  }
  function dueReviewCount(){return Object.values(state.reviewSchedule).filter(x=>x.due<=todayStr()).length;}
  function advanceReview(l,q,ok){
    const key=`${l.id}::${q.q}`, old=state.reviewSchedule[key];
    if(!ok){state.reviewSchedule[key]={lesson:l.id,q:q.q,stage:0,due:todayStr()};state.review[l.id]=[...new Set([...(state.review[l.id]||[]),q.q])];return;}
    state.review[l.id]=(state.review[l.id]||[]).filter(v=>v!==q.q);
    if(!old)return;
    if(old.stage>=3){delete state.reviewSchedule[key];return;}
    const days=[1,3,7][old.stage];const date=new Date(todayStr()+'T12:00:00');date.setDate(date.getDate()+days);
    const due=`${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,'0')}-${String(date.getDate()).padStart(2,'0')}`;
    state.reviewSchedule[key]={lesson:l.id,q:q.q,stage:old.stage+1,due};
  }
  let activeReview=[];
  function openReview(kind){
    const panel=$('#review-panel');if(!panel)return;
    let pool=[];
    const all=LESSONS.filter(l=>kind==='final'||kind==='wrong'||kind==='spaced'||l.moduleIndex===Number(kind));
    for(const l of all){const qs=l.gameQs.filter(q=>!l.gameFigure || q.opts.length>1);if(kind==='wrong')pool.push(...qs.filter(q=>(state.review[l.id]||[]).includes(q.q)).map(q=>({l,q})));else if(kind==='spaced')pool.push(...qs.filter(q=>{const v=state.reviewSchedule[`${l.id}::${q.q}`];return v&&v.due<=todayStr();}).map(q=>({l,q})));else pool.push(...mgShuffle(qs).slice(0,kind==='final'?1:2).map(q=>({l,q})));}
    activeReview=mgShuffle(pool);
    panel.innerHTML=activeReview.length?`<div class="space-y-3 mt-3">${activeReview.map(({l,q},i)=>`<div class="mg-rule"><div class="font-bold">${esc(l.title)} · ${esc(stripQNum(q.q))}</div><div class="grid gap-2 mt-2">${mgShuffle(q.opts).map(o=>{const [v,...t]=o.split('|');return `<button class="chip-btn" type="button" data-review-i="${i}" data-review-val="${esc(v)}">${esc(t.join('|'))}</button>`}).join('')}</div><div class="mt-2" data-review-fb="${i}"></div></div>`).join('')}<button type="button" id="btn-review-check" class="btn-tactile btn-primary text-sm">Conferir revisão</button><div id="review-result" role="status"></div></div>`:'<p class="text-sm mt-2">Nenhum erro registrado. Continue praticando!</p>';
    panel.dataset.kind=kind;delete panel.dataset.checked;panel.scrollIntoView({block:'nearest'});
  }
  function skillDisplay(){
    const vals=(activityState.answers.skill||'').split('|').filter(Boolean);
    const el=$('#skill-sequence');
    if(el)el.textContent=vals.join(' → ')||'Selecione as peças.';
    $$('[data-skill-opt]').forEach(b=>b.classList.toggle('selected',vals.includes(b.dataset.skillOpt)));
  }
  document.addEventListener('click',e=>{
    const t=e.target.closest('button');if(!t)return;
    if(t.dataset.mgStart){if(!mg||state.view!=='lab'||!mgGate(mg.lesson).ok)return;mg.timed=t.dataset.mgStart==='timed';mgStart();return;}
    if(t.id==='btn-mg-next'){mgNext();return;}
    if(t.id==='btn-mark-read'){const l=LESSONS[state.current];if(!state.readLessons.includes(l.id))state.readLessons.push(l.id);recordStudy();t.textContent='✓ Leitura registrada';return;}
    if(t.id==='btn-fix-check'){checkFix();return;}
    if(t.dataset.skillOpt!==undefined){const task=V29_PRACTICE[LESSONS[state.current].id];const vals=(activityState.answers.skill||'').split('|').filter(Boolean);if(task[1].includes('|')){if(!vals.includes(t.dataset.skillOpt))vals.push(t.dataset.skillOpt);activityState.answers.skill=vals.join('|');}else activityState.answers.skill=t.dataset.skillOpt;skillDisplay();persistActivity();return;}
    if(t.id==='btn-skill-clear'){delete activityState.answers.skill;const el=$('#skill-answer');if(el)el.value='';skillDisplay();$('#skill-feedback').textContent='';persistActivity();return;}
    if(t.id==='btn-skill-check'){const task=V29_PRACTICE[LESSONS[state.current].id],v=$('#skill-answer')?.value??activityState.answers.skill??'';activityState.answers.skill=v;const norm=x=>x.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/\s+/g,'');const ok=norm(v)===norm(task[1]);const fb=$('#skill-feedback');fb.textContent=ok?`✓ Correto! ${task[2]}`:`Revise e tente novamente. ${task[2]} Resposta esperada: ${task[1].split('|').join(' → ')}.`;fb.style.color=ok?'var(--accent-emerald)':'var(--ink-secondary)';if(v.trim())recordStudy();persistActivity();return;}
    if(t.dataset.reviewSet){openReview(t.dataset.reviewSet);return;}
    if(t.dataset.reviewI!==undefined){$$(`[data-review-i="${t.dataset.reviewI}"]`).forEach(b=>b.classList.toggle('selected',b===t));return;}
    if(t.id==='btn-review-check'){if(activeReview.some((_,i)=>!$(`[data-review-i="${i}"].selected`))){$('#review-result').textContent='Responda a todas as questões antes de conferir.';return;}let hit=0,answered=0;activeReview.forEach(({l,q},i)=>{const selected=$(`[data-review-i="${i}"].selected`);const ok=selected?.dataset.reviewVal===q.ans;const fb=$(`[data-review-fb="${i}"]`);if(selected)answered++;if(ok)hit++;fb.textContent=!selected?'Ainda sem resposta.':ok?'✓ Correto':`Revise: ${q.opts.find(o=>o.split('|')[0]===q.ans).split('|').slice(1).join('|')}. ${q.rule||''}`;if(selected&&!$('#review-panel').dataset.checked){const kind=$('#review-panel').dataset.kind;if(kind==='wrong'||kind==='spaced'){advanceReview(l,q,ok);}}});if(answered===activeReview.length){$('#review-panel').dataset.checked='1';t.disabled=true;}if(answered)recordStudy();$('#review-result').textContent=`${hit}/${activeReview.length} acertos (${Math.round(100*hit/activeReview.length)}%). ${hit/activeReview.length>=.7?'Objetivo de revisão atingido.':'Revise os tópicos indicados e tente uma nova rodada.'}`;saveState();return;}
  });
  document.addEventListener('input', e=>{if(e.target.id==='skill-answer'){activityState.answers.skill=e.target.value;persistActivity();}});
  document.addEventListener('click',e=>{if(e.target.closest('[data-q][data-val],[data-match-side],[data-match-clear],[data-match-unlink],[data-explore-part],[data-explore-region],[data-add-base],#btn-dna-backspace,#btn-dna-clear'))persistActivity();});
  document.addEventListener('input', e=>{if(e.target.id==='dna-answer-input')persistActivity();});
  window.addEventListener('pagehide',()=>{persistActivity();storeMission();});
  document.addEventListener('visibilitychange',()=>{if(document.hidden&&mg?.phase==='question'){mgClearTimers();mg.visibilityPaused=true;storeMission();}else if(!document.hidden&&mg?.visibilityPaused&&state.view==='lab'){mg.visibilityPaused=false;mgRenderQuestion(true);}});

  // Inicialização
  loadState();
  updateHUD();
  renderMain();
})();
