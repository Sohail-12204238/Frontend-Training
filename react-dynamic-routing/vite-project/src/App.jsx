import React from 'react'
import Home from './pages/Home'
import User from './pages/User'


let userRouter=createBrowserRouter([
    {
        path:'/',
        element:<Home/>
    },
    {
        path:'/user/:id',
        element:<User/>
    }
])
const App = () => {
  return (
    <div>
      <RouterProvider router={userRouter}></RouterProvider>
    </div>
  )
}

export default App
