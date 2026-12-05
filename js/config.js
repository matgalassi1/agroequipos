/* =====================================================================
   CONFIGURAÇÃO DO SITE — edite aqui os contatos
   ---------------------------------------------------------------------
   Tudo que for contato (WhatsApp, Instagram, endereços) fica neste arquivo
   para não precisar mexer no HTML nem no main.js.
   ===================================================================== */
window.SITE_CONFIG = {
  /* [CONFIRMAR] Número do WhatsApp com DDI + DDD, só dígitos.
     Ex.: "5519999999999". Enquanto estiver vazio, os botões usam o link curto
     abaixo (que NÃO aceita mensagem pré-preenchida). */
  whatsappNumero: "",

  /* Link curto atual (usado só como alternativa enquanto o número acima estiver vazio) */
  whatsappLinkCurto: "https://w.app/agroequipos",

  /* [CONFIRMAR] Como o número aparece escrito na tela */
  whatsappExibicao: "[CONFIRMAR NÚMERO]",

  instagram: "https://www.instagram.com/avioesteagroequipos/",
  instagramUser: "@avioesteagroequipos",

  /* Mensagens padrão do WhatsApp */
  msgPadrao: "Olá! Vi o site e gostaria de falar com um especialista.",
  msgProduto: "Olá! Vi no site e gostaria de um orçamento de: ",

  /* Unidades (a chave é o data-unidade dos cards em index.html).
     - mapa: o que o Google Maps deve buscar. [PREENCHER] Troque a cidade pelo
       endereço completo, ex.: "Rua Tal, 123 - Centro, Amparo - SP".
     - whatsapp: número próprio da unidade (só dígitos). Vazio = usa o geral.
     O endereço exibido na tela fica no HTML (seção "Onde estamos") e no
     JSON-LD do <head>. */
  unidades: {
    amparo:    { cidade: "Amparo",     mapa: "Amparo, SP",     whatsapp: "" },
    mococa:    { cidade: "Mococa",     mapa: "Mococa, SP",     whatsapp: "" },
    saocarlos: { cidade: "São Carlos", mapa: "São Carlos, SP", whatsapp: "" }
  }
};
