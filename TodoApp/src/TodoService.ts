import type { TodoTypes } from "./todo";

const LOCAL_STORAGE_KEY = 'todos'
const TodoService ={
    getTodos:():TodoTypes[]=>{
        const todos= localStorage.getItem(LOCAL_STORAGE_KEY)
        return todos?JSON.parse(todos):[]
    },
    addTodos:(text:string):TodoTypes=>{
        const todos=TodoService.getTodos()
        const newTodo={
            id:todos.length+1,
            text,
            completed:false
        }
      
        const updatedTodo=[...todos,newTodo]
        localStorage.setItem(LOCAL_STORAGE_KEY,JSON.stringify(updatedTodo))
        return newTodo
    },
    updateTodo:(todo:TodoTypes):TodoTypes=>{
        const todos=TodoService.getTodos()
        const updatedTodos=todos.map(t=>t.id===todo.id?todo:t)
        localStorage.setItem(LOCAL_STORAGE_KEY,JSON.stringify(updatedTodos))
        return todo
    },
    deleteTodo:(id:number):void=>{
        const todos=TodoService.getTodos()
        const updatedTodos=todos.filter(t=>t.id!==id)
        localStorage.setItem(LOCAL_STORAGE_KEY,JSON.stringify(updatedTodos))
    }
}
export default TodoService