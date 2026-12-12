# Ata do Conselho — PR #17: página do FiscWise promete só o que o produto entrega hoje

- **Data:** 2026-12-12
- **Modo:** B
- **Projeto / repositório:** Vvs2705/vstack-site-v2 · **PR:** #17
- **Pedido literal:** "Pode seguir para o conselho validar, aprovar e aplicar direto" (dono, 12/12, depois de escolher "Preparar o PR").
- **Estado:** APROVADA

## 1. Triagem
SEGUIR: a página /fiscwise oferecia um plano Gratuito extinto em 13/11/2026 (`FiscWise/backend/app/api/v1/endpoints/onboarding.py:41-44`)
e apresentava emissão de NFS-e, e-CAC e régua no WhatsApp como prontos, mas o README do FiscWise (seção 3) os marca como roadmap.
Site público; o merge publica em produção na Vercel.

## 2–4. Pareceres (independentes)
- Ciclo 1 (d248dfb): técnico APROVOU (tsc, eslint, build; JSON-LD válido; `partial` existe em `CellValue`); produto VETOU
  (comparativo ainda tratava emissor de NFS-e e régua de cobrança como entregues em `comparativos.ts:103` e `:216`, e a linha do
  cofre não separava A1 de A3); produtor VETOU ("preço fixo por plano" em `comparativos.ts:189` e "mais barato fica por cliente"
  em `fiscwise-faq.ts:139`).
- Ciclo 2 (dd2725a): os cinco pontos corrigidos; também saíram "clientes ilimitados", prazos de migração sem base, "baixa notas" no
  portal e "quem usou, quando e onde"; masking descrito só onde o código aplica; painel do hero rotulado "Exemplo".
- Não bloqueantes (para o próximo PR): "trilha de auditoria de uso" em `fiscwise-faq.ts:121`; masking sem ressalva em `page.tsx:76`
  e `:456`; "Um sistema no lugar de quatro" ainda cita ERP contábil; "Carteira maior de clientes" vago; nomes e preços dos planos
  do site (Profissional/Escritório, sob consulta) diferem do produto (decisão do dono).

## 6. Votos (Modo B — revisão do PR)
Commit revisado: dd2725a877fc87ed5cf06449941248f20cf4fb96

| Diretor | Voto | Motivo / evidência |
|---|---|---|
| diretor-tecnico | APROVA | tsc, eslint e build ok; 5 blocos JSON-LD válidos, FAQPage com 13 perguntas; promessas vetadas fora do HTML |
| diretor-produto | APROVA | 3 vetos resolvidos; frases novas conferidas no código do FiscWise (cofre.py, portal.py, ai_fiscal.py, CertificatesPage.tsx) |
| produtor | APROVA | vetos resolvidos; texto coerente entre página, FAQ e comparativo; dentro do pedido |

**Veredito final:** APROVADO
