## 📝 Descrição

<!-- Descreva o objetivo desta PR em 1-2 linhas -->

## ✅ Checklist

- [ ] Código segue o `eslint.quality.config.mjs`
- [ ] Nenhuma nova função com complexidade > 10
- [ ] Nenhum novo código sem teste
- [ ] Sem vulnerabilidades em `bun audit`
- [ ] Build local passa: `bun run build`
- [ ] Testes locais passam: `bun run test`

## 🔍 Quality Gate

O quality gate verifica:
- **ESLint:** complexidade, profundidade, duplicação
- **Vulnerabilidades:** `bun audit` (informativo, não bloqueia por enquanto)
- **Testes:** testes automatizados
- **Build:** sem erros

Falhas em ESLint (Catraca), Testes e Build bloqueiam o merge.

## 📌 Notas para Reviewers

<!-- Adicione contexto que facilite o review -->
