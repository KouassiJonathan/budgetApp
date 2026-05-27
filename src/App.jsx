import React from 'react'
import Budget from './page/Budget'
import SingnUp from './page/SingnUp'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Login from './page/Login'
import { ToastContainer } from "react-toastify"
import "react-toastify/dist/ReactToastify.css"
import { Bounce } from 'react-toastify'
import ProtectedRoute from './components/ProtectedRoute'
import NotFound from './page/NotFound'

function App() {

  return (
    <div>
      <BrowserRouter>
       <Routes>
  <Route path='/' element={<SingnUp />} />
  <Route path='/budget' element={
    <ProtectedRoute>
      <Budget />
    </ProtectedRoute>
  } />
  <Route path='/login' element={<Login />} />

  {/* 404 */}
  <Route path='*' element={<NotFound />} />
</Routes>

        <ToastContainer
          theme="colored"
          position="top-right"
          autoClose={3000}
          transition={Bounce}
        />

      </BrowserRouter>
    </div>
  )
}

export default App