# PRD — Painel de Despesas

## 1. Visão geral

### Nome do projeto

**Painel de Despesas**

### Objetivo

Criar uma aplicação web para cadastrar, visualizar e gerenciar despesas pessoais, permitindo acompanhar o valor total gasto e os totais separados por categoria.

Os dados devem permanecer salvos no navegador por meio do **LocalStorage**, mesmo após atualizar ou fechar a página.

### Stack

* Vite
* Vanilla TypeScript
* HTML5
* CSS3
* LocalStorage

---

# 2. Requisitos funcionais

## RF01 — Adicionar uma despesa

O sistema deve permitir que o usuário adicione uma nova despesa através de um formulário.

Cada despesa deve possuir:

* ID
* Título
* Valor
* Categoria
* Mês

Ao adicionar uma despesa, ela deve aparecer imediatamente na listagem.

---

## RF02 — Categorias

As categorias devem ser fixas e não podem ser criadas ou editadas pelo usuário.

Categorias disponíveis:

* Alimentação
* Transporte
* Saúde
* Lazer
* Outros

---

## RF03 — Adicionar mês da despesa

A interface deve possuir um campo para informar o mês relacionado à despesa.

O mês informado deve aparecer em destaque na parte superior direita do card de cadastro, acima do formulário, de forma bem visível para indicar claramente o mês que está sendo implementado.

---

## RF04 — Listar despesas

Todas as despesas cadastradas devem ser exibidas abaixo do card de cadastro.

Cada item deve apresentar apenas:

* Título
* Valor
* Categoria
* Botão para remover

O mês não deve ser exibido como campo em cada item da lista, ficando destacado no topo do card de cadastro para contextualizar a operação atual.

---

## RF05 — Remover uma despesa

Cada despesa deve possuir um botão **Remover**.

Ao clicar:

1. A despesa deve ser removida da lista.
2. O LocalStorage deve ser atualizado.
3. Os totais devem ser recalculados.

---

## RF06 — Calcular total geral

A sidebar deve apresentar o valor total de todas as despesas cadastradas.

---

## RF07 — Calcular total por categoria

A sidebar deve apresentar o total gasto em cada categoria:

* Alimentação
* Transporte
* Saúde
* Lazer
* Outros

Os valores devem ser atualizados automaticamente após adicionar ou remover despesas.

---

## RF08 — Persistência dos dados

As despesas devem ser armazenadas no **LocalStorage**.

Ao abrir ou atualizar a aplicação, os dados salvos devem ser recuperados e exibidos novamente.

---

## RF09 — Limpar todas as despesas

No final da página deve existir o botão:

**Limpar tudo**

Ao clicar, todas as despesas devem ser removidas do array e do LocalStorage.

O total geral e os totais das categorias devem voltar para `R$ 0,00`.

Recomenda-se solicitar confirmação antes da exclusão.

---

## RF10 — Estado vazio

Quando não houver despesas cadastradas, a área de listagem deve apresentar uma mensagem informativa.

Exemplo:

```text
Nenhuma despesa cadastrada.
```

---

# 3. Requisitos técnicos

## RT01 — Vite + Vanilla TypeScript

O projeto deve utilizar:

* Vite
* Vanilla TypeScript

Não utilizar frameworks como React, Vue ou Angular.

---

## RT02 — Estrutura HTML

Toda a estrutura principal da interface deve estar no arquivo:

```text
index.html
```

O TypeScript não deve ser utilizado para criar a estrutura principal da página.

---

## RT03 — Eventos

Todos os eventos da aplicação devem ser adicionados no TypeScript.

Exemplos:

* `submit`
* `click`
* `change`

Não utilizar eventos diretamente no HTML, como:

```html
onclick=""
```

---

## RT04 — Tipos

Todos os tipos relacionados ao projeto devem ficar no arquivo:

```text
src/types.ts
```

### Regra importante

**Não utilizar `interface` no projeto.**

Utilizar exclusivamente **`type`** para definir os tipos.

Exemplo:

```ts
export type Categoria =
  | "alimentação"
        | "transporte"
  | "saúde"
  | "lazer"
  | "outros";

export type Despesa = {
  id: string;
  titulo: string;
  valor: number;
  categoria: Categoria;
  mes: string;
};
```

