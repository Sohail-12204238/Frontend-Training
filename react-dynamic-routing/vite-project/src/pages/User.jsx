import React, { useEffect, useState } from 'react'

const User = () => {
    let{id}=useParams();
    let[user,setUser]=useState(null);

    useEffect(()=>{
        fetch()
    })
  return (
    <div>
      <h1>User Page</h1>
      <h3>User Id:{id}</h3>
      <Link to='/'>Back To Home</Link>
    </div>
  )
}

export default User
