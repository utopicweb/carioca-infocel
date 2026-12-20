# Design System — Sua Loja Cell

## Cores
- Fundo: preto premium `#050505` / `#0a0a0a`
- Superfície/card: `#111111` com borda `#1f1f1f`
- Destaque: vermelho `#E31B23` (herdado da base Way; trocar se o lojista tiver outra cor)
- Texto: branco `#ffffff`, secundário `#a3a3a3`

## Tipografia
- Títulos: condensada pesada, caixa alta, tracking apertado (Anton ou similar)
- Corpo: sans limpa (Inter ou similar)
- Hero: título em 2 linhas, maior que o resto, 1 palavra no destaque

## Espaçamento
- Respiro generoso entre seções (96px desktop / 64px mobile)
- Container máximo 1200px, padding lateral 24px
- Nada colado: card com padding interno mínimo 20px

## Componentes
- Botão primário: pill, fundo destaque, texto branco, hover escurece
- Botão WhatsApp: pill verde só no CTA de contato ou destaque da marca — manter 1 cor de ação por tela
- Card de produto: fundo escuro, imagem centralizada, nome, preço grande, botão "Ver detalhes"/"Chamar no WhatsApp"
- Card de categoria: ícone/emoji não; usar título forte + descrição curta + seta
- Menu: fixo, fundo preto translúcido com blur, nome da loja + links + botão WhatsApp

## Regras
- Sem seção branca, sem azul chapado de IA, sem 3D exagerado
- Mobile primeiro no teste: hero cabe sem rolar demais, botões empilhados
- Texto curto e legível, português do Brasil


## Atualização — Tech Premium
Preto/grafite institucional, branco comercial, azul de destaque. Sora em títulos, Manrope em textos. Hero Three.js com portal azul e smartphone procedural desmontando/reconstruindo no scroll (GSAP ScrollTrigger), menu desde o início, pular introdução e `prefers-reduced-motion`.
