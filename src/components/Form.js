import { useEffect, useState } from 'react'
import './Todoform.css'

const Form = () => {
  const [title, setTitle] = useState("")
  const [des, setDes] = useState("")
  const [todos, setTodos] = useState([])

  // Load todos from localStorage
  useEffect(() => {
    const savedTodos = JSON.parse(localStorage.getItem("todo")) || []
    setTodos(savedTodos)
  }, [])

  // Save to localStorage whenever todos change
  useEffect(() => {
    localStorage.setItem("todo", JSON.stringify(todos))
  }, [todos])

  const submitting = (e) => {
    e.preventDefault()

    if (!title) {
      alert("Please enter the title!")
      return
    }
    if (!des) {
      alert("Please enter the description!")
      return
    }

    const newTodo = {
      id: Date.now(),
      title,
      description: des,
      completed: false,
      createdAt: new Date().toLocaleString()
    }

    setTodos([...todos, newTodo])
    setTitle("")
    setDes("")
  }

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id))
  }

  const toggleComplete = (id) => {
    setTodos(
      todos.map(todo =>
        todo.id === id
          ? { ...todo, completed: !todo.completed }
          : todo
      )
    )
  }

  return (
    <div className="container">
      <form className="form" onSubmit={submitting}>
        <label>Activity :</label>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Enter activity"
        />

        <label>Description :</label>
        <input
          type="text"
          value={des}
          onChange={(e) => setDes(e.target.value)}
          placeholder="Enter description"
        />

        <button type="submit">Add Todo</button>
      </form>

      <div className="todo-list">
        {todos.length === 0 && <p>No todos yet ✨</p>}

        {todos.map(todo => (
          <div
            key={todo.id}
            className={`todo-item ${todo.completed ? "completed" : ""}`}
          >
            <h3>{todo.title}</h3>
            <p>{todo.description}</p>
            <small>🕒 {todo.createdAt}</small>

            <div className="actions">
              <button onClick={() => toggleComplete(todo.id)}>
                {todo.completed ? "Undo" : "Complete"}
              </button>
              <button className="delete" onClick={() => deleteTodo(todo.id)}>
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Form
