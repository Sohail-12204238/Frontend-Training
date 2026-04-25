import React, { useState } from 'react'

const App = () => {
    let[data,setData]=useState({
        userName:'',
        password:'',
        gender:'',
        skills:[],
        option:'',
        message:'',
    });

    let handleChange=(e)=>{
        // console.log(e.target.value);
        let{name,value}=e.target;
        setData({...data,[name]:value})
    }

    //handle check
    let handleCheck=(e)=>{
        console.log(e);
        let{value,checked}=e.target;
        setData({...data,skills:checked?[...data.skills,value]:data.skills.filter((i)=>i!==value)})        
    };
  return (
    <div>
      <form action="">
        <input type="text" name="userName" id="" value={data.userName} placeholder='userName' onChange={handleChange}/> <br />
        <br />
        <input type="text" name="password" id="" value={data.password} placeholder='password' onChange={handleChange}/> <br />
        Male <input type="radio" name="gender" id="" onChange={handleChange} value='Male' />
        Female <input type="radio" name="gender" id="" onChange={handleChange} value='Female' /> <br /><br />\

        <select name="option" id="" onChange={handleChange} value={data.option}>
            <option value="Delhi">Delhi</option>
            <option value="Mumbai">Mumbai</option>
            <option value="Bangalore">Bangalore</option>
        </select> <br /><br />
        <textarea name="message" id="" value={data.message} onChange={handleChange}></textarea>
      </form>
      <hr />
      <h1>UserName:{data.userName}</h1>
      <h2>Password:{data.password}</h2>
      <h3>Gender:{data.gender}</h3>
      <h3>Location:{data.option}</h3>
      <h3>Skills:{data.skills.join(',')}</h3>
      <p>Message:{data.message}</p>
    </div>
  )
}

export default App
