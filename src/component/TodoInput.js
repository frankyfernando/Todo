import { useRef, useState } from 'react';
import './TodoInput.css';

function TodoInputList(props){
    const [inputValue, setInputValue] = useState("");
    const inputTodo = useRef(null);
    const submitTodo = (e) => {
        e.preventDefault();
        if(inputValue.trim()){
            props.addTodo(inputValue);
            setInputValue("");
        }
        inputTodo.current.value = "";
    }
    return(
        <form onSubmit={submitTodo}>
            <input ref={inputTodo} type='text' className='inputTodo' name="Todo" onChange={(e) => setInputValue(e.target.value)} placeholder='Type your task here...'/>

            <button type='submit' className='submitButton'>+ Add</button>
        </form>
    );
};

export default TodoInputList;