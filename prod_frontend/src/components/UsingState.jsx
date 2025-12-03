import React from 'react';
import { useState,useEffect } from 'react';

function UsingState(){
    const [users,setUsers] = useState([]);

     useEffect(()=>{
        fetch("")
        .then(res => res.json())
        .then(data => setUsers(data))
    },[]);
    return(
        <div>
           {users.map(u =><p key={u.id}>{u.name}</p>)}
        </div>
    )
};
export default UsingState;