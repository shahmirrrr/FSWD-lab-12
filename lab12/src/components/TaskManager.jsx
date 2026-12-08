import { useState } from 'react';
import Button from './ui/Button';
import ButtonGroup from './ui/ButtonGroup';
import Card from './ui/Card';
import SearchInput from './ui/SearchInput';

const filters = ['All', 'Active', 'Done'];

export default function TaskManager() {
  const [tasks, setTasks] = useState([]);
  const [text, setText] = useState('');
  const [filter, setFilter] = useState('All');

  const completed = tasks.filter((task) => task.done).length;
  const remaining = tasks.length - completed;
  const visibleTasks = tasks.filter((task) => (
    filter === 'All' || task.done === (filter === 'Done')
  ));

  function addTask(event) {
    event.preventDefault();
    const trimmed = text.trim();
    if (!trimmed) return;
    const newTask = { id: crypto.randomUUID(), text: trimmed, done: false };
    setTasks((current) => [...current, newTask]);
    setText('');
  }

  function toggleTask(id) {
    setTasks((current) => current.map((task) => (
      task.id === id ? { ...task, done: !task.done } : task
    )));
  }

  function deleteTask(id) {
    setTasks((current) => current.filter((task) => task.id !== id));
  }

  function clearCompleted() {
    setTasks((current) => current.filter((task) => !task.done));
  }

  return (
    <section id="tasks" aria-labelledby="tasks-heading">
      <h2 id="tasks-heading">Task Manager</h2>
      <Card footer={
        <div className="card-actions">
          <span aria-live="polite">{remaining} tasks remaining · {completed} completed</span>
          <Button size="sm" variant="secondary" disabled={completed === 0} onClick={clearCompleted}>
            Clear completed
          </Button>
        </div>
      }>
        <form className="task-form" onSubmit={addTask}>
          <SearchInput label="New task" value={text} onChange={setText} placeholder="Enter a task" />
          <Button type="submit">Add</Button>
        </form>
        <ButtonGroup size="sm">
          {filters.map((option) => (
            <Button
              key={option}
              variant={filter === option ? 'primary' : 'secondary'}
              aria-pressed={filter === option}
              onClick={() => setFilter(option)}
            >
              {option}
            </Button>
          ))}
        </ButtonGroup>
        {visibleTasks.length ? (
          <ul className="task-list">
            {visibleTasks.map((task) => (
              <li key={task.id}>
                <label className={task.done ? 'complete' : undefined}>
                  <input type="checkbox" checked={task.done} onChange={() => toggleTask(task.id)} />
                  <span>{task.text}</span>
                </label>
                <Button variant="danger" size="sm" onClick={() => deleteTask(task.id)}>
                  Delete
                </Button>
              </li>
            ))}
          </ul>
        ) : <p className="empty">No tasks to show</p>}
      </Card>
    </section>
  );
}
