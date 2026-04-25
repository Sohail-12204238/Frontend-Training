import React from 'react'
import { Link } from 'react-router-dom'

const Home = () => {
  return (
    <div>
      Home
      <nav>
        <Link to='/dashboard'>Dashboard | </Link>
        <Link to='/about'>About</Link>
      </nav>
    </div>
  )
}

export default Home
