import React from 'react'

const ChildComponent = (prop) => {
  console.log(prop);
  console.log(prop.uname);
  let{uname,marks,profile,skills}=prop; //This is called object destructuring
  return (
    <div>
      <h1>Child Component</h1>
      <h2>{prop.uname}</h2>
      <h2>{uname}</h2>
      <h2>{marks}</h2>
      {profile}
      {
        skills.map((sk,index)=>(
          <ul key={index}>
            <li>{sk}</li>
          </ul>
        ))
      }
    </div>
  )
}
export default ChildComponent
