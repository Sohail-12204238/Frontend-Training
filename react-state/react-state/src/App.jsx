// import React, { useState } from 'react'

// const App = () => {

//     let [count,setCount]=useState(0)
//     console.log(count);

//     let increment=()=>{
//       setCount(count=count+1)
//     }
//   return (
//     <div>
//       <h1>{count}</h1>
//       <button onClick={increment}>Increment</button>
//     </div>
//   )
// }

// export default App

// const App = () => {
//   let users=['subodh','vishnu','sai']
//   let [name,setName]=useState(users);
//   console.log(name);

//   let setUser=()=>{
//     setName([...name,'saurabh'])
//   }
//   return(
//     <div>
//       <ul>
//         {
//           name.map((item,index)=>(
//             <li key={index}>
//               {item}
//             </li>
//           ))
//         }
//       </ul>
//       <button onClick={setUser}>Add User</button>
//     </div>
//   )
// }
// export default App

// !--- passing object
// import React, { useState } from 'react'

// const App = () => {
//   let[user,setUser]=useState({
//     userName:'sushant',
//     marks:45
//   });
//   console.log(user);

//   let updateMarks=()=>{
//     setUser({...user,marks:user.marks+10})
//   }
//   return (
//     <div>
//       <h2>{user.userName} {user.marks}</h2>
//       <button onClick={updateMarks}>Increase Marks</button>
//     </div>
//   )
// }
// export default App

// !--- pass null as state
// import {useState} from "react"

// const App = () =>{
//   let [data,setData]=useState(null);
//   console.log(data);
//   return(
//     <div>
//       {
//         data?<h3>{data}</h3>: <h3>No Data</h3>
//       }
//       <button onClick={()=>setData('Data Loaded...')}>Change</button>
//     </div>
//   )
// }
// export default App


// !--- conditional rendering
// import React, { useState } from 'react'

// const App = () => {
//     let[role,setRole]=useState('guest');
//     console.log(role);
    
//   return (
//     <div>
//       <button onClick={()=>setRole('guest')}>Guest</button>
//       <button onClick={()=>setRole('admin')}>Admin</button>
//       <button onClick={()=>setRole('user')}>User</button>  
//       {
//         role==='guest' && <h1>You are guest</h1>
//       }
//       {
//         role==='user' && <h1>User Page</h1>
//       }    
//       {
//         role==='admin' && <h1>Admin Page</h1>
//       }
//     </div>
    
//   )
// }
// export default App


