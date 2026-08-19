# 📊 Painel de Despesas

Uma aplicação web simples e intuitiva para gerenciar despesas pessoais com persistência de dados no navegador.

## 🚀 Início Rápido

### Instalação
```bash
npm install
```

### Desenvolvimento
```bash
npm run dev
```

A aplicação estará disponível em `http://localhost:5174/`

### Build para Produção
```bash
npm run build
```

### Preview de Build
```bash
npm run preview
```

## 📋 Funcionalidades

- ✅ **Adicionar despesas** - Cadastre novas despesas com título, valor, categoria e mês
- ✅ **Categorias fixas** - Alimentação, Transporte, Saúde, Lazer, Outros
- ✅ **Visualização de totais** - Total geral e totais por categoria na sidebar
- ✅ **Remover despesas** - Delete despesas individuais da lista
- ✅ **Persistência** - Dados salvos automaticamente no LocalStorage
- ✅ **Limpar tudo** - Remova todas as despesas com confirmação
- ✅ **Validação** - Validação de campos obrigatórios e valores
- ✅ **Design responsivo** - Interface adaptada para mobile e desktop

## 🏗️ Estrutura do Projeto

```
src/
├── types.ts          # Definições de tipos (Categoria, Despesa)
├── storage.ts        # Gerenciamento de LocalStorage
├── despesas.ts       # Lógica de negócio das despesas
├── main.ts           # Eventos e renderização
└── style.css         # Estilos da aplicação

index.html            # Estrutura HTML principal
```

## 🔧 Stack Técnico

- **Vite** - Build tool
- **TypeScript** - Tipagem estática
- **HTML5** - Marcação semântica
- **CSS3** - Estilos modernos com variáveis CSS
- **LocalStorage** - Persistência de dados

## 💾 Dados Persistidos

Os dados são automaticamente salvos no LocalStorage da seguinte forma:

```json
[
  {
    "id": "1692547839123a1b2c",
    "titulo": "Almoço",
    "valor": 45.50,
    "categoria": "alimentação",
    "mes": "2024-08"
  }
]
```

## 🎨 Tema Dark Mode

A aplicação suporta automaticamente o tema preferido do navegador através de `prefers-color-scheme`. As cores estão definidas como variáveis CSS no arquivo `style.css`.

## 📱 Responsividade

A interface é totalmente responsiva:
- Desktop: Layout com sidebar
- Mobile: Layout em coluna única

## 🔒 Validação

O formulário valida:
- Título obrigatório e não vazio
- Valor maior que zero
- Categoria selecionada
- Mês selecionado

## 📝 Notas de Desenvolvimento

- O projeto usa apenas Vanilla TypeScript (sem frameworks)
- Toda a lógica de eventos está no TypeScript, não no HTML
- IDs são gerados automaticamente com timestamp + hash aleatório
- Separação clara de responsabilidades entre os módulos
