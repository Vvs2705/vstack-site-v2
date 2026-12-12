# Ata do Conselho — PR #19: planos do FiscWise no site iguais aos do sistema

- **Data:** 2026-12-12
- **Modo:** B
- **Projeto / repositório:** Vvs2705/vstack-site-v2 · **PR:** #19
- **Pedido literal:** "As três opções, intermediário, Premium e Enterprise" (dono, 12/12), com o Conselho validando e aplicando
  sem a revisão dele.
- **Estado:** APROVADA

## 1. Triagem
SEGUIR: a página /fiscwise mostrava planos e preços diferentes da tabela `plans` do sistema. Fonte da verdade (produção, 12/12):
Intermediário R$ 149/mês (80 clientes, 5 usuários, 20 consultas de IA/mês, sem PDF da calculadora); Premium R$ 349/mês (sem
limites, PDF da calculadora); Enterprise sem preço (migração assistida, SLA dedicado, contrato personalizado). Teste de 14 dias
sem cartão nos dois pagos. Só texto e JSON-LD em `src/app/fiscwise/page.tsx` e `src/lib/fiscwise-faq.ts`. Merge publica em produção.

## 2–4. Pareceres (independentes)
- Ciclo 1 (aa9974d): técnico APROVOU; produto VETOU (nota "valores definidos conforme o porte da carteira" contradizia R$ 149/349;
  dossiê mensal em PDF apresentado como exclusivo do Premium, mas a rota do dossiê não tem bloqueio por plano e `pdf_export` só
  bloqueia o PDF da calculadora); produtor VETOU (a mesma nota).
- Ciclo 2 (f945398): nota trocada por uma sobre o Enterprise; dossiê no Intermediário e no FAQ como recurso de todos; Premium
  diferencia com "Relatório em PDF das simulações da calculadora"; teste grátis citado só para os dois pagos; selo "Mais
  escolhido" trocado por "Recomendado" (sem dado de volume por trás).
- Não bloqueantes (próxima rodada): `plan_access.py` do FiscWise não conhece o slug `enterprise` (cairia sem plano), corrigir antes
  de vender o primeiro Enterprise; "Calculadora" não aparece na seção de funcionalidades; tom de "é ajustado com a gente";
  CTA do Intermediário abre o teste do app sem escolher plano.

## 6. Votos (Modo B — revisão do PR)
Commit revisado: f94539822661bf5e26e19afc4b618673c5932e74

| Diretor | Voto | Motivo / evidência |
|---|---|---|
| diretor-tecnico | APROVA | tsc, eslint, build ok; 4 blocos JSON-LD válidos (AggregateOffer BRL 149–349); 3 cards no HTML gerado |
| diretor-produto | APROVA | vetos resolvidos; dossiê sem bloqueio (`monthly_closing.py:105-121`); PDF Premium em `calculator.py:622-643` |
| produtor | APROVA | nota, subtítulo, cards e FAQ coerentes; escopo só planos e preços; português correto |

**Veredito final:** APROVADO
