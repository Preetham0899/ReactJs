import React, { useState } from 'react';
import PropTypes from 'prop-types';

export default function TaskItem({ task, onToggle, onDelete, onUpdate }) {
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState(task.text);

  const save = () => {
    const trimmed = draft.trim();
    if (trimmed && trimmed !== task.text) onUpdate(task.id, trimmed);
    setIsEditing(false);
  };

  const cancel = () => {
    setDraft(task.text);
    setIsEditing(false);
  };

  return (
    <li className={`task-item ${task.completed ? 'task-item--done' : ''}`}>
      <label className="task-item__left">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggle(task.id)}
          aria-label={`Mark "${task.text}" as ${task.completed ? 'active' : 'completed'}`}
        />
        {isEditing ? (
          <input
            className="edit-input"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') save();
              if (e.key === 'Escape') cancel();
            }}
            autoFocus
          />
        ) : (
          <span className="task-text">{task.text}</span>
        )}
      </label>

      <div className="task-item__actions">
        {isEditing ? (
          <>
            <button className="btn btn--small" onClick={save}>Save</button>
            <button className="btn btn--small btn--ghost" onClick={cancel}>Cancel</button>
          </>
        ) : (
          <>
            <button className="btn btn--small" onClick={() => setIsEditing(true)}>Edit</button>
            <button className="btn btn--small btn--danger" onClick={() => onDelete(task.id)}>Delete</button>
          </>
        )}
      </div>
    </li>
  );
}

TaskItem.propTypes = {
  task: PropTypes.shape({
    id: PropTypes.string,
    text: PropTypes.string,
    completed: PropTypes.bool,
  }).isRequired,
  onToggle: PropTypes.func.isRequired,
  onDelete: PropTypes.func.isRequired,
  onUpdate: PropTypes.func.isRequired,
};
