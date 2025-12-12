import React from "react";
import { Link, Outlet } from "react-router-dom";
import './TodosHeader.css'
export default function TodoHeader(){
    return(
        <>
            <div className="header">
                <ul>
                    <li>
                        <Link to='/to-dos'>All Todos</Link>
                        <Link to='/to-dos/finished'>Finished Todos</Link>
                        <Link to='/to-dos/unfinished'>Unfinished Todos</Link>

                    </li>
                </ul>
            </div>

            <div style={{padding:'50px'}}>
                <Link to='/to-dos'>
                    <h3>
                        Manage your to-dos easyly.
                    </h3>
                </Link>
            </div>

            <div style={{minHeight:'100vh'}}>
                <Outlet/>
            </div>

        </>
    )
}