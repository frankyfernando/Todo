import "./TodoList.css";
import { FaTrash } from "react-icons/fa";
import { MdEdit } from "react-icons/md";
function TodoList(props){
    return(
        <div className="AddTodoList">
            {props.todos.length !== 0 ? (
                <ul>
                    {props.todos.map((todo, index) => {
                        return(
                            <li key={index}>
                                <input ref={props.inputTodo} type="checkbox" className="checkbox"/>
                                <p className="toDo">{todo}</p>
                                <div className="buttonTodo">
                                    <button className="edit" onClick={() => props.editTodo(index)}><MdEdit size="20px"/></button>
                                    <button className="remove" onClick={() => props.removeTodos(index)}><FaTrash size="20px"/></button>
                                </div>
                            </li>
                        )
                    })}
                </ul>
            ) : null}
        </div>
    )
};

export default TodoList;
