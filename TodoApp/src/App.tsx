import {  FaClipboardList, FaPen } from "react-icons/fa"
import TodoLIst from "./Components/TodoLIst"



function App() {
 

  return (
    <div className="App">
      <div className="header">
        <div className="logoside">
          <FaPen/>
          <h1>What to Do</h1>
          <FaClipboardList/>
        </div>
      </div>
      <TodoLIst/>
    </div>
  )
}

export default App
