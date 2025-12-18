import React, { useContext } from "react";
import { TodosContext } from "./Contexts/TodosContext";
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import TodoTitle from "./TodoTitle";
import { ToastContext } from "./Contexts/ToastContext";

export default function FinishedTodos(){
 
    
    const {todos, setTodos} = useContext(TodosContext);

    const {showHideToast} = useContext(ToastContext)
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
        showHideToast('تم اضافتها للمهام الغير منجزة بنجاح')
    }

    const completedTodos = todos.filter((todo) => {
        return todo.isCompleted; 
    });
    
    const finishedTodosList = completedTodos.map((todo)=>{
        if(todo.isCompleted == true){
            return (
                <li className="finish-todo"  key={todo.id}>
                    <TodoTitle  title={todo.title}/>

                    <CheckCircleOutlineIcon className={todo.isCompleted? 'completed' : 'un-completed'} onClick={()=>{handelCheck(todo.id)}}/>

                </li>
            )
        }
    });

    return(
        <div className="finished-todos">
            <h3>✅ المهام المنجزة:</h3>
            
            {finishedTodosList.length > 0 ? (
                // إذا كانت هناك مهام مكتملة
                <ul style={{listStyleType:'none'}}>
                    {finishedTodosList}
                </ul>
            ) : (
                // إذا لم تكن هناك مهام مكتملة
                <h2>لا توجد مهام منجزة حاليًا.</h2>
            )}
        </div>
    )
    // if (finishedTodosList){
    //     return(
    //         <ul>
    //             {finishedTodosList}
    //         </ul>
    //     )
    // }
    // else{
    //     return (
    //         <h2>No completed todos.</h2>
    //     )
    // }
}