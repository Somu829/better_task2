import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';

export default function TaskForm({ task, onSubmit, onCancel }) {
  const isEditing = !!task?.id;

  const [title, setTitle] = useState(task?.title || '');
  const [description, setDescription] = useState(task?.description || '');
  const [touched, setTouched] = useState(false);

  // Reset form whenever a new task is loaded (for editing)
  useEffect(() => {
    setTitle(task?.title || '');
    setDescription(task?.description || '');
    setTouched(false);
  }, [task]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setTouched(true);

    const trimmedTitle = title.trim();
    if (!trimmedTitle) return; // Dont allow empty titles

    onSubmit({ title: trimmedTitle, description });

    // If were adding a new task,clear the fields afterward
    if (!isEditing) {
      setTitle('');
      setDescription('');
      setTouched(false);
    }
  };

  const showError = touched && !title.trim();

  return (
    <form
      onSubmit={handleSubmit}
      style={{ marginTop: 8 }}
      aria-label={isEditing ? 'Edit Task' : 'Add Task'}
    >
      <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
        
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <input
            type="text"
            placeholder="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            onBlur={() => setTouched(true)}
            style={{ padding: '6px 8px', minWidth: 220 }}
          />
          {showError && (
            <small style={{ color: 'crimson' }}>Title is required.</small>
          )}
        </div>

        
        <input
          type="text"
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          style={{ padding: '6px 8px', flex: 1 }}
        />

        
        <button
          type="submit"
          disabled={!title.trim()}
          style={{ marginLeft: 8, padding: '6px 10px' }}
        >
          {isEditing ? 'Save' : 'Add'}
        </button>

        
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            style={{ marginLeft: 8, padding: '6px 10px' }}
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}

TaskForm.propTypes = {
  task: PropTypes.shape({
    id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
    title: PropTypes.string,
    description: PropTypes.string,
  }),
  onSubmit: PropTypes.func.isRequired,
  onCancel: PropTypes.func,
};

TaskForm.defaultProps = {
  task: null,
  onCancel: null,
};
