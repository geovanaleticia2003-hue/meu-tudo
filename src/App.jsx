// App.jsx — Componente raiz da aplicação
// JSX é uma extensão de sintaxe do JavaScript que parece HTML,
// mas na verdade é transformado em chamadas React.createElement() pelo Babel/Vite.
// Diferença do HTML: usamos "className" em vez de "class", "onClick" em vez de "onclick", etc.

import { useState } from 'react';
import TarefaItem from './components/TarefaItem';
import './index.css';

// Um COMPONENTE React é uma função que retorna JSX.
// Componentes são reutilizáveis, independentes e encapsulam sua própria lógica e visual.
function App() {
  // useState é um HOOK do React.
  // Hooks são funções especiais que permitem usar recursos do React em componentes funcionais.
  //
  // useState(valorInicial) retorna um array com dois elementos:
  //   [0] → o valor atual do estado
  //   [1] → uma função para atualizar esse estado
  //
  // Quando o estado muda, o React re-renderiza o componente automaticamente.

  const [tarefas, setTarefas] = useState([]); // lista de tarefas (array de objetos)
  const [input, setInput] = useState('');      // valor do campo de texto
  const [filtro, setFiltro] = useState('todas'); // filtro ativo: 'todas' | 'pendentes' | 'concluidas'

  // Adiciona uma nova tarefa à lista
  function adicionarTarefa() {
    const texto = input.trim();
    if (!texto) return; // não adiciona tarefa vazia

    const novaTarefa = {
      id: Date.now(),       // ID único baseado no timestamp
      texto: texto,
      concluida: false,     // começa como não concluída
    };

    // Usamos spread (...tarefas) para criar um NOVO array — nunca mutamos o estado diretamente!
    setTarefas([...tarefas, novaTarefa]);
    setInput(''); // limpa o campo após adicionar
  }

  // Remove uma tarefa pelo seu ID
  function removerTarefa(id) {
    // filter retorna um novo array sem o item removido
    setTarefas(tarefas.filter(t => t.id !== id));
  }

  // Alterna o estado concluída/pendente de uma tarefa
  function toggleConcluida(id) {
    setTarefas(tarefas.map(t =>
      t.id === id ? { ...t, concluida: !t.concluida } : t
    ));
  }

  // Permite adicionar tarefa pressionando Enter
  function handleKeyDown(e) {
    if (e.key === 'Enter') adicionarTarefa();
  }

  // Filtra as tarefas conforme o filtro selecionado
  const tarefasFiltradas = tarefas.filter(t => {
    if (filtro === 'pendentes')  return !t.concluida;
    if (filtro === 'concluidas') return t.concluida;
    return true; // 'todas'
  });

  const totalConcluidas = tarefas.filter(t => t.concluida).length;

  return (
    <div className="app-wrapper">
      <div className="app-container">

        {/* Cabeçalho */}
        <header className="app-header">
          <div className="header-icon">✅</div>
          <h1 className="app-title">Minha Lista de Tarefas</h1>
          <p className="app-subtitle">Organize seu dia com simplicidade</p>
        </header>

        {/* Campo para adicionar tarefa */}
        <div className="input-section">
          <input
            className="task-input"
            type="text"
            value={input}
            onChange={e => setInput(e.target.value)} // atualiza o estado a cada digitação
            onKeyDown={handleKeyDown}
            placeholder="Digite uma nova tarefa..."
          />
          <button className="add-button" onClick={adicionarTarefa}>
            + Adicionar
          </button>
        </div>

        {/* Filtros */}
        {tarefas.length > 0 && (
          <div className="filter-section">
            {['todas', 'pendentes', 'concluidas'].map(f => (
              <button
                key={f}
                className={`filter-btn ${filtro === f ? 'active' : ''}`}
                onClick={() => setFiltro(f)}
              >
                {f.charAt(0).toUpperCase() + f.slice(1)}
              </button>
            ))}
          </div>
        )}

        {/* Contador */}
        {tarefas.length > 0 && (
          <div className="counter">
            {totalConcluidas} de {tarefas.length} tarefa(s) concluída(s)
          </div>
        )}

        {/* Lista de tarefas */}
        <ul className="task-list">
          {tarefasFiltradas.length === 0 && tarefas.length === 0 && (
            <div className="empty-state">
              <span className="empty-icon">📝</span>
              <p>Nenhuma tarefa ainda. Adicione uma acima!</p>
            </div>
          )}
          {tarefasFiltradas.length === 0 && tarefas.length > 0 && (
            <div className="empty-state">
              <span className="empty-icon">🔍</span>
              <p>Nenhuma tarefa nesta categoria.</p>
            </div>
          )}

          {/* .map() percorre o array e retorna um componente para cada item */}
          {/* Cada item precisa de uma "key" única para o React identificar mudanças */}
          {tarefasFiltradas.map(tarefa => (
            <TarefaItem
              key={tarefa.id}
              tarefa={tarefa}
              onRemover={removerTarefa}
              onToggle={toggleConcluida}
            />
          ))}
        </ul>

        {/* Botão para limpar concluídas */}
        {totalConcluidas > 0 && (
          <button
            className="clear-button"
            onClick={() => setTarefas(tarefas.filter(t => !t.concluida))}
          >
            🗑 Limpar concluídas ({totalConcluidas})
          </button>
        )}

      </div>
    </div>
  );
}

export default App;
