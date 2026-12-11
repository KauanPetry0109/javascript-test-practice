# JavaScript Test Practice

Exercícios de JavaScript voltados a testes automatizados com Jest. O repositório reúne pequenas funções e módulos para praticar casos de teste em diferentes níveis.

## O que você encontra

- Validação de CPF.
- Cálculos de preço e frete.
- Estrutura de fila e controle de linha.
- Processamento de transferências.
- Exercícios organizados por nível em `exercicios/`.

## Tecnologias

- JavaScript (Node.js)
- Jest 29

## Executar

Requer Node.js e npm.

```bash
npm install
npm test
```

Comandos disponíveis:

```bash
npm run test:watch       # executa novamente ao detectar alterações
npm run test:coverage    # gera relatório de cobertura
npm run test:src         # roda testes relacionados a src/
npm run test:exercicios  # roda exercícios
```

## Estrutura

```text
src/          módulos de exemplo
exercicios/   atividades separadas por nível
```

Este é um repositório de prática acadêmica. Os exemplos são pequenos e servem para estudar comportamento esperado, casos de borda e organização de testes com Jest.
