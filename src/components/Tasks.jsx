import React, { useState, useContext } from 'react';
import { TaskContext } from '../context/TaskContext';
import TaskItem from './TaskItem';
import './Tasks.css';

const Tasks = () => {
  const { tasks, addTask } = useContext(TaskContext);
  const [text, setText] = useState('');
  const [filter, setFilter] = useState('all');

  const handleAdd = () => {
    if (text.trim()) {
      addTask(text);
      setText('');
    }
  };

  const filteredTasks = tasks.filter(task => {
    if (filter === 'done') return task.completed;
    if (filter === 'not_done') return !task.completed;
    return true;
  });

  return (
    <div className="tasks-container">
      <div className="task-filter">
        <button onClick={() => setFilter('all')} className={filter === 'all' ? 'active' : ''}>All</button>
        <button onClick={() => setFilter('done')} className={filter === 'done' ? 'active' : ''}>Done</button>
        <button onClick={() => setFilter('not_done')} className={filter === 'not_done' ? 'active' : ''}>Not done</button>
      </div>

      <div className="task-input">
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Add a task"
        />
        <button onClick={handleAdd}>➕</button>
      </div>

      <div className="task-list">
        {filteredTasks.map((task, index) => (
          <TaskItem key={index} index={index} task={task} />
        ))}
      </div>
    </div>
  );
};

export default Tasks;
