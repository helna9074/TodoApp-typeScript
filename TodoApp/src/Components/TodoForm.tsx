import { useState } from "react"
import type { Dispatch, SetStateAction } from "react"
import TodoService from "../TodoService"
import type { TodoTypes } from "../todo"

interface PropTypes{
  setTodos:Dispatch<SetStateAction<TodoTypes[]>>
}


 
const TodoFrom =({setTodos}:PropTypes) => {
  const [newTodoText,setNewTodoText]=useState<string>("")
  const handleAddTodo=()=>{
        if(newTodoText.trim()!==''){
            const newTodo=TodoService.addTodos(newTodoText)
            setTodos((prevTodos)=>[...prevTodos,newTodo])
            setNewTodoText('')
        }
    }
  return (
   
    <div>
         <input
        type="inputForm"
        value={newTodoText}
        onChange={(e) => setNewTodoText(e.target.value)}
        placeholder="Enter todo"
        autoFocus={true}
    
      />
      <button onClick={handleAddTodo}>Add</button>
    </div>
  )
}

export default TodoFrom
