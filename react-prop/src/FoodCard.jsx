import React from 'react'

const FoodCard = (f) => {
    let{foodData}=f;
  return (
    <div>
      {
        foodData.map((item, id) => {
        return (
        <ul key={id}>
            <li>{item.name}</li>
            <p>{item.price}</p>
            <img src={item.image} alt={item.name} style={{height:'100px',width:'100px'}}></img>
        </ul>
    );
})
      }
    </div>
  )
}

export default FoodCard