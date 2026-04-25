import React, { Fragment } from 'react'

const Footer = () => {
  let username='sohail';
  return (
    <Fragment>
      <h1 className=''style={{backgroundColor:'red',color:'yellow' }}>Welcome {username} {10+20}</h1>
      <form action="">
        <label htmlFor=""></label>
      </form>
      <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Commodi ipsam, iure expedita facilis officia fuga omnis modi, 
        atque quidem, voluptas fugiat aut temporibus aperiam nihil libero sunt quia quas rerum!
      </p>
    </Fragment>
  )
}
export default Footer

export let EndFooter = () =>{
  return(
    <p>end Footer</p>
  )
}
