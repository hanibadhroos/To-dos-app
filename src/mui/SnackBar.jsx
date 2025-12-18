import React from "react";
import DoneAllIcon from '@mui/icons-material/DoneAll';

export default function SnackBar({open, message}){

  if(open){
    return (
      <div className="snackbar">
        <i><DoneAllIcon/></i>|
        <p>{message}</p>
      </div>
    )
  }
}