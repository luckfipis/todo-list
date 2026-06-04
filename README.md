# ✦ Todo React Avançado

Uma aplicação de lista de tarefas construída com recursos avançados do React, com paleta de cores azul e menta inspirada na Pito Agency.

## Tecnologias

- **React 18** — biblioteca principal
- **Context API** — gerenciamento de estado global via `TodoProvider`
- **useReducer** — reducer centralizado para todas as ações
- **Hooks customizados** — `useInput` (controle + validação de input) e `useFilter` (filtragem da lista)
- **useMemo / React.memo** — memoização em componentes e cálculos de estatísticas
- **localStorage** — persistência automática das tarefas
- **CSS Modules** — estilização modular por componente

## Funcionalidades

- ✅ Adicionar tarefas com validação
- ✅ Marcar/desmarcar tarefas como concluídas
- ✅ Remover tarefas individualmente
- ✅ Filtrar por: Todas / Pendentes / Concluídas
- ✅ Limpar todas as tarefas concluídas de uma vez
- ✅ Barra de progresso com porcentagem de conclusão
- ✅ Dados persistidos no localStorage
- ✅ Design responsivo (Mobile First)

## Estrutura de Pastas

```
src/
├── context/
│   └── TodoContext.jsx     # Context API + useReducer
├── hooks/
│   └── useTodo.js          # Hooks customizados: useInput, useFilter
├── components/
│   ├── TodoForm.jsx        # Formulário de adição
│   ├── TodoFilters.jsx     # Abas de filtro
│   ├── TodoList.jsx        # Lista memoizada
│   ├── TodoItem.jsx        # Item individual
│   └── StatsBar.jsx        # Progresso e estatísticas
├── App.jsx                 # Composição geral
└── index.css               # Variáveis CSS globais e tema
```

## Como rodar localmente

```bash
# 1. Clone o repositório
git clone https://github.com/seu-usuario/todo-react-avancado.git
cd todo-react-avancado

# 2. Instale as dependências
npm install

# 3. Inicie o servidor de desenvolvimento
npm start
```

Abra [http://localhost:3000](http://localhost:3000) no navegador.

## Build para produção

```bash
npm run build
```

---

Paleta de cores: Azul `#106EBE` · Menta `#0FFCBE`
