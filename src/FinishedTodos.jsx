import React, { useContext } from "react";
import { TodosContext } from "./Contexts/TodosContext";
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';


export default function FinishedTodos(){
 
    
    const {todos, setTodos} = useContext(TodosContext);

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

    const completedTodos = todos.filter((todo) => {
        return todo.isCompleted; 
    });
    
    const finishedTodosList = completedTodos.map((todo)=>{
        if(todo.isCompleted == true){
            return (
                <li key={todo.id} style={{textDecoration: 'line-through', opacity: 0.7}}>
                    <b style={{margin:'8px'}}>{todo.title}</b>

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