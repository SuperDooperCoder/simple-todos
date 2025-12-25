// Write your code here
import './index.css'

const TodoItem = props => {
  const {singleTodoItem, deleteTask} = props
  const {id, title} = singleTodoItem
  const onDelete = () => {
    deleteTask(id)
  }
  return (
    <li>
      <div className="single-task-container">
        <p className="task-title">{title}</p>
        <button type="button" className="button" onClick={onDelete}>
          Delete
        </button>
      </div>
    </li>
  )
}

export default TodoItem
