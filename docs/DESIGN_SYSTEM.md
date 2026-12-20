# CARIOCAS INFOCEL — DESIGN SYSTEM
## TECH PREMIUM — Tecnologia em movimento
Experiência digital premium, tecnologia, confiança e praticidade. Dois ambientes: **Dark Experience** (marca/hero cinematográfica) e **Light Commerce** (catálogo/compra), com transição gradual e intencional.

## 1. Conceito
Tecnologia e inovação, confiança e profissionalismo, sofisticação sem exageros, clareza comercial, movimento e profundidade.

## 2. Cores (provisórias até o logo oficial)
| Token | Valor | Uso |
|---|---|---|
| `--color-brand` | `#1769FF` | Botões, links, destaque |
| `--color-luminous` | `#398BFF` | Portal, iluminação, efeitos |
| `--color-ink` | `#101114` | Hero e seções institucionais |
| `--color-graphite` | `#252932` | Cards/superfícies escuras |
| `--color-white` | `#FFFFFF` | Loja e superfícies comerciais |
| `--color-surface` | `#F4F6F8` | Fundos secundários |
| `--color-muted` | `#8A929F` | Textos auxiliares |
| `--color-text` | `#171A20` | Títulos/textos da loja |
Regras: azul é destaque, não fundo dominante; branco facilita leitura e destaca produtos; preto cria profundidade/autoridade; nunca sacrificar contraste.

## 3. Tipografia
- **Sora**: títulos, hero, grandes mensagens. Hero H1 64–88px, H1 interno 48–56, H2 36–44, H3 24–30, H4 18–22.
- **Manrope**: parágrafos, menus, produtos, preços, botões, formulários. Texto 16–18px, auxiliar 14, labels 12–13. Mobile reduz proporcionalmente; evitar caixa alta longa.

## 4. Grid e espaçamento
Escala 4/8: `--space-1..32` = 4,8,12,16,24,32,48,64,96,128px. Container 90% até **1440px** (`.ds-container`). Grid 12 colunas desktop, 8 tablet, 4 mobile, gutter 24px desktop, seções com respiro generoso.

## 5. Bordas, cantos e sombras
Botões/inputs 8px, cards/imagens 12px, modais 16px, especiais 24px. Sombras leves/naturais; brilho azul só em elementos especiais (portal/interações).

## 6. Botões
Primário azul sólido/branco, secundário transparente contornado, terciário texto+ícone. Altura 48–52px, padding horizontal 20–24px. Hover: leve elevação+luminosidade; focus visível; active: leve redução. Classes: `.btn .btn-primary .btn-secondary .btn-tertiary`.

## 7. Cards de produto
Fundo branco (`.card`), foto em destaque em proporção padronizada, nome/preço com hierarquia, botão de compra visível, hover com zoom discreto, sem excesso de informação. Badge "DEMONSTRAÇÃO" nos preços fictícios.

## 8. Componentes globais
Header/navegação, menu mobile, botões, links, cards de produto/categoria/assistência/unidade, inputs, busca, filtros, carrinho, modal, breadcrumbs, footer, estados vazios/erro — reutilizáveis, com variantes e estados.

## 9. Header e navegação
Desktop: logo esquerda, navegação central, busca/conta/carrinho direita; **transparente no hero, claro na loja**, transição suave ao rolar. Mobile: logo, menu, carrinho acessível, menu lateral/tela cheia, toque confortável.

## 10. Hero e animações
Sequência desenhada por Erick (20/12/2026), com **texto explicando cada fase** (Sora/Manrope, CTA loja/assistência trocando o destaque): 1) portal azul abre atrás do telefone; 2) acessórios (capas, fone, carregador, cabo) saem do portal e flutuam ao redor — **vende acessório**; 3) acessórios voltam e se escondem atrás do telefone; 4) telefone deita; 5) **desmontagem para cima em coluna vertical** (tela no topo, bateria, placa, câmeras, componentes — nada para os lados) — **assistência técnica**. Three.js + GSAP ScrollTrigger + CSS. Movimento: rápido 150–250ms, comum 300–500, destaque 600–1000, easing suave. Controlável, responsiva, não bloqueia a loja, menu desde o início, pular introdução, `prefers-reduced-motion` (fase estática com acessórios ao redor).

## 11. Ícones
Lucide React, traços consistentes, 20/24px, sem misturar bibliotecas, sem emoji como ícone.

## 12. Responsividade
Desktop experiência completa; tablet adaptado/animações simplificadas; mobile prioridade navegação/compra; mobile básico animações reduzidas/assets leves. Hero com composição própria no celular.

## 13. Acessibilidade
Contraste, teclado, foco visível, alt em imagens, labels, botões com nome acessível, `prefers-reduced-motion`, não depender só de cor. Texto principal ≥16px sempre que possível.

## 14. Consistência
Sem novas cores sem justificativa; sem misturar estilos de card/botão; sombras/gradientes/animações com propósito; espaçamento e hierarquia padronizados; identidade consistente; priorizar compra; não inventar informações oficiais.

## 15. Implementação
Tokens CSS centralizados em `src/app/globals.css` (`:root` + `@theme`), sem valores visuais arbitrários nos componentes. Alterar a identidade = alterar os tokens. Validar header, botões/cards e hero antes de avançar.

## Pendências da empresa
Logo em alta resolução/vetor, tom exato do azul, fotos reais das lojas e produtos, lista oficial de unidades, informações institucionais. Escolhas provisórias não são identidade oficial.
