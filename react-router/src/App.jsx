// import React from 'react'
// import { Routes, Link, Route } from 'react-router'
// import Home from './pages/Home'
// import About from './pages/About'
// import Contact from './pages/Contact'
// import PageNotFound from './pages/PageNotFound'

// const App = () => {
//   return (
//     <div>
//         <nav>
//             <NavLink to='/' className='menu'>Home</NavLink>
//             <NavLink to='/about' className='menu'>About</NavLink>
//             <NavLink to='/contact' className='menu'>Contact</NavLink>
//         </nav> <hr />
//         <Link to="/">Home |</Link>
//         <Link to="/about">About |</Link>
//         <Link to="/contact">Contact |</Link>
//         <Routes>
//             <Route path='/' element=<Home/> />
//             <Route path='/about' element=<About/> />
//             <Route path='/contact' element=<Contact/> />
//             <Route path='*' element=<PageNotFound/> />
//         </Routes>
//     </div>
//   )
// }

// export default App


import React from 'react'
import { Route, Routes } from 'react-router'
import Dashboard from './nestedPages/Dashboard'

const App = () => {
  return (
    <div>
      <Routes>
        <Route path='dashboard' element=<Dashboard/>>
        <Route path='profile' element=<Profile/>></Route>
        <Route path='setting' element=<Setting/>></Route>
        </Route>
      </Routes>
    </div>
  )
}

export default App
