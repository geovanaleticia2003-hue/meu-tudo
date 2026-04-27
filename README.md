#  Minha Lista de Tarefas — A06 React

Aplicação de lista de tarefas (Todo List) desenvolvida com **React + Vite** para a atividade A06 da disciplina.

---

##  Como rodar localmente

```bash
# 1. Instale as dependências
npm install

# 2. Inicie o servidor de desenvolvimento
npm run dev

# 3. Acesse em http://localhost:5173
```

Para gerar a versão de produção:
```bash
npm run build
```

---

##  Estrutura do Projeto

```
minha-todo/
├── index.html                  # HTML raiz (ponto de entrada)
├── vite.config.js              # Configuração do Vite
├── package.json                # Dependências do projeto
└── src/
    ├── main.jsx                # Monta o React na página
    ├── App.jsx                 # Componente principal (lógica central)
    ├── index.css               # Estilos globais
    └── components/
        └── TarefaItem.jsx      # Componente filho: representa 1 tarefa
```

---

##  O que foi aprendido e implementado

### JSX
JSX é uma extensão de sintaxe do JavaScript que permite escrever código parecido com HTML dentro do JavaScript. Ele **não é HTML** — é convertido em chamadas `React.createElement()` pelo Vite/Babel.

Diferenças importantes do HTML:
| HTML | JSX |
|------|-----|
| `class="..."` | `className="..."` |
| `onclick="..."` | `onClick={...}` |
| Tags sempre abertas: `<input>` | Tags sempre fechadas: `<input />` |
| Atributos em string: `checked="true"` | Atributos em JS: `checked={true}` |

### Componentes
Um componente React é uma **função JavaScript que retorna JSX**. Cada componente:
- É reutilizável e independente
- Encapsula sua própria lógica e visual
- Pode receber dados do pai via **props**

Neste projeto temos dois componentes:
- `App` → componente pai, contém toda a lógica e estado
- `TarefaItem` → componente filho, representa uma única tarefa

### useState (Hook)
`useState` é um **hook** do React que permite adicionar estado a componentes funcionais.

```js
const [valor, setValor] = useState(valorInicial);
```

- `valor` → o estado atual
- `setValor` → função para atualizar o estado (dispara re-renderização)
- Nunca modificamos o estado diretamente — sempre usamos a função setter

Hooks utilizados neste projeto:
- `useState` → gerencia a lista de tarefas, o texto do input e o filtro ativo

### Manipulação de Arrays com Estado

```js
// Adicionar (spread cria novo array — não muta o original)
setTarefas([...tarefas, novaTarefa]);

// Remover (filter retorna novo array sem o item)
setTarefas(tarefas.filter(t => t.id !== id));

// Atualizar (map retorna novo array com item modificado)
setTarefas(tarefas.map(t =>
  t.id === id ? { ...t, concluida: !t.concluida } : t
));
```

---

##  Funcionalidades implementadas

- [x] Adicionar tarefas (botão ou tecla Enter)
- [x] Remover tarefas individualmente (**desafio obrigatório**)
- [x] Marcar tarefas como concluídas (checkbox)
- [x] Filtrar por: Todas / Pendentes / Concluídas
- [x] Contador de tarefas concluídas
- [x] Limpar todas as tarefas concluídas de uma vez
- [x] CSS personalizado com tema escuro e animações
- [x] Layout responsivo (mobile-friendly)
- [x] Componente filho separado (`TarefaItem`)

---

##  Tecnologias

- [React 18](https://react.dev/)
- [Vite 5](https://vitejs.dev/)
- CSS personalizado (sem frameworks externos)
- Google Fonts (Syne + DM Sans)
