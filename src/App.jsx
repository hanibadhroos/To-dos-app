import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Route, Routes } from 'react-router-dom'
import TodoHeader from './TodosHeader'
import AllTodos from './AllTodos'
import { useContext, useReducer } from 'react';
import TodoDetails from './TodoDetails'
import EditTodo from './EditTodo'
import { TodosContext } from './Contexts/TodosContext'
import FinishedTodos from './FinishedTodos'
import UnfinishedTodos from './UnfinishedTodos'
import Snackbar from './mui/SnackBar'
import { ToastContext } from './Contexts/ToastContext'
import TodosReducer from './Reducers/TodosReducer' 
import TodosProvider from './Contexts/TodosContext';


function App() {

  const initialData = [
    {id:1, title: 'Reading Rich dad and poor dad book', des:''},
    {id:2, title: 'Complete design my e-commerce', des:''},
    {id:3, title: 'Go to the gym', des:''},
  ];

  const [openSnackBar, setOpenSnackBar] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  function showHideToast(message){
    setOpenSnackBar(true)
    setToastMessage(message)
    setTimeout(()=>{
      setOpenSnackBar(false)
    }, 2000)
  }

  const getInitialTodos = () => {
    const storedTodos = localStorage.getItem('Todos');
    // إذا كان هناك تخزين، نقوم بتحليله، وإلا نستخدم البيانات الافتراضية
    return storedTodos ? JSON.parse(storedTodos) : initialData;
  }
  
  // const [todos, setTodos] = useState(getInitialTodos);
  const [todos, dispatch] = useReducer(TodosReducer, []);

  useEffect(() => {
      dispatch({type: 'loaded', action:{}})
  }, []);


  return (
    <>
    <TodosProvider>
    <ToastContext.Provider value={{showHideToast}}>
      <TodosContext.Provider value={{todos, dispatch}}>
        {/* <AllTodos/> */}

            
        <Snackbar 
            open={openSnackBar} 
            message={toastMessage}
        />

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
    </ToastContext.Provider>
    </TodosProvider>



    </>
  )
}

export default App
