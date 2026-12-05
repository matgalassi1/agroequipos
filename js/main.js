/* =====================================================================
   AGROEQUIPOS | Avioeste — comportamento do site
   Normalmente NÃO é preciso editar este arquivo:
   - contatos → js/config.js
   - produtos → js/produtos.js
   ===================================================================== */
(function () {
  "use strict";

  var CFG = window.SITE_CONFIG;
  var $ = function (sel, ctx) { return (ctx || document).querySelector(sel); };
  var $$ = function (sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); };

  /* ---------- WhatsApp ---------- */
  // Com número configurado: wa.me com mensagem pré-preenchida.
  // Sem número: cai no link curto (sem mensagem).
  function waLink(msg, numero) {
    var n = (numero || CFG.whatsappNumero || "").replace(/\D/g, "");
    if (!n) return CFG.whatsappLinkCurto;
    return "https://wa.me/" + n + "?text=" + encodeURIComponent(msg || CFG.msgPadrao);
  }
  if (!CFG.whatsappNumero) {
    console.warn("[config] whatsappNumero vazio: botões usam o link curto, sem mensagem pré-preenchida.");
  }

  // Todo elemento com data-wa vira link de WhatsApp (data-wa="" = mensagem padrão)
  $$("[data-wa]").forEach(function (el) {
    el.href = waLink(el.getAttribute("data-wa") || CFG.msgPadrao);
  });
  $$(".js-wa-exibicao").forEach(function (el) { el.textContent = CFG.whatsappExibicao; });

  /* ---------- Menu mobile ---------- */
  var toggle = $(".nav-toggle");
  var nav = $("#menu");
  function fecharMenu() {
    nav.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Abrir menu");
  }
  toggle.addEventListener("click", function () {
    var aberto = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(aberto));
    toggle.setAttribute("aria-label", aberto ? "Fechar menu" : "Abrir menu");
  });
  $$("a", nav).forEach(function (a) { a.addEventListener("click", fecharMenu); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && nav.classList.contains("is-open")) { fecharMenu(); toggle.focus(); }
  });

  /* ---------- Header com sombra ao rolar + link ativo no menu ---------- */
  var header = $(".header");
  window.addEventListener("scroll", function () {
    header.classList.toggle("is-scrolled", window.scrollY > 10);
  }, { passive: true });

  if ("IntersectionObserver" in window) {
    var links = {};
    $$(".nav ul a").forEach(function (a) { links[a.getAttribute("href").slice(1)] = a; });
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting && links[en.target.id]) {
          $$(".nav ul a").forEach(function (a) { a.classList.remove("is-active"); });
          links[en.target.id].classList.add("is-active");
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    Object.keys(links).forEach(function (id) { var s = document.getElementById(id); if (s) obs.observe(s); });
  }

  /* ---------- Catálogo ---------- */
  var PRODUTOS = window.PRODUTOS || [];
  var CATEGORIAS = window.CATEGORIAS || {};
  var SEGMENTOS = window.SEGMENTOS || {};
  var ICONE_CAT = { ambiencia: "i-fan", automacao: "i-cpu", alimentacao: "i-silo", agua: "i-drop", matrizes: "i-egg", instalacoes: "i-grid" };
  var ICONE_SEG = { aves: "i-chicken", suinos: "i-pig", bovinos: "i-cow" };
  var ROTULO_SEG = { aves: "Aves", suinos: "Suínos", bovinos: "Bovinos" };
  var filtro = { segmento: "todos", categoria: "todas" };

  var elSeg = $("#filtro-segmento");
  var elCat = $("#filtro-categoria");
  var elCatalogo = $("#catalogo");
  var elContagem = $("#catalogo-contagem");

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function icone(id) { return '<svg class="ico" aria-hidden="true"><use href="#' + id + '"/></svg>'; }

  function chip(valor, rotulo, ativo, iconeId, qtd) {
    return '<button type="button" class="chip" data-valor="' + valor + '" aria-pressed="' + ativo + '">' +
      (iconeId ? icone(iconeId) : "") + esc(rotulo) +
      (qtd !== undefined ? ' <small>(' + qtd + ')</small>' : "") + "</button>";
  }

  function doSegmento(p) { return filtro.segmento === "todos" || p.segmentos.indexOf(filtro.segmento) > -1; }

  function renderFiltros() {
    var html = chip("todos", "Todos", filtro.segmento === "todos");
    Object.keys(SEGMENTOS).forEach(function (k) {
      html += chip(k, ROTULO_SEG[k] || SEGMENTOS[k], filtro.segmento === k, ICONE_SEG[k]);
    });
    elSeg.innerHTML = html;

    // Categorias: só as que têm itens no segmento escolhido, com contagem
    var base = PRODUTOS.filter(doSegmento);
    var cats = Object.keys(CATEGORIAS).filter(function (c) {
      return base.some(function (p) { return p.categoria === c; });
    });
    if (filtro.categoria !== "todas" && cats.indexOf(filtro.categoria) === -1) filtro.categoria = "todas";
    html = chip("todas", "Todas as categorias", filtro.categoria === "todas", null, base.length);
    cats.forEach(function (c) {
      var n = base.filter(function (p) { return p.categoria === c; }).length;
      html += chip(c, CATEGORIAS[c], filtro.categoria === c, null, n);
    });
    elCat.innerHTML = html;
  }

  function cardProduto(p) {
    // Sem foto: mostra o ícone da categoria no lugar
    var img = p.imagem
      ? '<img src="' + esc(p.imagem) + '" alt="' + esc(p.nome) + '" width="600" height="450" loading="lazy" decoding="async">'
      : '<svg aria-hidden="true"><use href="#' + (ICONE_CAT[p.categoria] || "i-box") + '"/></svg>';
    var segs = p.segmentos.map(function (s) { return "<span>" + esc(ROTULO_SEG[s] || s) + "</span>"; }).join("");
    return '<article class="produto">' +
      '<div class="produto__img">' + img + "</div>" +
      '<div class="produto__body">' +
        '<h4 class="produto__nome">' + esc(p.nome) + "</h4>" +
        '<p class="produto__desc">' + esc(p.descricao) + "</p>" +
        '<div class="produto__segs">' + segs + "</div>" +
        '<a class="btn btn--cta" href="' + esc(waLink(CFG.msgProduto + p.nome)) + '" target="_blank" rel="noopener" aria-label="Quero orçamento: ' + esc(p.nome) + '">' +
          icone("i-whatsapp") + " Quero orçamento</a>" +
      "</div></article>";
  }

  function renderCatalogo() {
    var lista = PRODUTOS.filter(function (p) {
      return doSegmento(p) && (filtro.categoria === "todas" || p.categoria === filtro.categoria);
    });
    // Agrupa por categoria, na ordem de CATEGORIAS
    var html = "";
    Object.keys(CATEGORIAS).forEach(function (c) {
      var itens = lista.filter(function (p) { return p.categoria === c; });
      if (!itens.length) return;
      html += '<div class="cat-grupo"><h3 class="cat-grupo__titulo">' + icone(ICONE_CAT[c] || "i-box") + esc(CATEGORIAS[c]) + "</h3>" +
        '<div class="produtos">' + itens.map(cardProduto).join("") + "</div></div>";
    });
    elCatalogo.innerHTML = html || "<p>Nenhum equipamento encontrado para este filtro.</p>";
    var segTxt = filtro.segmento === "todos" ? "" : " em " + SEGMENTOS[filtro.segmento];
    elContagem.textContent = lista.length + (lista.length === 1 ? " equipamento" : " equipamentos") + segTxt + ".";
  }

  function atualizar() { renderFiltros(); renderCatalogo(); }

  elSeg.addEventListener("click", function (e) {
    var b = e.target.closest(".chip"); if (!b) return;
    filtro.segmento = b.getAttribute("data-valor");
    atualizar();
  });
  elCat.addEventListener("click", function (e) {
    var b = e.target.closest(".chip"); if (!b) return;
    filtro.categoria = b.getAttribute("data-valor");
    atualizar();
  });

  // Cards de segmento: aplicam o filtro (o href="#equipamentos" faz a rolagem)
  $$("[data-segmento]").forEach(function (card) {
    card.addEventListener("click", function () {
      filtro.segmento = card.getAttribute("data-segmento");
      filtro.categoria = "todas";
      atualizar();
    });
  });

  atualizar();

  /* ---------- Unidades e mapa ---------- */
  var mapa = $("#mapa");
  var myMaps = mapa.getAttribute("data-mymaps");
  function urlMapa(busca) { return "https://www.google.com/maps?q=" + encodeURIComponent(busca) + "&output=embed"; }
  function mostrarUnidade(chave) {
    var u = CFG.unidades[chave]; if (!u) return;
    mapa.src = urlMapa(u.mapa);
    mapa.title = "Mapa da unidade " + u.cidade;
    $$(".unidade").forEach(function (el) { el.classList.toggle("is-ativa", el.getAttribute("data-unidade") === chave); });
  }

  $$(".unidade").forEach(function (card) {
    var chave = card.getAttribute("data-unidade");
    var u = CFG.unidades[chave]; if (!u) return;
    $(".js-rota", card).href = "https://www.google.com/maps/dir/?api=1&destination=" + encodeURIComponent(u.mapa);
    $(".js-wa-unidade", card).href = waLink("Olá! Vi o site e gostaria de falar com a unidade de " + u.cidade + ".", u.whatsapp);
    var btn = $(".js-mapa", card);
    if (myMaps) { btn.hidden = true; } else {
      btn.addEventListener("click", function () { mostrarUnidade(chave); mapa.scrollIntoView({ behavior: "smooth", block: "center" }); });
    }
  });

  // Só carrega o iframe quando a seção chega perto da tela (economiza dados no celular)
  function carregarMapa() {
    if (mapa.src) return;
    if (myMaps) mapa.src = myMaps; else mostrarUnidade(Object.keys(CFG.unidades)[0]);
  }
  if ("IntersectionObserver" in window) {
    var mo = new IntersectionObserver(function (en) {
      if (en[0].isIntersecting) { carregarMapa(); mo.disconnect(); }
    }, { rootMargin: "300px" });
    mo.observe(mapa);
  } else { carregarMapa(); }

  /* ---------- Ano no rodapé ---------- */
  $("#ano").textContent = new Date().getFullYear();
})();
