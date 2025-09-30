import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import NavBar from './componets/NavBar'
import Home from './componets/Home'
import Paste from './componets/Paste'
import ViewPaste from './componets/ViewPaste'

const router = createBrowserRouter(
  [
    {
      path: "/",
      element: 
      <div className="w-full h-full flex flex-col">
        <NavBar/>
        <Home/>
      </div>
    },
    {
      path: "/pastes",
      element: 
      <div className="w-full h-full flex flex-col">
        <NavBar/>
        <Paste/>
      </div>
    },
    {
      path: "/pastes/:id",
      element: 
      <div className="w-full h-full flex flex-col">
        <NavBar/>
        <ViewPaste/>
      </div>
    },
  ]
)
function App() {
  
  return (
    <RouterProvider router={router}/> 
  )
}

export default App
