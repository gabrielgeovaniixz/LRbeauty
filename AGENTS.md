# Liliane Ramos Beauty Clinic

Sobrancelhas e estética facial no Riacho Fundo I, DF. Os textos são profissionais e diretos, com o vocabulário da estética: sem metáforas, trocadilhos ou frases de efeito (pedido do cliente). A assinatura visual é a linha de LED da parede da recepção, traçada sobre a foto real (`src/lib/led.ts`, `src/components/Led.tsx`). Ela aparece na abertura, na sala, no contorno do espelho e nas etapas do atendimento.

## Stack
- Next.js (App Router), TypeScript, Tailwind CSS v4 e `framer-motion`.
- O app fica dentro de `<MotionConfig reducedMotion="user">` (`src/components/motion.tsx`).
- Tailwind v4: `@tailwindcss/postcss` em `postcss.config.mjs`; `@import "tailwindcss"` e `@theme inline` em `src/app/globals.css`.
- Todo dado da marca mora em `src/lib/site.ts`. Não escreva telefone, preço ou nome direto no componente.
- `vercel.json` fixa o framework como Next.js, porque o site anterior era HTML estático.

```
npm install
npm run dev      # http://localhost:4101
npm run lint && npm run typecheck && npm run build
```

## Tipografia
- `--font-display`: Belleza, próxima do letreiro dourado da parede. Só tem um peso; o contraste vem do tamanho.
- `--font-sans`: Albert Sans, corpo.
- `--font-mono`: DM Mono, para preços, duração e a ficha do pedido.

## Paleta
Tirada das fotos da clínica: parede rosa, corredor bege, letreiro dourado.

| Papel | Token | Valor |
|---|---|---|
| Fundo principal | `rosa` | `#fcf3ee` |
| Superfície secundária | `rosa-2` | `#f5ddd5` |
| Parede | `parede` | `#e8a39d` e o degradê `.parede` |
| Ação e seleção | `rubi` | `#9c2f42` |
| Texto e fundo inverso | `espresso` | `#331a1c` |
| Texto secundário | `cafe` | `#76504d` |
| Linhas | `ouro` | `#a8763a` |
| Letreiro | `.letreiro` | degradê dourado, só em nome gigante |

## Seções
Abertura com o nome atrás do retrato, frase que acende, sala com LED (`Space`), procedimentos em volta da Liliane (`Services`), antes e depois (`Compare`), galeria (`Results`), história (`About`), etapas e dúvidas (`Care`), contato (`Contact`).

## Física de motion
Gesto de pincel: sai rápido, assenta devagar, nunca quica. `ease [0.22, 1, 0.36, 1]`, 0,5 a 1,2 s. Abertura sutil em até 1,1 s; as demais seções podem ser mais marcantes.

## Regras anti-estética genérica
1. Nada de grids simétricos de cards iguais, arredondados, com sombra pesada e ícones em quadrados coloridos.
2. Nada de gradiente neon, roxo ou ciano, nem glow sem relação com a marca.
3. Nada de `Inter`, `Roboto` ou `Space Grotesk`.
4. Nada de copy genérica ("Transforme sua vida", "Excelência e inovação", "Agende já!"). Texto preciso, de quem conhece o ofício.
5. Nada de Lorem Ipsum, dado inventado, depoimento falso ou banco de imagens clichê. Faltou dado: fica fora da tela e entra em Pendências.
6. Nada de rótulo de rascunho na tela ("Pilar 1", "Card 2", "Título aqui").

## Voz
Calma, técnica e direta, em segunda pessoa. Fala de medida, traço, fio e pele. Sem superlativos nem promessa de resultado.

## Fotos
- Vieram do usuário e do Instagram @lila_espacobeauty. Os arquivos `*-recorte.webp` são os retratos sem o fundo. Ficam em `src/assets/fotos` (WebP); título, texto alternativo e publicação de origem em `src/lib/photos.ts`.
- Ampliadas com interpolação e nitidez comuns, sem IA em rostos e resultados. Só `espaco-led` e `espaco-poltrona` (ambiente) usaram ampliação por IA. Entrega em qualidade 90 (`images.qualities`).
- A seção de procedimentos não leva fotos de clientes, e a galeria não leva fotos de unhas (pedido do cliente).
- Só corte e redimensionamento. Não retoque rosto, pele nem resultado. Não use as artes do perfil com texto por cima ou com cara de banco de imagens.
- `Results.tsx` anda na horizontal com a rolagem a partir de 1024 px; abaixo disso, e com movimento reduzido, é arrastada.

## Pendências (dados que faltam ou precisam de confirmação)
- A parede da clínica diz "Estética Avançada"; o Instagram diz "Beauty Clinic", que é o usado no site. Confirmar.
- WhatsApp (61) 8192-9079: é a conta "Liliane Ramos | Beauty", para onde aponta o link da bio. Confirmar com a cliente.
- Cidade trocada de São Paulo para Riacho Fundo I, DF, conforme o Instagram. Falta o endereço completo.
- Confirmar preços, durações, horário, formas de pagamento e o uso de autoclave, todos vindos do site antigo.
- O Instagram mostra lash lifting, unhas e epilação egípcia, que não estão na lista de procedimentos. Faltam preço e duração para incluir.
- "Mais de 3 mil atendimentos" e "desde 2018" são declarações da própria Liliane no Instagram.
- Fora da tela por falta de comprovação: nota 4,9 com 2.150 avaliações, três depoimentos e a galeria antiga (fotos do Unsplash).
- Detalhes técnicos redigidos a partir da descrição de cada serviço, para a cliente revisar: "indicado para" e os dois itens de cada procedimento em `src/lib/site.ts`.
