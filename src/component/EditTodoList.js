import './EditTodoList.css';
import { useEffect, useRef } from 'react';
function EditTodoList(props){
    const taskValueEdit = useRef(null);
    useEffect(() => {
        taskValueEdit.current.value = props.todos[props.editIndex];
    }, [props.editIndex])

    const closeBtn = () => {
        props.setIsEdit(false);
    }

    const editBtn = () => {
        const newTodos = [...props.todos]
        newTodos[props.editIndex] = taskValueEdit.current.value;
        props.setTodos(newTodos);
        props.setIsEdit(false);
    }
    return(
        <div className="container">
            <form className="editForm">
                <div className="header">
                    <h1>Edit</h1>
                    <p onClick={closeBtn}>X</p>
                </div>
                <div className="inputContainer">
                    <label htmlFor="task">Task Name</label>
                    <input ref={taskValueEdit} type="text" placeholder="Input Task" className='inputTask'/>
                </div>
                <div className="button">
                    <button onClick={closeBtn}>Close</button>
                    <button type='submit' onClick={editBtn}>Edit</button>
                </div>
            </form>
        </div>
    )
}
export default EditTodoList;