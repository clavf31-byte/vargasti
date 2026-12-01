## 📝 Descrição

<!-- Descreva o objetivo desta PR em 1-2 linhas -->

## ✅ Checklist

- [ ] Código segue o `eslint.quality.config.mjs`
- [ ] Nenhuma nova função com complexidade > 10
- [ ] Nenhum novo código sem teste
- [ ] Sem vulnerabilidades em `npm audit`
- [ ] Build local passa: `npm run build`
- [ ] Testes locais passam: `npm test`

## 🔍 Quality Gate

O quality gate verifica:
- **ESLint:** complexidade, profundidade, duplicação
- **npm audit:** vulnerabilidades alta ou crítica
- **Testes:** cobertura de código novo
- **Build:** sem erros ou warnings

Falhas do gate bloqueiam o merge.

## 📌 Notas para Reviewers

<!-- Adicione contexto que facilite o review -->
