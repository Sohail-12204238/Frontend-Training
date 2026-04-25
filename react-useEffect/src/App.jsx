// import React, { useEffect, useState } from 'react'

// const App = () => {
//     let[count,setCount]=useState(0)
//     console.log('component mounted...');
    
    // useEffect(()=>{
    //     console.log('effect run');
    // },[])

//     useEffect(()=>{
//         alert("Page has reloaded")
//     },[])

//   return (
//     <div>
//         <h1>{count}</h1>
//         <button onClick={()=>setCount(count+1)}>increase</button>
//     </div>
//   )
// }

// export default App


// import React, { useEffect, useState } from 'react'

// const App = () => {
//     let[count,setCount]=useState(0);
//     let[data,setData]=useState([]);
//     useEffect(() => {
//     let fetchUsers = async () => {
//         try {
//             let res = await fetch('https://jsonplaceholder.typicode.com/users');
//             let data = await res.json();
//             console.log(data);
//             setData(data); 
//         } catch (error) {
//             console.log(error);
//         }
//     }
//     fetchUsers();
// }, []);
//   return (
//     <div>
//       <h2>{count}</h2>
//       <button onClick={()=>setCount(count+1)}>click</button>
//       {
//         data.map((d)=>(
//             <ul key={d.id}>
//                 <li>{d.name}</li>
//             </ul>
//         ))
//       }
//     </div>
//   )
// }

// export default App

// import React, { useState } from 'react'
// import Child from './Child';

// const App = () => {
//   let[show,setShow]=useState(true);
//   return (
//     <div>
//       <button onClick={()=>setShow(!show)}>
//         {show?'Hide Child':'Show Child'}
//       </button>
//       {show && <Child/>}
//     </div>
//   )
// }
// export default App

// !-- axios
// import axios from 'axios';
// import React, { useEffect, useState } from 'react'

// const App = () => {
//   let[user,setUser]=useState([]);

//   useEffect(()=>{
//     axios.get('https://jsonplaceholder.typicode.com/users').then((res)=>setUser(res.data)).catch((err)=>console.log(err))
//   },[])

//   return (
//     <div>
//       {
//         user.map((u)=>(
//           <p key={u.id}>{u.name}</p>
//         ))
//       }
//     </div>
//   )
// }

// export default App


// !-- with async & await

import axios from 'axios';
import React, { useEffect, useState } from 'react'

const App = () => {
  let[user,setUser]=useState([]);
  useEffect(()=>{
    let fetchData=async ()=>{
      try{
        let res=await axios.get('https://jsonplaceholder.typicode.com/users')
        setUser(res.data)
      }catch(err){
        console.log(err);
      }
    };
    fetchData()
  },[]);
  return (
    <div>
      {
        user.map((i)=>(
        <p key={i.id}>{i.name}</p>
      ))
      }
    </div>
  )
}
export default App
