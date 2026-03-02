import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { BrowserRouter as Router ,Routes, Route } from 'react-router-dom'
import Dashboard from './pages/Dashboard'
import Transactions from './pages/Transactions'
import Categories from './pages/Categories'
import AddTransaction from './pages/AddTransaction'
import SidebarLayout from './layouts/SidebarLayout'

function App() {
  

  return (
    <Router>
      <Routes>

        <Route path='/' element={<SidebarLayout/>}>
          <Route index element={<Dashboard/>}/>
        </Route>
        <Route path='/transactions' element={<Transactions/>}/>
        <Route path='/add' element={<AddTransaction/>}/>
         <Route path='/categories' element={<Categories/>}/>




      </Routes>









    </Router>
  )
}

export default App
