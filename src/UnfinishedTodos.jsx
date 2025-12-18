import React, { useContext } from "react";
import { TodosContext } from "./Contexts/TodosContext";
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import { ToastContext } from "./Contexts/ToastContext";
import TodoTitle from "./TodoTitle";

export default function UnfinishedTodos(){
    
    const {todos, setTodos} = useContext(TodosContext);

    const {showHideToast} = useContext(ToastContext)

    const unCompletedTodos = todos.filter((todo)=>{
        return todo.isCompleted == false;
    })

    const unCompletedTodosList = unCompletedTodos.map((todo)=>{
        if(todo.isCompleted == false){
            return (
                <li className="unfinished-todo" key={todo.id} style={{textDecoration: todo.isCompleted? 'line-through' : '', opacity: 0.7}}>
                    <TodoTitle title={todo.title}/>

                    <CheckCircleOutlineIcon className={todo.isCompleted? 'completed' : 'un-completed'} onClick={()=>{handelCheck(todo.id)}}/>

                </li>
            )
        }
    })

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
        showHideToast('تم اضافتها للمهام المنجزة بنجاح')

    }
    return(
        <div className="finished-todos">
            <h3> المهام الغير المنجزة:</h3>
            
            {unCompletedTodosList.length > 0 ? (
                // إذا كانت هناك مهام مكتملة
                <ul style={{listStyleType:'none'}}>
                    {unCompletedTodosList}
                </ul>
            ) : (
                // إذا لم تكن هناك مهام مكتملة
                <h2>لا توجد مهام غير منجزة حاليًا.</h2>
            )}
        </div>
    )

}