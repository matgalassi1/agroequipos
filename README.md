# Site institucional — AGROEQUIPOS | Avioeste

One-page em HTML, CSS e JS puros (sem build, sem dependências). Pode ser publicado
como está no Netlify, Vercel ou GitHub Pages: basta enviar a pasta inteira.

```
index.html          estrutura e textos de todas as seções
css/style.css       visual (cores e fontes nas variáveis do topo)
js/config.js        WhatsApp, Instagram, unidades  ← contatos
js/produtos.js      catálogo de equipamentos       ← produtos
js/main.js          menu, filtros, WhatsApp, mapa (não precisa editar)
img/placeholders/   imagens provisórias (trocar pelas fotos reais)
```

Para ver no computador: `npx serve .` ou `python3 -m http.server` e abra http://localhost:8000.

## Antes de publicar (checklist)

Procure no código por `[PREENCHER]`, `[CONFIRMAR]` e `[PLACEHOLDER]`. Na página,
esses trechos aparecem com fundo amarelo e borda tracejada.

- [ ] **WhatsApp**: número em `js/config.js` (`whatsappNumero`, só dígitos com 55 + DDD).
      Sem ele, os botões abrem `w.app/agroequipos`, que não aceita a mensagem
      “gostaria de um orçamento de: [produto]”.
- [ ] **Endereços** das 3 unidades: no HTML (seção “Onde estamos”), no JSON-LD do `<head>`
      e no campo `mapa` de `js/config.js`.
- [ ] **Horário** de atendimento (seção “Onde estamos” e rodapé).
- [ ] **Mapa com os 3 pontos**: crie no Google My Maps e cole a URL de incorporação
      em `data-mymaps` do `<iframe id="mapa">`.
- [ ] **História da empresa** e ano de início (seção “Quem Somos”).
- [ ] **Serviços**: confirmar a lista com o cliente e remover as etiquetas `[CONFIRMAR]`.
- [ ] **Catálogo**: revisar os itens marcados `CONFIRMAR` em `js/produtos.js`
      (segmentos dos controladores, AVICHAIN, bebedouro fixo e Flush IT12).
- [ ] **Galeria de obras**: fotos reais + cidade/segmento, com autorização dos clientes.
- [ ] **Depoimentos**: só reais e autorizados.
- [ ] **Logo**: substituir o logo em texto no header pelo arquivo da marca.
- [ ] **Domínio**: trocar `SEU-DOMINIO.com.br` (canonical, Open Graph, JSON-LD).
- [ ] **Imagem de compartilhamento**: `img/og-image.jpg` 1200x630.

## Fotos

As imagens em `img/placeholders/` são SVGs provisórios (leves, com o rótulo “[PLACEHOLDER]”).
Troque por fotos em **WebP**:

| Uso | Tamanho sugerido | Peso alvo |
|---|---|---|
| Hero / CTA | 1600 px de largura | até 200 KB |
| Segmentos, Quem Somos, galeria | 1200 px | até 120 KB |
| Produtos | 600 x 450 px | até 40 KB |

Converter: `cwebp -q 72 foto.jpg -o foto.webp` ou https://squoosh.app.
Fotos de produtos do catálogo da fabricante: usar com autorização da Corti Avioeste.

## Incluir um produto

Em `js/produtos.js`, copie uma linha e altere:

```js
{ nome: "Nome do produto", segmentos: ["aves", "suinos"], categoria: "ambiencia",
  descricao: "Uma linha.", imagem: "img/produtos/nome.webp" },
```

Categorias: `ambiencia`, `automacao`, `alimentacao`, `agua`, `matrizes`, `instalacoes`.
Para criar uma categoria nova, inclua-a em `CATEGORIAS` no mesmo arquivo.
