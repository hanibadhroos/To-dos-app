import React from "react";

export default function TodoTitle({title, isCompleted}){

    console.log(isCompleted);
    return(
        <>
            <b style={{textDecoration: isCompleted? 'line-through' : 'none'}}>{title}</b>
        </>
    )
}