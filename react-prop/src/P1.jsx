import React from 'react'
import C1 from './C1';

const P1 = () => {
    let a = 10;
  return (
    <div>
      <h1>This is from P1</h1>
      <C1 sum={a}/>
    </div>
  )
}

export default P1
