import React from "react";

export default function EditModal({open, onSave, onBack, todo, setTodo}){

    if(open){
        return(
            <div className="edit-modal">
                <div className="edit-modal-container">
                    <label htmlFor="title">Title:</label>
                    <input style={{width:'100%'}} id="title" type="text" value={todo.title}  onChange={(e)=>{setTodo({...todo, title: e.target.value, des: todo.des, isCompleted: todo.isCompleted})}}/>
                    <label htmlFor="des">Description:</label>
                    <textarea id="des" value={todo.des} onChange={(e)=>{ setTodo({...todo,  title: todo.title, isCompleted: todo.isCompleted ,des: e.target.value})}}></textarea>
                    <hr style={{width:'100%'}}/>
                    <div className="editActions">
                        <button className="save-btn" disabled={todo.title == ""? true : false}  onClick={onSave}>Save</button>
                        <button className="back-btn" onClick={onBack}>Back</button>
                    </div>

                </div>
            </div>
        )
    }
}