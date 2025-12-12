import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Route, Routes } from 'react-router-dom'
import TodoHeader from './TodosHeader'
import AllTodos from './AllTodos'
import { useContext } from 'react';
import TodoDetails from './TodoDetails'
import EditTodo from './EditTodo'
import { TodosContext } from './Contexts/TodosContext'
import FinishedTodos from './FinishedTodos'
import UnfinishedTodos from './UnfinishedTodos'

function App() {

  const initialData = [
    {id:1, title: 'Reading Rich dad and poor dad book', des:''},
    {id:2, title: 'Complete design my e-commerce', des:''},
    {id:3, title: 'Go to the gym', des:''},
  ];

  const getInitialTodos = () => {
    const storedTodos = localStorage.getItem('Todos');
    // إذا كان هناك تخزين، نقوم بتحليله، وإلا نستخدم البيانات الافتراضية
    return storedTodos ? JSON.parse(storedTodos) : initialData;
  }
  
  const [todos, setTodos] = useState(getInitialTodos);

  useEffect(() => {
      localStorage.setItem('Todos', JSON.stringify(todos));
  }, [todos]);


  return (
    <>


      <TodosContext.Provider value={{todos, setTodos}}>
        {/* <AllTodos/> */}

              {/* Routes */}
        <Routes>

        <Route path='/' element={<TodoHeader/>}/>
        <Route path='/to-dos' element={<TodoHeader/>}>
          <Route index element={<AllTodos/>}/>
          <Route path=':todoId' element={<TodoDetails/>}/>
          <Route path='edit/:todoId' element={<EditTodo/>}/>
          <Route path='finished' element={<FinishedTodos/>}/>
          <Route path='unfinished' element={<UnfinishedTodos/>}/>
        </Route>

        </Routes>
      </TodosContext.Provider>





    </>
  )
}

export default App
