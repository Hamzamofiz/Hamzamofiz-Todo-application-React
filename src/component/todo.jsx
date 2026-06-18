import React, { useState } from 'react'
import './todo.css'

const Todo = () => {
  const [userinput, setInputtext] = useState("")
  const [todo, setTodo] = useState([]);

  let onsubmit = () => {
    if (userinput.trim() == "") {
      alert('fill the input')
      return;
    }
    setTodo([...todo, userinput])
    setInputtext('')
  };
  const deleteTask = (index) => {
    setTodo(todo.filter((_, i) => i !== index))
  };
  
  return (
    <div>
      <h1>todo</h1>
      <div className="todo-container">
        <input type="text" placeholder='Add Here' value={userinput} onChange={(e) => setInputtext(e.target.value)} />
        <button onClick={onsubmit}>Done</button>
      </div>
      <div className='todo-data'>
        <ul>
          {todo.map((task, index) => (
            <li kay={index}>
              {task}
              <button onClick={() => deleteTask(index)}>Delete</button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export default Todo
