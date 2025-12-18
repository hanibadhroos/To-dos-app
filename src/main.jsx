import { StrictMode, useState } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx';
import { BrowserRouter } from 'react-router-dom'
import { TodosContext } from './Contexts/TodosContext.jsx';

    



////Store the todos in local storage.
// localStorage.setItem('Todos', JSON.stringify(todos));

////Get todos of local storage.
// const storedTodos = localStorage.getItem('Todos');
// const initialTodos = storedTodos ? JSON.parse(storedTodos) : [];

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* <TodosContext value={todos}> */}
      <BrowserRouter>
        <App />
      </BrowserRouter>
    {/* </TodosContext> */}
  </StrictMode>,
)
