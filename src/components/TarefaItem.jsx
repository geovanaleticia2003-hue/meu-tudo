// TarefaItem.jsx — Componente filho reutilizável
//
// Este componente representa UMA tarefa da lista.
// Ele recebe dados do componente pai (App) através de PROPS (propriedades).
//
// Props são como atributos HTML, mas para componentes React.
// Elas permitem passar dados e funções de pai para filho.
// Props são SOMENTE LEITURA — o filho nunca deve alterá-las diretamente.

function TarefaItem({ tarefa, onRemover, onToggle }) {
  // Desestruturamos as props: { tarefa, onRemover, onToggle }
  // É equivalente a:
  //   const tarefa   = props.tarefa;
  //   const onRemover = props.onRemover;
  //   const onToggle  = props.onToggle;

  return (
    <li className={`task-item ${tarefa.concluida ? 'concluida' : ''}`}>
      {/* Checkbox para marcar como concluída */}
      <input
        type="checkbox"
        className="task-checkbox"
        checked={tarefa.concluida}
        onChange={() => onToggle(tarefa.id)} // chama a função do pai passando o id
      />

      {/* Texto da tarefa */}
      <span className="task-text">{tarefa.texto}</span>

      {/* Botão de remover — chama a função do pai com o id da tarefa */}
      <button
        className="remove-button"
        onClick={() => onRemover(tarefa.id)}
        title="Remover tarefa"
      >
        ✕
      </button>
    </li>
  );
}

export default TarefaItem;
