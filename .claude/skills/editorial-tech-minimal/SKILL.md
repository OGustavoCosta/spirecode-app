---
name: editorial-tech-minimal
description: Use ao criar ou redesenhar interfaces web no estilo minimalismo editorial tech: tipografia mono, bordas finas, bento grid e cantos com raio invertido (cutout).
---

# Editorial Tech Minimal

Estilo de interface que mistura minimalismo editorial (influência do Swiss Style), estética "dev" com tipografia monoespaçada, toques de neo-brutalismo suave e blocos grandes com cantos arredondados e recortes côncavos (inverted border radius). O resultado deve parecer sóbrio, técnico e premium, nunca genérico.

## Princípios

1. **Contenção.** Paleta curta, sem sombras, sem gradientes decorativos na UI. O impacto vem de escala, espaço e tipografia.
2. **Grid rígido.** Tudo alinhado a um grid de 12 colunas. Espaço em branco generoso entre seções.
3. **Tipografia mono como identidade.** Títulos, labels, botões e metadados em fonte monoespaçada.
4. **Blocos grandes com raio invertido.** Imagens e painéis principais são blocos arredondados com "abas" recortadas nos cantos, onde outros elementos se encaixam.
5. **Linhas finas.** Bordas de 1px e divisores substituem sombras e fundos coloridos.

## Tokens

```css
:root {
  /* cores */
  --paper: #F2F3EF;        /* fundo da página, off-white levemente frio */
  --ink: #111513;          /* texto principal */
  --ink-muted: #5E6661;    /* texto secundário */
  --line: #1115131F;       /* bordas e divisores (ink com ~12% de opacidade) */
  --forest: #0F2A22;       /* verde-escuro para rodapé, botões e destaques */
  --forest-ink: #E8EEE9;   /* texto sobre --forest */
  --accent: #3FA37A;       /* uso pontual: links, foco, ícones ativos */

  /* tipografia */
  --font-mono: "JetBrains Mono", "Space Mono", "IBM Plex Mono", ui-monospace, monospace;
  --font-body: var(--font-mono); /* opcional: trocar por uma grotesca (Inter Tight, Geist) em textos longos */

  /* forma */
  --r: 20px;               /* raio único do sistema; 14px no mobile */
  --border: 1px solid var(--line);

  /* espaçamento (escala de 8) */
  --s-1: 8px; --s-2: 16px; --s-3: 24px; --s-4: 32px; --s-6: 48px; --s-8: 64px; --s-12: 96px;
}
@media (max-width: 640px) { :root { --r: 14px; } }
```

Use um único valor de raio em todo o sistema. Raios diferentes quebram a coerência do estilo.

## Tipografia

- **Hero:** mono, peso regular ou medium, `font-size: clamp(2.5rem, 6vw, 5rem)`, `line-height: 1`, `letter-spacing: -0.02em`. Pode quebrar em várias linhas curtas.
- **Títulos de seção:** mono, maiúsculas, 14 a 16px, `letter-spacing: 0.04em`, com link "Ver todos" alinhado à direita na mesma linha.
- **Labels, tags e metadados:** mono, maiúsculas, 10 a 11px, `letter-spacing: 0.08em`, cor `--ink-muted`.
- **Corpo:** 14 a 16px, `line-height: 1.5`, largura máxima de ~60 caracteres.
- Nunca use mais de duas famílias tipográficas, mais a fonte do logotipo.

## Layout

- Container de `max-width: 1280px`, padding lateral de 24px (mobile) a 48px (desktop).
- Seções separadas por `--s-12` no desktop e `--s-8` no mobile.
- Composições em **bento grid**: blocos de tamanhos diferentes, mesmo raio, mesmo gap (`--s-2` ou `--s-3`).
- Alinhe textos à esquerda. Centralizar só em casos raros.

## Componentes

### Cards de recurso (faixa de destaques)
Grid de 4 colunas (2 no tablet, 1 no mobile). Cada card: `border: var(--border)`, sem raio ou com raio pequeno, sem sombra, fundo transparente. Ícone de linha dentro de um círculo com borda de 1px, título curto em mono e 2 a 3 linhas de texto em `--ink-muted`.

### Hero com recorte
Imagem grande ocupando o container, com `border-radius: var(--r)`. Uma aba recortada no canto superior direito (ver técnica abaixo) contém o título da seção e controles ("Ver todos", setas). Sobre a imagem: tags no topo, título grande em mono no canto superior esquerdo, texto curto e dois botões na parte inferior. Aplique um gradiente escuro sutil apenas onde houver texto, para garantir contraste.

### Tags / pills
Mono, maiúsculas, 10 a 11px, padding `4px 10px`, borda de 1px, `border-radius: 999px` ou `4px`. Sobre imagens: fundo branco translúcido ou `--paper`.

