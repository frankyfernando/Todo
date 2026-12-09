import './App.css';
import { useState } from 'react';
import TodoInput from './component/TodoInput';
import TodoList from './component/TodoList';
import EditTodoList from './component/EditTodoList';
function App() {
  const [todos, setTodos] = useState([]);
  const [isEdit, setIsEdit] = useState(false);
  const [editIndex, setEditIndex] = useState();

  // Menambahkan todo
  const addTodo = (todo) => {
    setTodos([...todos, todo]);
  };

  // Menghapus todo
  const removeTodos = (index) => {
    const newTodos = [...todos];
    newTodos.splice(index, 1);
    setTodos(newTodos);
  }

  // Mengedit Todo
  const editTodo = (index) => {
    setEditIndex(index);
    setIsEdit(true);
  }

  return (
    <div className="App">
      <header>To Do List</header>
      
      <div className='TodoContainer'>
        <TodoInput addTodo={addTodo}/>
        <TodoList editTodo={editTodo} todos={todos} removeTodos={removeTodos}/>
      </div>

      {isEdit && <EditTodoList todos={todos} setTodos={setTodos} editIndex={editIndex} isEdit={isEdit} setIsEdit={setIsEdit}/>}

    </div>
  );
}

export default App;