---

## RT05 — ID das despesas

Cada despesa deve possuir um ID único do tipo `string`.

O ID deve ser gerado automaticamente pelo sistema.

---

## RT06 — LocalStorage

O LocalStorage deve armazenar as despesas em formato JSON.

Para salvar:

```ts
JSON.stringify()
```

Para recuperar:

```ts
JSON.parse()
```

---

## RT07 — Separação de responsabilidades

O código deve possuir responsabilidades bem definidas, evitando concentrar toda a aplicação em uma única função.

Separar, quando necessário:

* Gerenciamento das despesas
* LocalStorage
* Renderização
* Cálculo dos totais
* Eventos

A implementação deve priorizar **simplicidade, legibilidade e facilidade de manutenção**.

---

## RT08 — Manipulação do DOM

Utilizar métodos nativos do TypeScript/JavaScript para manipulação do DOM, como:

```ts
querySelector()
querySelectorAll()
addEventListener()
createElement()
```

Evitar complexidade desnecessária.

---

## RT09 — Validação

O sistema deve impedir o cadastro de despesas inválidas.

Campos obrigatórios:

* Título
* Valor
* Categoria
* Mês

O valor deve ser maior que zero.

---

## RT10 — Variáveis CSS

As cores utilizadas no projeto devem ser definidas como **variáveis CSS** no arquivo:

```text
src/style.css
```

Não repetir diretamente os códigos hexadecimais ao longo do CSS.

Exemplo:

```css
:root {
  --color-background: #262626;
  --color-white: #FFFFFF;
  --color-primary: #1850BF;
  --color-danger: #DC0807;
  --color-success: #01DB4E;
}
```

As variáveis devem ser utilizadas através de:

```css
var(--color-background)
var(--color-white)
var(--color-primary)
var(--color-danger)
var(--color-success)
```

---

# 4. Requisitos visuais

## RV01 — Paleta de cores

O projeto deve utilizar a seguinte paleta de cores:

| Cor          | Hexadecimal | Uso sugerido                     |
| ------------ | ----------- | -------------------------------- |
| Fundo escuro | `#262626`   | Fundo principal                  |
| Branco       | `#FFFFFF`   | Textos e elementos claros        |
| Azul         | `#1850BF`   | Ações principais e destaques     |
| Vermelho     | `#DC0807`   | Remoção e ações destrutivas      |
| Verde        | `#01DB4E`   | Valores positivos e confirmações |

As cores devem ser implementadas através de **variáveis CSS**.

---

## RV02 — Layout geral

A aplicação deve possuir duas áreas principais:

```text
┌─────────────────────┬─────────────────────────────────┐
│                     │                                 │
│      SIDEBAR        │       CONTEÚDO PRINCIPAL       │
│                     │                                 │
│  Total geral        │  Card de adicionar despesa      │
│                     │                                 │
│  Alimentação        │  Listagem de despesas           │
│  Limpeza            │                                 │
│  Saúde              │  Despesa 1                      │
│  Lazer              │  Despesa 2                      │
│  Outros             │  Despesa 3                      │
│                     │                                 │
└─────────────────────┴─────────────────────────────────┘
```

A sidebar deve ficar na lateral esquerda.

---

## RV03 — Sidebar

A sidebar deve apresentar:

### Total geral

Valor total de todas as despesas.

### Totais por categoria

* Alimentação
* Transporte
* Saúde
* Lazer
* Outros

---

## RV04 — Card de adicionar despesa

Na área principal deve existir um card contendo:

* Título
* Input para título
* Input para valor
* Select de categoria
* Input para mês
* Botão de adicionar

---

## RV05 — Listagem

A listagem deve ficar abaixo do card de cadastro.

Cada despesa deve ser apresentada de forma organizada e visualmente separada das demais.

---

## RV06 — Botão remover

Cada despesa deve possuir um botão **Remover**.

O botão deve utilizar a cor definida para ações destrutivas:

```text
#DC0807
```

---

## RV07 — Botão limpar tudo

O botão **Limpar tudo** deve ficar no final da página.

Por ser uma ação destrutiva, deve utilizar a cor de perigo definida na paleta.

