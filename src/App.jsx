import { useRef, useState } from 'react';

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [text, setText] = useState('');
  const nextId = useRef(1);

  const addTask = (event) => {
    event.preventDefault();
    const title = text.trim();
    if (!title) return;
    const id = nextId.current++;
    setTasks((current) => [...current, { id, title, done: false }]);
    setText('');
  };

  const toggleTask = (id) => {
    setTasks((current) =>
      current.map((task) => (task.id === id ? { ...task, done: !task.done } : task)),
    );
  };

  const deleteTask = (id) => {
    setTasks((current) => current.filter((task) => task.id !== id));
  };

  return (
    <main className="board">
      <h1>タスクボード</h1>

      <form className="add-form" onSubmit={addTask}>
        <input
          type="text"
          value={text}
          onChange={(event) => setText(event.target.value)}
          placeholder="新しいタスクを入力"
          aria-label="新しいタスク"
        />
        <button type="submit">追加</button>
      </form>

      {tasks.length === 0 ? (
        <p className="empty">タスクはまだありません。</p>
      ) : (
        <ul className="task-list">
          {tasks.map((task) => (
            <li key={task.id} className={task.done ? 'task done' : 'task'}>
              <label>
                <input type="checkbox" checked={task.done} onChange={() => toggleTask(task.id)} />
                <span>{task.title}</span>
              </label>
              <button type="button" onClick={() => deleteTask(task.id)} aria-label={`${task.title}を削除`}>
                削除
              </button>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
