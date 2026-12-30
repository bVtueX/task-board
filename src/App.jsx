import { useEffect, useState } from 'react';

const STORAGE_KEY = 'task-board.tasks';

const isTask = (task) =>
  Number.isInteger(task?.id) && typeof task.title === 'string' && typeof task.done === 'boolean';

// 保存データがない・壊れている・読み出せない場合は、空の状態から始める
function loadTasks() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(saved) ? saved.filter(isTask) : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [tasks, setTasks] = useState(loadTasks);
  const [text, setText] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    } catch {
      // 保存できない環境でも、画面上の操作は続けられるようにする
    }
  }, [tasks]);

  const addTask = (event) => {
    event.preventDefault();
    const title = text.trim();
    if (!title) return;
    setTasks((current) => {
      const id = Math.max(0, ...current.map((task) => task.id)) + 1;
      return [...current, { id, title, done: false }];
    });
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
