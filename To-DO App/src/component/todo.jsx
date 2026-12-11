import React, { useState } from 'react';

function Todo() {
const [tasks, setTasks] = useState([
  { id: 1, text: 'Task 1', completed: false },
  { id: 2, text: 'Task 2', completed: false },
  { id: 3, text: 'Task 3', completed: false },
]);

const [newTask, setNewTask] = useState('');

function handleChange(event) {
  setNewTask(event.target.value);
}

function handleAdd(event) {
    event.preventDefault();
    if (newTask.trim() !== '') {
      const newTaskObj = {
        id: Date.now(),
        text: newTask,
        completed: false,
      };
      setTasks([...tasks, newTaskObj]);
      setNewTask('');
    }
  }

  function handleCheck(id) {
    const updatedTasks = tasks.map((task) => {
      if (task.id === id) {
        return { ...task, completed: !task.completed };
      }
      return task;
    });
    setTasks(updatedTasks);
  }
   
  function handleDelete(id) {
    const updatedTasks = tasks.filter((task) => task.id !== id);
    setTasks(updatedTasks);
    };

    return (
        <div>
            <h1>To-Do List</h1>
            <form onSubmit={handleAdd}>
                <input type="text" value={newTask} onChange={handleChange} placeholder="Add a new task..." />
                <button type="submit">Add</button>
            </form>

            <ul>
                {tasks.map((task) => (
                    <li key={task.id}>
                        <input
                            type="checkbox"
                            checked={task.completed}
                            onChange={() => handleCheck(task.id)}
                        />
                        <span className={task.completed ? 'completed' : ''}>
                            {task.text}
                            </span>

                            <button onClick={() => handleDelete(task.id)}>Delete</button>
                    </li>
                ))}
            </ul>
        </div>
    );
  }

export default Todo; 
        
  