import { useReducer } from "react";

export default function TodosReducer(currentTodos, action){

    switch(action.type){
        case "added":{
            const newId = currentTodos.length > 0 ? currentTodos[currentTodos.length - 1].id + 1 : 1;
            const todoToAdd = {
                id: newId,
                title: action.payload.newTitle,
                des:'',
                isCompleted: false
            };
            const updatedTodos= [...currentTodos, todoToAdd]
            localStorage.setItem('Todos', JSON.stringify(updatedTodos))
            return updatedTodos;
        }

        case "deleted":{
            const updatedTodos = currentTodos.filter((todo) => todo.id !== action.payload.todoToDelete);
            localStorage.setItem('Todos', JSON.stringify( updatedTodos))
            return updatedTodos;
        }

        case "checked":{
            const updatedTodos = currentTodos.map((todo)=>{
                if(todo.id == action.payload.todoId){
                    return {
                        ...todo,
                        isCompleted: !todo.isCompleted 
                    };
                }
                else{
                    return todo
                }
            });
    
            localStorage.setItem('Todos', JSON.stringify( updatedTodos))
            return updatedTodos;
        }
        case "loaded": {
            const storageTodos = JSON.parse(localStorage.getItem('Todos')) ?? [];
            return storageTodos;
        }

        case "updated" :{

            const updatedTodos = currentTodos.map((todo)=>{
                if(todo.id == action.payload.id){
                    const myUpdatedTodo = {id:todo.id, title: action.payload.title, des: action.payload.des, isCompleted: action.payload.isCompleted}
                    return myUpdatedTodo;

                }
                else{
                    return todo;
                }
            })
            localStorage.setItem('Todos', JSON.stringify( updatedTodos));
            return updatedTodos;
        }

        default:{
            throw Error('Unkwon action ' + action.type)
        }
    }
    return [];
}