import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import {createBrowserRouter, RouterProvider, Link} from 'react-router-dom';
import Layout from './layout/Layout'


const Dashboard = () => <><h2>Dashboard</h2></>;
const Orders = () => <><h2>Orders</h2></>;

const Child1 = () => <>
          <h2>Child1</h2>
          <Link to={'/child2'} >Ka Childu 2</Link>
          </>;
const Child2 = () => <><h2>Child2</h2>
                     <Link to={'/child1'} >Ka Childu 1</Link>
                     </>;

function App() {
  
   const router = createBrowserRouter(
    [ { path: '/dashboard', element: <Dashboard/>},
      { path: '/orders', element: <Orders/>} ,
      { path: '/', element: <Layout/>,
        children: [
          { path: '/child1', element: <Child1/>} ,
          { path: '/child2', element: <Child2/>} 
        ]  
      }
    ]
   );


  return (
    <>
      <RouterProvider router={router} ></RouterProvider>
    </>
  )
}

export default App