### Botões
- Primário: fundo `--forest`, texto `--forest-ink`, mono, padding `12px 20px`, raio pequeno (4 a 6px) ou nenhum.
- Secundário: transparente com borda de 1px.
- Hover: inverter cores ou deslocar uma seta `→` alguns pixels. Nada de sombras.

### Cards de conteúdo (artigos)
Imagem com `border-radius: var(--r)` e proporção fixa (`aspect-ratio: 4/3`). Abaixo: linha de categorias em mono pequeno, divisor de 1px e título de 2 linhas. Grid de 3 colunas no desktop, carrossel com scroll horizontal no mobile.

### Formulário
Inputs só com borda inferior (`border: 0; border-bottom: var(--border)`), label em mono pequeno acima, sem fundo. Botão de envio largura total, fundo `--forest`. Foco: borda inferior em `--accent`.

### Bloco de CTA com imagem
Imagem grande arredondada com título em mono sobre ela e um recorte no canto inferior direito onde entra um texto curto de apoio, sobre `--paper`.

### Rodapé
Bloco `--forest` com `border-radius: var(--r)` (ou ocupando a largura toda). Topo: endereço e contato à esquerda, navegação em mono maiúsculas à direita. Centro: **wordmark gigante ocupando toda a largura**. Base: copyright e links legais em mono pequeno.

Para o wordmark preencher exatamente a largura, use SVG:

```html
<svg class="wordmark" viewBox="0 0 1000 200" role="img" aria-label="Nome da marca">
  <text x="0" y="170" textLength="1000" lengthAdjust="spacingAndGlyphs"
        font-family="var(--font-mono)" font-size="200" fill="currentColor">marca</text>
</svg>
```
Se a marca tiver logotipo em SVG, use o arquivo do logo com `width: 100%`.

## Técnica: inverted border radius (aba recortada)

Para fundo de página sólido, use a aba com a cor da página e dois pseudo-elementos que criam as curvas côncavas:

```css
.cutout {
  position: relative;
  border-radius: var(--r);
  overflow: hidden;
}
.cutout__tab {
  position: absolute;
  top: 0;
  right: 0;
  background: var(--paper);
  padding: var(--s-2) var(--s-3);
  border-bottom-left-radius: var(--r);
}
.cutout__tab::before,
.cutout__tab::after {
  content: "";
  position: absolute;
  width: var(--r);
  height: var(--r);
  background: radial-gradient(
    circle at 0 100%,
    transparent calc(var(--r) - 0.5px),
    var(--paper) var(--r)
  );
  pointer-events: none;
}
.cutout__tab::before { top: 0; right: 100%; }  /* curva à esquerda da aba */
.cutout__tab::after  { top: 100%; right: 0; }  /* curva abaixo da aba */
```

Para recortes em outros cantos, espelhe as posições e o centro do `radial-gradient` (`circle at 100% 0`, `circle at 0 0` etc.).

Se o fundo atrás do bloco não for sólido (imagem, gradiente), não use a técnica acima. Gere a forma com `mask` usando um SVG com o path do bloco, ou `clip-path: path(...)` calculado em JS a partir das dimensões do elemento.

## Imagens

- Fotos grandes, com boa luz, tons naturais ou ilustrações com cores ricas. Elas carregam a cor do site.
- Sempre com `object-fit: cover` e o mesmo `--r`.
- Use imagens de placeholder neutras quando não houver conteúdo real; nunca deixe blocos vazios.

## Evite

- Sombras (`box-shadow`) em cards e botões.
- Gradientes coloridos, glassmorphism, neon.
- Muitas cores de destaque; `--accent` é pontual.
- Raios diferentes entre componentes.
- Emojis como ícones; use ícones de linha (Lucide, Phosphor) com stroke de 1.5px.
- Textos centralizados em blocos longos.

## Responsivo

- Mobile primeiro. Grids de 4 e 3 colunas viram 1 coluna ou carrossel horizontal.
- Abas recortadas continuam no mobile, com padding menor.
- Título do hero pode ficar menor, mas mantém a mono e as quebras curtas.
- O wordmark do rodapé continua ocupando a largura total.

## Checklist antes de entregar

- [ ] Todas as cores vêm dos tokens.
- [ ] Um único raio em todo o sistema.
- [ ] Títulos, labels e botões em mono.
- [ ] Nenhuma sombra.
- [ ] Pelo menos um bloco com raio invertido bem resolvido, sem serrilhado.
- [ ] Contraste AA em texto sobre imagens.
- [ ] Estados de hover e foco visíveis.
- [ ] Layout testado em 375px, 768px e 1280px.