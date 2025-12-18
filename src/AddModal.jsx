import React from "react";

export default function AddModal({open, onConfirm, onBack, todoToAdd, setNewTodo}){

    if(open){
        return (
            <div className="adding-modal">
                <div className="container">
                    <label htmlFor="title">Title:</label>
                    <input type="text" value={todoToAdd.title} onChange={(e)=>{setNewTodo({...todoToAdd, title: e.target.value, des: todoToAdd.des, isCompleted: todoToAdd.isCompleted})}}/>
                    <label htmlFor="des">Description:</label>
                    <textarea id="des" value={todoToAdd.des} onChange={(e)=>{setNewTodo({...todoToAdd, title: todoToAdd.title, des: e.target.value, isCompleted: todoToAdd.isCompleted})}}></textarea>
                    <div className="adding-actions">
                        <button onClick={onConfirm} disabled={todoToAdd.title == ""? true : false} className={todoToAdd.title? '' : 'disabled'}>Add</button>
                        <button onClick={onBack}>Back</button>
                    </div>
                </div>
            </div>
        )
    }

}