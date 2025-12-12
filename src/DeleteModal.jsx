import React from "react";

export default function DeleteModal({open, onConfirm, onCancel}){

    if(open){
        return(
            
            <div className="delete-modal">
                <div className="delete-modal-container">
                    <div>
                        <h2>Are you sure to delete this todo?</h2>
                    </div>

                    <div>
                        <button style={{background:'red'}} onClick={onConfirm}>Delete</button>
                        <button style={{background:'gray', margin:'9px'}} onClick={onCancel}>Cancel</button>
                    </div>
                </div>
            </div>
        )
    }
    else{
        return null;
    }
}