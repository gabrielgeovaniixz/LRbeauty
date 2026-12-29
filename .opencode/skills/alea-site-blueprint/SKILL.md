---
name: alea-site-blueprint
description: Estrutura, coreografia de motion, drawer de agendamento, tokens e checklist do site da Liliane Ramos Beauty Clinic. Use ao criar ou alterar qualquer seção deste site.
---

# Blueprint Alea — Liliane Ramos Beauty Clinic

Leia antes o `AGENTS.md` (paleta, voz, regras e pendências).

## Os 6 blocos
0. **Cabeçalho** (`Header.tsx`): marca, sub-rótulo em mono, 4 links, CTA. Vidro e linha fina ao rolar; progresso de leitura na borda.
1. **00 Hero** (`Hero.tsx`): 6/6, título monumental e mapa de sobrancelha com profundidade no mouse e parallax; ticker que pausa no hover.
2. **01 Método** (`Method.tsx`): coluna fixa com índice animado e três leituras "o comum / aqui". Em seguida, a frase que acende com a rolagem.
3. **02 Procedimentos** (`Services.tsx`): accordion em linhas. Os fios do `BrowField` mudam de forma a cada item.
4. **03 Atendimento** (`Care.tsx`): profissional solo, então as quatro etapas ocupam o lugar da equipe. `BrowStage` mede, contorna, preenche e assenta. Inclui as dúvidas.
5. **04 Contato e rodapé** (`Contact.tsx`): polaridade invertida, nome gigante em dourado.

Inativos por falta de dado real: avaliações, galeria, mapa.

## Coreografia
- `MaskTitle`: máscara por palavra. O gatilho `whileInView` fica no título, nunca na palavra escondida pela máscara.
- `Rule`: divisória com `scaleX`.
- `HairPath`: todos os fios em um único `path`, interpolados por frame. Não volte a animar um elemento por fio.
- Geometria determinística e arredondada, para não haver divergência de hidratação.

## Drawer (`Booking.tsx`)
Procedimento (sincronizado com o accordion), perfil, período, nome e objetivo. Ficha em mono em tempo real. Envia por `https://wa.me/55...` com `encodeURIComponent`. Sem `NEXT_PUBLIC_WHATSAPP`, copia o pedido.

## Checklist técnico
- [ ] `npm run lint`, `npm run typecheck` e `npm run build` limpos
- [ ] Fontes nas variáveis `--font-display`, `--font-sans` e `--font-mono` do `<html>`
- [ ] Todo SVG com `viewBox` e tamanho definido
- [ ] 1440, 820 e 390 px sem rolagem horizontal
- [ ] Console sem erros e nenhum recurso 404
- [ ] Drawer: foco preso, Esc fecha, foco volta a quem abriu, campos com rótulo
- [ ] Com `prefers-reduced-motion: reduce`, todo o conteúdo continua visível
- [ ] Parallax ligado à rolagem usa a classe `parallax`, que o CSS neutraliza em movimento reduzido
