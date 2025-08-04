import './App.css'
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";
import Home from './pages/Home';
import Navbar from './Components/Common/Navbar';
import About from './pages/About';
import Catalog from './pages/Catalog';
import ContactUs from './pages/ContactUs';

let router = createBrowserRouter([
  {
    path: "/",
    element:
    <div>
        <Navbar/>
        <Home/>
      </div>
    ,
  },
  {
    path: "/about",
    element:
    <div>
        <Navbar/>
        <About/>
      </div>
    ,
  },
  {
    path: "/catalog",
    element:
    <div>
        <Navbar/>
        <Catalog/>
      </div>
    ,
  },
  {
    path: "/contact",
    element:
    <div>
        <Navbar/>
        <ContactUs/>
      </div>
    ,
  },
]);
function App() {
  return (
    <div className="w-screen h-min-screen bg-richblack-900 flex flex-col font-inter">
      <RouterProvider router={router} />
    </div>
  )
}

export {router}
export default App
