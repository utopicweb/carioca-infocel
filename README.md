# carioca-infocel

Site conceito premium para loja de celular no Carioca, no padrão da base Way Suplementos. Nome da loja ainda provisório (**Sua Loja Cell**) até Erick confirmar o nome real. Sem vínculo oficial com nenhuma loja, sem venda dentro do site: checkout e conta são vitrines bloqueadas de conceito.

Stack igual à da Way, **sem WooCommerce por enquanto**: Next.js + React + Tailwind CSS, catálogo 100% local e editável.

## Rodar no teu PC

Um comando por vez, na pasta do projeto:

```bash
npm install
```

```bash
npm run dev
```

Depois abre http://localhost:3000 no navegador.

Conferir se compila:

```bash
npm run build
```

## Estrutura

```
carioca-infocel/
├── docs/          BRIEFING.md, REFERENCIAS.md, DESIGN_SYSTEM.md
├── public/        imagens e mídia de exemplo
├── src/
│   ├── app/       páginas (home, loja, produto, sacola, contato...)
│   ├── components/ componentes do site
│   ├── data/      nome/WhatsApp da loja e produtos de exemplo
│   └── lib/       utilidades e sacola
├── components/    reservado (componentes vivem em src/components)
├── package.json
└── README.md
```

## Editar ao fechar com o lojista

- Nome, WhatsApp e Instagram: `src/data/store-config.ts`
- Produtos, serviços e preços de exemplo: `src/data/fallback-products.ts`
- Imagens de exemplo: `public/images/` (trocar por fotos reais)
- Cor de destaque atual: vermelho herdado da base (decidir com o lojista)
- Briefing, referências e engenharia reversa: `docs/`

Categorias: celulares, acessórios, assistência (troca de tela/bateria) e seminovos revisados.

Pendente: nome real da loja, cor definitiva, WhatsApp/Instagram reais, produtos e preços reais, fotos reais, endereço e horário. Sem push nem deploy sem autorização de Erick.


## Cariocas Infocel — protótipo atual
Next.js App Router + TypeScript + Tailwind + GSAP ScrollTrigger + Three.js + Lucide. Rode `npm install` e `npm run dev`. Loja apenas de acessórios, carrinho funcional e checkout demonstrativo.
