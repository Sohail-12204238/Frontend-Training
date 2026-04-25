import React, { useState } from 'react'

const Filtered = () => {

    let[category,setCategory]=useState('all');
    let products=[
        {name:'laptop',category:'electronics'},
        {name:'Shirt',category:'fashion'},
        {name:'mobile',category:'electronics'},
    ]
    let handleChange=(e)=>{
        console.log(e.target.value);
        
    }
  return (
    <div>
        <input type="text" name="" id="" placeholder='enter category' value={category} onChange={handleChange}/>
        {
            products.filter((item)=>item.category==category||category=='all').map((item,index)=>(
                <ul key={index}>
                    <li>{item.name}</li>
                </ul>
            ))
        }
    </div>
  )
}
export default Filtered