---

## RV08 — Botão principal

O botão responsável por adicionar uma despesa deve utilizar a cor principal:

```text
#1850BF
```

---

## RV09 — Responsividade

A interface deve funcionar em diferentes tamanhos de tela.

### Desktop

Sidebar à esquerda e conteúdo principal ao lado.

### Mobile

Sidebar e conteúdo devem se adaptar para uma disposição vertical.

---

# 5. Modelo de dados

## Categoria

As categorias devem ser representadas utilizando `type`:

```ts
export type Categoria =
  | "alimentação"
        | "transporte"
  | "saúde"
  | "lazer"
  | "outros";
```

## Despesa

A despesa também deve ser representada utilizando `type`.

**Não utilizar `interface`.**

```ts
export type Despesa = {
  id: string;
  titulo: string;
  valor: number;
  categoria: Categoria;
  mes: string;
};
```

---

# 6. Estrutura sugerida do projeto

```text
painel-despesas/
│
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
│
└── src/
    ├── main.ts
    ├── style.css
    └── types.ts
```

### `index.html`

Responsável pela estrutura HTML da aplicação.

### `src/main.ts`

Responsável por:

* Eventos
* Manipulação do DOM
* Cadastro
* Remoção
* Cálculos
* LocalStorage
* Atualização da interface

### `src/types.ts`

Responsável por todos os `type` utilizados no projeto.

**Não utilizar `interface`.**

### `src/style.css`

Responsável por:

* Layout
* Cores
* Variáveis CSS
* Tipografia
* Cards
* Sidebar
* Botões
* Responsividade

---

# 7. Fluxo principal

```text
Usuário abre a aplicação
        ↓
Carregar despesas do LocalStorage
        ↓
Renderizar despesas
        ↓
Calcular totais
        ↓
Exibir totais na sidebar
        ↓
Usuário adiciona despesa
        ↓
Validar dados
        ↓
Criar objeto Despesa
        ↓
Adicionar ao array
        ↓
Salvar no LocalStorage
        ↓
Atualizar listagem
        ↓
Atualizar totais
```

---

# 8. Regras de negócio

1. Uma despesa deve possuir um ID único.
2. Título é obrigatório.
3. Valor é obrigatório e deve ser maior que zero.
4. Categoria é obrigatória.
5. Somente as cinco categorias definidas podem ser utilizadas.
6. Mês é obrigatório.
7. Toda despesa adicionada deve ser salva no LocalStorage.
8. Toda despesa removida deve ser retirada do LocalStorage.
9. O total geral deve representar a soma de todas as despesas.
10. O total de cada categoria deve representar somente as despesas daquela categoria.
11. A exclusão de uma despesa deve atualizar os totais imediatamente.
12. "Limpar tudo" deve remover todas as despesas armazenadas.
13. Todos os tipos devem utilizar `type`.
14. Não utilizar `interface`.
15. As cores devem ser centralizadas em variáveis CSS.
16. O código deve ser simples, legível e fácil de manter.

---

# 9. Critérios de aceitação

* [ ] É possível adicionar uma despesa.
* [ ] Os campos obrigatórios são validados.
* [ ] O valor deve ser maior que zero.
* [ ] A despesa aparece na listagem após o cadastro.
* [ ] Cada despesa possui um ID único.
* [ ] As categorias estão limitadas às cinco opções.
* [ ] O total geral é calculado corretamente.
* [ ] Os totais por categoria são calculados corretamente.
* [ ] As despesas são persistidas no LocalStorage.
* [ ] As despesas continuam disponíveis após atualizar a página.
* [ ] É possível remover uma despesa individualmente.
* [ ] Os totais são atualizados após uma remoção.
* [ ] É possível limpar todas as despesas.
* [ ] Existe estado vazio quando não há despesas.
* [ ] Todos os eventos estão no TypeScript.
* [ ] A estrutura HTML está no `index.html`.
* [ ] Todos os tipos estão em `src/types.ts`.
* [ ] Nenhum `interface` é utilizado.
* [ ] As cores estão centralizadas em variáveis CSS.
* [ ] A aplicação é responsiva.
* [ ] O código é simples e de fácil manutenção.
