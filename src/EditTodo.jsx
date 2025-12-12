import React, { useContext } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useState } from "react";
import { TodosContext } from "./Contexts/TodosContext";
export default function EditTodo(){

    const {todoId} = useParams();

    const {todos, setTodos} = useContext(TodosContext);

    const todo = todos.find((t)=>{
        return t.id == todoId;
    })

    console.log(todo)

    const [myTodo, setMyTodo] = useState(todo);

    const navigate = useNavigate();

    function handelSubmit(e){
        e.preventDefault();

        setTodos((prevTodos) => {
            // 💡 الحل: إنشاء مصفوفة جديدة عن طريق استبدال العنصر القديم
            const updatedTodos = prevTodos.map((t) => {
                // إذا كان هذا هو الـ Todo الذي نبحث عنه، نُرجع النسخة المعدّلة (myTodo)
                if (t.id == todoId) {
                    return myTodo;
                }
                // وإلا، نُرجع الـ Todo الأصلي
                return t;
            });
            
            // 4. تحديث localStorage وتحديث حالة React
            localStorage.setItem('Todos', JSON.stringify(updatedTodos));
            
            // 5. الانتقال إلى صفحة المهام بعد التحديث
            navigate('/to-dos');
            
            return updatedTodos;
        });
    }

    // setMyTodo(todo);
    return(
        <div style={{paddingTop:'75px'}}>
            <form className="update-form" >
                <label htmlFor="title">Todo Title:</label>
                <input type="text" id="title" value={myTodo.title} style={{width:'90%'}} onChange={(e)=>{ setMyTodo({...todo, title: e.target.value})}}/>
                <br />
                <label htmlFor="description">Description:</label>
                <textarea  id="description"  style={{width:'90%'}} onChange={(e)=>{setMyTodo({...myTodo, des: e.target.value})}} value={myTodo.des}></textarea>

                <button style={{margin:'6px', backgroundColor:'blue'}} onClick={handelSubmit}>Update</button>
            </form>
        </div>
    )
}