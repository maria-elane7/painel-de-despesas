# Painel de Despesas

Aplicação web para cadastrar e acompanhar despesas pessoais por categoria e mês.

## Funcionalidades

- Cadastro de despesas com título, valor, categoria e mês
- Resumo do total geral
- Totais agrupados por categoria
- Remoção de uma despesa ou de todos os registros
- Persistência dos dados no `localStorage` do navegador
- Interface responsiva

## Tecnologias

- TypeScript
- Vite
- HTML e CSS
- `localStorage` para persistência local

## Como executar localmente

Pré-requisitos: Node.js 22 ou superior e npm.

```bash
npm install
npm run dev
```

Abra a URL exibida pelo Vite no terminal, normalmente `http://localhost:5173`.

## Scripts disponíveis

```bash
npm run dev      # inicia o servidor de desenvolvimento
npm run build    # verifica o TypeScript e gera o build em dist/
npm run preview  # serve localmente o build de produção
```

## Deploy

O deploy é feito automaticamente pelo GitHub Actions sempre que há um `push` na branch `main`. O workflow está em `.github/workflows/deploy-pages.yml` e publica o conteúdo da pasta `dist` no GitHub Pages.

Para habilitar o Pages no repositório:

1. Acesse **Settings > Pages**.
2. Em **Build and deployment > Source**, selecione **GitHub Actions**.
3. Faça push para a branch `main` ou execute o workflow manualmente na aba **Actions**.

O projeto publicado fica disponível em:

`https://maria-elane7.github.io/Painel-de-despesas/`

## Estrutura principal

```text
src/
├── main.ts      # inicialização e eventos da interface
├── despesas.ts  # regras de negócio das despesas
├── storage.ts   # persistência no localStorage
├── types.ts     # tipos TypeScript
└── style.css    # estilos da aplicação
```
