# Ata do Conselho — PR #20: o site conta que a máscara de CPF/CNPJ vale também no chat

- **Data:** 2026-12-13
- **Modo:** B (duas rodadas)
- **Projeto / repositório:** Vvs2705/vstack-site-v2 · **PR:** #20
- **Pedido literal:** "Se as correções passarem pelo conselho siga automaticamente com a publicação." (dono, 13/12, tarefa
  "Deixar o FiscWise pronto para vender")
- **Estado:** APROVADA

## 1. Triagem
SEGUIR: o site dizia que o FiscWise mascara CPF/CNPJ "na leitura de documentos"; desde o PR #133 do FiscWise a máscara cobre
chat, documentos e resumos. Só texto (FAQ, página /fiscwise, comparativo).

## 2–4. Pareceres
- 1ª rodada: produto pediu trocar "o número verdadeiro fica só no cadastro" (falso: o chat guarda a mensagem original) e tirar
  promessas absolutas; uma frase antiga ainda dizia "na leitura de documentos". Ajustes no commit f3e1d81.
- 2ª rodada: APROVA nos três papéis. "Nos formatos usuais" cobre as lacunas reais da regex. Prévia na Vercel READY.

## 5. Fica para a próxima rodada (não bloqueia)
- O site diz que a IA "prioriza as obrigações do dia"; no FiscWise a lista é ordenada por vencimento, sem IA. Revisar o texto.

## 6. Votos (2ª rodada)
| Diretor | Voto |
|---|---|
| diretor-tecnico | APROVA |
| diretor-produto | APROVA |
| produtor | APROVA |

**Veredito final:** APROVADO
