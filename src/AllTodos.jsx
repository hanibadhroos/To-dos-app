import React, { useState, useReducer } from 'react'
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import { Container } from '@mui/material';
import TodoTitle from './TodoTitle';
import TodoDescription from './TodoDescription';
import { useContext, useEffect } from 'react';
import { TodosContext } from './Contexts/TodosContext';
import { Link } from 'react-router-dom';
import DeleteModal from './DeleteModal';
import EditModal from './EditModal';
import AddModal from './AddModal';
import { ToastContext } from './Contexts/ToastContext';
import TodosReducer from './Reducers/TodosReducer';
import SnackBar from './mui/SnackBar';


export default function AllTodos(){

    // const {todos2, setTodos} = useContext(TodosContext);

    const {showHideToast} = useContext(ToastContext)

    const [openDeleteModal, setOpenDeleteModal] = useState(false);
    
    const [openEditModal, setOpenEditModal] = useState(false);

    const [openAddModal, setOpenAddModal] = useState(false);
    

    const [newTodo, setNewTodo] = useState({id:'', title: '', description: ''});

    const [todoToDelete, setTodoToDelete] = useState(null); 

    const [todoToEdit, setTodoToEdit] = useState(null);

    // const [todos, dispatch] = useReducer(TodosReducer, []);
    const {todos, dispatch} = useContext(TodosContext);

    useEffect(()=>{
        dispatch({type: 'loaded'})
    }, [])

    var todosList = ''
    if(todos){
        todosList = todos.map((todo)=>{

            return(
                <li key={todo.id} >
                    <Link style={{color:'black'}} to={`/to-dos/${todo.id}`}>
                        <div style={{textAlign:'left'}}>
                            {/* <b>Todo 1</b>
                            <p>Todo 1 description</p>  */}
                            <TodoTitle title={todo.title} isCompleted={todo.isCompleted}/>
                            <TodoDescription des={todo.description} />
                        </div>
    
                    </Link>
    
                    <div className='main-actions-btns'>
                        <DeleteIcon  onClick={()=>{deleteTodo(todo.id)}}/>
                        <EditIcon onClick={()=>{todoEdit(todo)}}/>
                        <CheckCircleOutlineIcon  onClick={()=>{handelCheck(todo.id)}} className={todo.isCompleted? 'completed' : 'un-completed'} />
                    </div>
                </li>
            )
    })
    }
    else{
        todosList = ''
    }
  

    // const snackType = ''; ////  may be done or failed
    function addNewTodo(){
        setOpenAddModal(true);
    }

    function confirmAddNewTodo(){

        dispatch({type: 'added', payload: {newTitle: newTodo.title}});
        setOpenAddModal(false);
        setNewTodo({id:'', title: '', description: ''});
        showHideToast('تمت الاضافة بنجاح');

    }

    function backFromAdd(){
        setOpenAddModal(false);
    }

    function handelCheck(todoId){
    
        dispatch({type: 'checked', payload: {todoId} });

        showHideToast('تم التعديل بنجاح');
    }

    function deleteTodo(id){

        setTodoToDelete(id);

        setOpenDeleteModal(true);
    }

    function confirmDelete(){
        if(todoToDelete){
            dispatch({type: 'deleted', payload:{todoToDelete}})
            setOpenDeleteModal(false);
            showHideToast('تم الحذف بنجاح')
        }


    }

    function cancelDelete(){
        setOpenDeleteModal(false);
        setTodoToDelete(null);
    }

    function todoEdit(todo){

        setTodoToEdit(todo);

        setOpenEditModal(true);
    }

    function saveEdit(){

        dispatch({type: 'updated', payload:todoToEdit})

        setOpenEditModal(false);

        setTodoToEdit(null);

        showHideToast('تم التعديل بنجاح')

    }

    function backFromEdit(){

        setTodoToEdit(null);

        setOpenEditModal(false)

    }

    

 

    return(
        <div className="todos-parent">

            <button className='main-add-btn' onClick={addNewTodo}>
                + Add new Todo
            </button>
            <br />
            <Container maxWidth="sm">
                <ul className='todo-list'>
                    {todosList}
                </ul>
            </Container>

            <DeleteModal
              open={openDeleteModal}
              onConfirm={confirmDelete}
              onCancel={cancelDelete}
              />

            <EditModal 
                open={openEditModal}
                onSave={saveEdit}
                onBack={backFromEdit}
                todo={todoToEdit}
                setTodo={setTodoToEdit}
            /> 

            <AddModal
             open={openAddModal}
             onConfirm={confirmAddNewTodo}
             onBack={backFromAdd}
             todoToAdd={newTodo}
             setNewTodo={setNewTodo}
            />

        </div>
    )
}