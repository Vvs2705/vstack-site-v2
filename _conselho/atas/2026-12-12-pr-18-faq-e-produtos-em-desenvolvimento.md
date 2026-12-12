# Ata do Conselho — PR #18: respostas do FAQ no HTML e Fretamento Pro/ERP-V como em desenvolvimento

- **Data:** 2026-12-12
- **Modo:** B
- **Projeto / repositório:** Vvs2705/vstack-site-v2 · **PR:** #18
- **Pedido literal:** "siga o recomendado" e "acredito que você seja capaz de seguir com todas as correções que você sinalizou"
  (dono, 12/12), com o Conselho validando e aplicando sem a revisão dele.
- **Estado:** APROVADA

## 1. Triagem
SEGUIR: as respostas do FAQ (home, /faq, /fiscwise) só existiam no DOM depois do clique; Fretamento Pro e ERP-V, parados desde
01/09/2026 e fora de venda, apareciam com preço, "Começar agora" e "pronto para a reforma". Menu "Produtos" (dropdown) e numeração
"1. 01" (marcador de `<ol>` só visível em leitura de texto) não eram erros reais e não foram mexidos. Merge publica em produção.

## 2–4. Pareceres (independentes)
- Ciclo 1 (847520b): técnico APROVOU (`inert`/`aria-hidden` corretos, painéis com altura 0 no SSR, 18/13/6 respostas no HTML de
  /faq, /fiscwise e /); produto VETOU (meta description do Fretamento sem status e com "tempo real"; "tempo real" sem base;
  ERP-V "já pronta para a reforma", "orçamento fechado", CTAs "Falar com especialista"); produtor VETOU (planos e nota de preço
  ainda vendiam como pronto; Enterprise do Fretamento "Sob consulta"; JSON-LD InStock).
- Ciclo 2 (d411821): todos os pontos corrigidos; JSON-LD dos dois produtos com `PreOrder` via `inDevelopment`.
- Não bloqueantes (próxima rodada): omitir `offers` em vez de PreOrder; ERP-V "Sob consulta" → "A definir"; FAQs e "como
  funciona" ainda no presente; "/cotacao" não fala em lista de espera; "confirmação sem furo" sem checagem no código;
  `seo-service-pages.ts:259` diz que a empresa "opera" os dois produtos; `comparativos.ts:342-355` trata o ERP-V como sob medida;
  regência em `erp-v.ts` ("em que a sua contabilidade consegue confiar").

## 6. Votos (Modo B — revisão do PR)
Commit revisado: d411821c1d86dd1804a7b2bf58e6a4139ae435b4

| Diretor | Voto | Motivo / evidência |
|---|---|---|
| diretor-tecnico | APROVA | tsc, eslint, build ok; JSON-LD válido; erp-v e fretamento-pro PreOrder, sessaoink InStock |
| diretor-produto | APROVA | vetos resolvidos; textos novos com base nos repositórios dos produtos |
| produtor | APROVA | badge, CTAs, planos, nota de preço, FAQ e CTA final coerentes; português correto |

**Veredito final:** APROVADO
