import React, { useContext } from "react";
import { useParams } from "react-router-dom";
import { TodosContext } from "./Contexts/TodosContext";
import { Container } from "@mui/material";

export default function TodoDetails(){

    const {todoId} = useParams();

    const allTodos = useContext(TodosContext);

    const todo = allTodos.find((t)=>{
        return t.id == todoId;
    });

    return(
        <Container maxWidth='sm' >
            <b>Hani</b>
            <h3>{todo.title}</h3>
            <p>{todo.description}</p>

        </Container>
    )
}