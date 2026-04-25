import React from 'react'
import Parent from './pages/Parent'

const App = () => {
    let name='sohail';
  return (
    <div>
      <h1>App Component</h1>
      <Parent name={name}/>
    </div>
  )
}

export default App
