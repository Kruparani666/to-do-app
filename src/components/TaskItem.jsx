import React, { useContext, useState } from 'react';
import { TaskContext } from '../context/TaskContext';
import './TaskItem.css';

const TaskItem = ({ task, index }) => {
  const { toggleTask, deleteTask, editTask } = useContext(TaskContext);
  const [isEditing, setIsEditing] = useState(false);
  const [text, setText] = useState(task.text);

  const handleEdit = () => {
    if (isEditing) {
      editTask(index, text);
    }
    setIsEditing(!isEditing);
  };

  return (
    <div className={`task-item ${task.completed ? 'completed' : ''}`}>
      {isEditing ? (
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="edit-input"
        />
      ) : (
        <span onClick={() => toggleTask(index)}>{task.text}</span>
      )}
      <div className="task-actions">
        <button onClick={handleEdit}>{isEditing ? '💾' : '✏️'}</button>
        <button onClick={() => deleteTask(index)}>🗑️</button>
      </div>
    </div>
  );
};

export default TaskItem;
