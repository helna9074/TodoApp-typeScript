
import React from 'react'
import { useState } from "react"
import type{ TodoTypes } from "../todo"
import TodoService from '../TodoService'
import { FaCheck, FaEdit } from 'react-icons/fa'
import { GiCancel } from 'react-icons/gi'
import { RiDeleteBinFill } from 'react-icons/ri'
import TodoForm from './TodoForm'

const TodoLIst = () => {
    const [todos,setTodos]=useState<TodoTypes[]>(TodoService.getTodos())
    const [editingTodoId,setEditingTodoId]=useState<number|null>(null)
    const [editedTodoText,setEditedTodoText]=useState<string>('')

    //function for handling edit actions
    const handleEditStart=(id:number,text:string)=>{
        setEditedTodoText(text)
        setEditingTodoId(id)
    }
    const handleEditCancel=()=>{
        setEditingTodoId(null)
        setEditedTodoText('')
    }
    const handleEditSave=(id:number)=>{
        if(editedTodoText.trim()!==''){
            const updateTodo=TodoService.updateTodo({id:id,text:editedTodoText,completed:false})  
            setTodos((prevTodo)=>prevTodo.map((todo)=>(todo.id===id? updateTodo:todo)))  
        }
        setEditedTodoText('')
        setEditingTodoId(null)
       
        
    }
    //functionn to delete Todo
    const handleDeleteTodo=(id:number)=>{
        TodoService.deleteTodo(id)
        setTodos((prevTodo)=>prevTodo.filter((todo)=>todo.id!==id))
    }
  return (
    <div className='todoContainer'>
      <div>
    <TodoForm setTodos={setTodos}/>
      </div>
      {todos.map((todo)=>(
          <div className='items' key={todo.id}>
            {editingTodoId===todo.id?(
                <div className='editedText'>
                    <input type="text" value={editedTodoText} autoFocus={true} onChange={(e)=>setEditedTodoText(e.target.value)}/>
                    <button onClick={()=>handleEditSave(todo.id)}>
                        <FaCheck/>
                    </button>
                    <button onClick={()=>handleEditCancel()}>
                       <GiCancel/>
                    </button>
                </div>
            ):(
              <div className="editBtn">
                <span>{todo.text}</span>
                <button onClick={()=>handleEditStart(todo.id,todo.text)}>
             <FaEdit/>
                </button>
              </div>
            )}
            <button onClick={()=>handleDeleteTodo(todo.id)}>
                <RiDeleteBinFill/>
            </button>

          </div>
      ))}
    </div>
  )
}

export default TodoLIst
