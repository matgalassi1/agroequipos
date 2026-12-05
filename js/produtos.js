/* =====================================================================
   CATÁLOGO DE EQUIPAMENTOS (vitrine, SEM preço)
   ---------------------------------------------------------------------
   Para INCLUIR um produto, copie uma linha e altere os campos:
     nome      → nome exibido (também vai na mensagem do WhatsApp)
     segmentos → um ou mais de: "aves", "suinos", "bovinos"
     categoria → uma das chaves de CATEGORIAS logo abaixo
     descricao → uma linha curta
     imagem    → caminho da foto, ex.: "img/produtos/exaustor-avifan-53.webp"
                 (vazio = mostra um ícone no lugar da foto)
   Fotos: use WebP, ~600x450 px, até ~40 KB. Fonte sugerida: catálogo
   da fabricante (com autorização) ou fotos próprias de obras.

   Itens marcados com "CONFIRMAR" tiveram o segmento ou a descrição
   deduzidos pelo nome: revise com a equipe técnica.
   ===================================================================== */

window.CATEGORIAS = {
  ambiencia:   "Ambiência e ventilação",
  automacao:   "Automação e controle",
  alimentacao: "Alimentação e armazenagem de ração",
  agua:        "Água e bebedouros",
  matrizes:    "Matrizes e produção de ovos",
  instalacoes: "Instalações para suínos"
};

window.SEGMENTOS = {
  aves:    "Avicultura",
  suinos:  "Suinocultura",
  bovinos: "Bovinocultura"
};

const TODOS = ["aves", "suinos", "bovinos"];

