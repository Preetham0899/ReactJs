import React, { useState } from 'react';
import PropTypes from 'prop-types';

export default function TaskForm({ onAdd }) {
  const [text, setText] = useState('');

  const submit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    onAdd(text);
    setText('');
  };

  return (
    <form className="task-form" onSubmit={submit}>
      <input
        className="input"
        type="text"
        placeholder="Add a new task..."
        value={text}
        onChange={(e) => setText(e.target.value)}
        aria-label="New task text"
      />
      <button className="btn" type="submit">Add</button>
    </form>
  );
}

TaskForm.propTypes = {
  onAdd: PropTypes.func.isRequired,
};
