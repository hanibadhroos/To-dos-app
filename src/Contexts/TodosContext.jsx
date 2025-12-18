import { createContext, useReducer } from "react";
import TodosReducer from "../Reducers/TodosReducer.jsx"

export let TodosContext = createContext([]);

const TodosProvider = ({children}) => {

    const [todos, todosDispatch] = useReducer(TodosReducer, []);
    return(
        <TodosContext.Provider value={{todos: todos, dispatch: todosDispatch}}>
            {children}
        </TodosContext.Provider>
    )

}



export default TodosProvider;