window.PRODUTOS = [
  /* ---------- Ambiência e ventilação ---------- */
  { nome: 'Exaustor Avifan 36"', segmentos: TODOS, categoria: "ambiencia", descricao: "Exaustor para renovação de ar e ventilação de instalações.", imagem: "" },
  { nome: 'Exaustor Avifan 53"', segmentos: TODOS, categoria: "ambiencia", descricao: "Exaustor para ventilação de galpões de médio e grande porte.", imagem: "" },
  { nome: 'Exaustor Avifan 57"', segmentos: TODOS, categoria: "ambiencia", descricao: "Exaustor de grande diâmetro para ventilação tipo túnel.", imagem: "" },
  { nome: 'Exaustor de Velocidade Variável 57"', segmentos: TODOS, categoria: "ambiencia", descricao: "Velocidade ajustável conforme a necessidade de ventilação.", imagem: "" },
  { nome: 'Exaustor EAS H3P 53"', segmentos: TODOS, categoria: "ambiencia", descricao: "Exaustor para sistemas de ventilação de galpões.", imagem: "" },
  { nome: 'Exaustor EAC 53"', segmentos: TODOS, categoria: "ambiencia", descricao: "Exaustor para sistemas de ventilação de galpões.", imagem: "" },
  { nome: 'Ventilador Avifan 57"', segmentos: TODOS, categoria: "ambiencia", descricao: "Ventilação para conforto térmico dos animais.", imagem: "" },
  { nome: "Ventilador 3 Hélices Plásticas", segmentos: TODOS, categoria: "ambiencia", descricao: "Ventilador com hélices plásticas para movimentação de ar.", imagem: "" },
  { nome: "Circulador de Ar Avifan", segmentos: TODOS, categoria: "ambiencia", descricao: "Circula e homogeneíza o ar dentro da instalação.", imagem: "" },
  { nome: "Sistema de Resfriamento Evaporativo AVICOOLING / Cooling", segmentos: TODOS, categoria: "ambiencia", descricao: "Resfria o ar de entrada por evaporação nos dias quentes.", imagem: "" },
  { nome: "Bicos de nebulização (baixa, média e alta pressão)", segmentos: TODOS, categoria: "ambiencia", descricao: "Nebulização para redução de temperatura no ambiente.", imagem: "" },
  { nome: "Túnel Door Avioeste", segmentos: ["aves", "suinos"], categoria: "ambiencia", descricao: "Portas de entrada de ar para ventilação tipo túnel.", imagem: "" },
  { nome: "Máquina para Túnel Door", segmentos: ["aves", "suinos"], categoria: "ambiencia", descricao: "Acionamento de abertura e fechamento do túnel door.", imagem: "" },
  { nome: "Inlets plásticos de teto", segmentos: ["aves", "suinos"], categoria: "ambiencia", descricao: "Entradas de ar pelo teto para ventilação mínima.", imagem: "" },
  { nome: "Inlets plásticos laterais", segmentos: ["aves", "suinos"], categoria: "ambiencia", descricao: "Entradas de ar laterais para ventilação mínima.", imagem: "" },
  { nome: "Cortinas Avioeste", segmentos: TODOS, categoria: "ambiencia", descricao: "Fechamento lateral para controle de ventilação e temperatura.", imagem: "" },
  { nome: "Filtro de luz para entrada de ar", segmentos: ["aves"], categoria: "ambiencia", descricao: "Reduz a entrada de luz externa pelas entradas de ar.", imagem: "" },
  { nome: "Filtro de luz para exaustor", segmentos: ["aves"], categoria: "ambiencia", descricao: "Reduz a entrada de luz externa pelos exaustores.", imagem: "" },

  /* ---------- Automação e controle ---------- */
  // CONFIRMAR: segmentos atendidos pelos controladores
  { nome: "Controlador MAXIMUS", segmentos: ["aves", "suinos"], categoria: "automacao", descricao: "Controle automático de ambiência da instalação.", imagem: "" },
  { nome: "Controlador Smaai 4", segmentos: ["aves", "suinos"], categoria: "automacao", descricao: "Controlador para automação de ambiência.", imagem: "" },
  { nome: "Controlador Smaai 5", segmentos: ["aves", "suinos"], categoria: "automacao", descricao: "Controlador para automação de ambiência.", imagem: "" },
  { nome: "Painéis elétricos", segmentos: TODOS, categoria: "automacao", descricao: "Comando e proteção elétrica dos equipamentos do galpão.", imagem: "" },
  { nome: "Dimmer Avilamp 220", segmentos: ["aves"], categoria: "automacao", descricao: "Controle de intensidade da iluminação do aviário.", imagem: "" },

  /* ---------- Alimentação e armazenagem de ração ---------- */
  { nome: "Silo metálico", segmentos: TODOS, categoria: "alimentacao", descricao: "Armazenagem de ração a granel na propriedade.", imagem: "" },
  { nome: "Saída de silo plástica", segmentos: TODOS, categoria: "alimentacao", descricao: "Saída de ração na base do silo.", imagem: "" },
  { nome: "Acionamento de linha de silo", segmentos: TODOS, categoria: "alimentacao", descricao: "Motorização da linha que leva a ração do silo ao galpão.", imagem: "" },
  // CONFIRMAR: AVICHAIN também atende suínos?
  { nome: "AVICHAIN – sistema de transporte de ração", segmentos: ["aves"], categoria: "alimentacao", descricao: "Transporte de ração até os comedouros.", imagem: "" },
  { nome: "Sistema de distribuição de ração", segmentos: ["aves", "suinos"], categoria: "alimentacao", descricao: "Distribuição automática de ração ao longo do galpão.", imagem: "" },
  // Avicultura
  { nome: "Comedouro Sintesi", segmentos: ["aves"], categoria: "alimentacao", descricao: "Comedouro para linhas automáticas de aviário.", imagem: "" },
  { nome: "Comedouro automático Avioeste / Corti Única", segmentos: ["aves"], categoria: "alimentacao", descricao: "Comedouro automático para frangos de corte.", imagem: "" },
  { nome: "Comedouro automático para peru", segmentos: ["aves"], categoria: "alimentacao", descricao: "Comedouro automático dimensionado para perus.", imagem: "" },
  { nome: "Comedouros tubulares (4 a 25 kg)", segmentos: ["aves"], categoria: "alimentacao", descricao: "Comedouros tubulares em capacidades de 4 a 25 kg.", imagem: "" },
  { nome: "Avifeeder – comedouro calha suspenso", segmentos: ["aves"], categoria: "alimentacao", descricao: "Comedouro tipo calha suspenso.", imagem: "" },
  { nome: "Comedouro prato Sintesi macho", segmentos: ["aves"], categoria: "alimentacao", descricao: "Comedouro tipo prato para machos reprodutores.", imagem: "" },
  { nome: "Conjunto moega matriz", segmentos: ["aves"], categoria: "alimentacao", descricao: "Conjunto de moega para linhas de matrizes.", imagem: "" },
  { nome: "Conjunto calha macho", segmentos: ["aves"], categoria: "alimentacao", descricao: "Conjunto de calha para alimentação de machos.", imagem: "" },
  { nome: "Moega plástica", segmentos: ["aves"], categoria: "alimentacao", descricao: "Moega plástica para linhas de alimentação.", imagem: "" },
  { nome: "Acionamento com redutor", segmentos: ["aves"], categoria: "alimentacao", descricao: "Motorredutor para acionamento das linhas de comedouro.", imagem: "" },
  // Suinocultura
  { nome: "Comedouro para maternidade INOX", segmentos: ["suinos"], categoria: "alimentacao", descricao: "Comedouro em aço inox para porcas em lactação.", imagem: "" },
  { nome: "Comedouro circular INOX para leitão", segmentos: ["suinos"], categoria: "alimentacao", descricao: "Comedouro circular em inox para leitões.", imagem: "" },
  { nome: "Comedouros de creche", segmentos: ["suinos"], categoria: "alimentacao", descricao: "Modelos horizontal (parafusado/soldado), alongado e bandeja plástica.", imagem: "" },
  { nome: "Comedouros de terminação", segmentos: ["suinos"], categoria: "alimentacao", descricao: "Modelos horizontal (parafusado/soldado), alongado e bandeja plástica.", imagem: "" },
  { nome: "Comedouro Wean to Finish", segmentos: ["suinos"], categoria: "alimentacao", descricao: "Um comedouro do desmame ao abate.", imagem: "" },
  { nome: "Dosificador individual", segmentos: ["suinos"], categoria: "alimentacao", descricao: "Dosagem individual de ração.", imagem: "" },
  { nome: "Dosificador Drops", segmentos: ["suinos"], categoria: "alimentacao", descricao: "Dosagem de ração por animal.", imagem: "" },
  { nome: "Estação de livre acesso", segmentos: ["suinos"], categoria: "alimentacao", descricao: "Para matrizes em gestação coletiva.", imagem: "" },

  /* ---------- Água e bebedouros ---------- */
  { nome: "Bebedouro pendular", segmentos: ["aves"], categoria: "agua", descricao: "Bebedouro pendular para aviários.", imagem: "" },
  { nome: "Bebedouro chupeta INOX para terminação", segmentos: ["suinos"], categoria: "agua", descricao: "Bebedouro tipo chupeta em inox para terminação.", imagem: "" },
  // CONFIRMAR: segmento do bebedouro fixo
  { nome: "Bebedouro fixo INOX com regulagem de altura", segmentos: ["suinos"], categoria: "agua", descricao: "Bebedouro em inox com altura ajustável.", imagem: "" },
  // CONFIRMAR: segmento e descrição do Flush IT12
  { nome: "Flush IT12", segmentos: ["suinos"], categoria: "agua", descricao: "[CONFIRMAR descrição e segmento]", imagem: "" },

  /* ---------- Matrizes e produção de ovos ---------- */
  { nome: "Ninho automático Avioeste", segmentos: ["aves"], categoria: "matrizes", descricao: "Ninho automático para matrizes.", imagem: "" },
  { nome: "Esteira transportadora de ovos", segmentos: ["aves"], categoria: "matrizes", descricao: "Leva os ovos dos ninhos até a coleta.", imagem: "" },

  /* ---------- Instalações para suínos ---------- */
  { nome: "Piso vazado para creche", segmentos: ["suinos"], categoria: "instalacoes", descricao: "Piso vazado para baias de creche.", imagem: "" },
  { nome: "Piso fechado para creche", segmentos: ["suinos"], categoria: "instalacoes", descricao: "Piso fechado para baias de creche.", imagem: "" },
  { nome: "Piso para matrizes", segmentos: ["suinos"], categoria: "instalacoes", descricao: "Piso para instalações de matrizes.", imagem: "" },
  { nome: "Regulagem manual coletiva", segmentos: ["suinos"], categoria: "instalacoes", descricao: "Regulagem manual coletiva para instalações de suínos.", imagem: "" }
];
