import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'

import Layout from "./components/layout/adminLayout";
import Client from "./scenes/users/client";
import Agence from "./scenes/users/agence";
import Cars from './scenes/cars/cars';
import { createBrowserRouter , RouterProvider } from "react-router-dom"; 

const router = createBrowserRouter([
  {   path : "/" ,
      Component : Layout ,
      children:[
        { path:"users/clients" , element:<Client />} ,
        { path:"users/agencies", element:<Agence />} ,
        { path:"cars", element:<Cars />}
  ]}
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
      <RouterProvider router={router} />
  </StrictMode>,
)
