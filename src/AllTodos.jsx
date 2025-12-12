import React, { useState } from 'react'
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import { Container } from '@mui/material';
import TodoTitle from './TodoTitle';
import TodoDescription from './TodoDescription';
import { useContext } from 'react';
import { TodosContext } from './Contexts/TodosContext';
import { Link } from 'react-router-dom';
import DeleteModal from './DeleteModal';
import EditModal from './EditModal';
import AddModal from './AddModal';


export default function AllTodos(){

    const {todos, setTodos} = useContext(TodosContext);

    const [openDeleteModal, setOpenDeleteModal] = useState(false);
    
    const [openEditModal, setOpenEditModal] = useState(false);

    const [openAddModal, setOpenAddModal] = useState(false);
    
    const [newTodo, setNewTodo] = useState({id:'', title: '', description: ''});

    const [todoToDelete, setTodoToDelete] = useState(null); 

    const [todoToEdit, setTodoToEdit] = useState(null);



    const todosList = todos.map((todo)=>{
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


    function addNewTodo(){
        setOpenAddModal(true);
    }

    function confirmAddNewTodo(){

        const newId = todos.length > 0 ? todos[todos.length - 1].id + 1 : 1;
        const todoToAdd = {
            id: newId,
            title: newTodo.title,
            des: newTodo.des || '',
            isCompleted: false
        };

        setTodos((prevTodos)=>{
            const updatedTodos = [...prevTodos, todoToAdd];

            return updatedTodos;
        })

        setOpenAddModal(false);
        setNewTodo(null);

    }

    function backFromAdd(){
        setOpenAddModal(false);
    }

    function handelCheck(todoId){
        const updatedTodos = todos.map((todo)=>{

            if(todo.id == todoId){
                return {
                    ...todo,
                    isCompleted: !todo.isCompleted 
                };
            }
            else{
                return todo
            }
        });

        setTodos(updatedTodos); 
    }

    function deleteTodo(id){

        setTodoToDelete(id);

        setOpenDeleteModal(true);
    }

    function confirmDelete(){
        if(todoToDelete){
            const updatedTodos = todos.filter((todo) => todo.id !== todoToDelete);
            setTodos(updatedTodos);
            
            setOpenDeleteModal(false);
            setTodoToDelete(null);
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

        const updatedTodos = todos.map((todo)=>{
            if(todo.id == todoToEdit.id){
                const myUpdatedTodo = {id:todo.id, title: todoToEdit.title, des: todoToEdit.des, isCompleted: todoEdit.isCompleted}

                return myUpdatedTodo;

            }
            else{
                return todo;
            }
        })

        setTodos(updatedTodos);

        setOpenEditModal(false);

        setTodoToEdit(null);
    }

    function backFromEdit(){

        setTodoToEdit(null);

        setOpenEditModal(false)

    }

    

 

    return(
        <div>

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