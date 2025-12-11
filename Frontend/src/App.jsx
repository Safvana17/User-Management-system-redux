import React from 'react'
import { Provider } from 'react-redux'
import { store } from './redux/Store'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'

import Navbar from './components/Navbar'
import Login from './pages/Login'
import Register from './pages/Register'
import Home from './pages/Home'
import PrivateRoute from './components/PrivateRoute'
import AdminRoute from './components/AdminRoute'
import UserProfile from './pages/UserProfile'
import AdminLogin from './pages/admin/AdminLogin'
import AdminDashboard from './pages/admin/AdminDashboard'


const App = () => {
  return (
    <Provider store={store}>
      <BrowserRouter>
      <ToastContainer position="top-center" autoClose={2000} />
       <Navbar />
       <div>
        <Routes>
          <Route path='/login' element={<Login />} />
          <Route path='/register' element={<Register />} />

          <Route path='/' element={
            <PrivateRoute>
              <Home />
            </PrivateRoute>
          }
          />
          <Route path='/profile' element={
            <PrivateRoute>
              <UserProfile />
            </PrivateRoute>
          }
          />

          <Route path='/admin/login' element={<AdminLogin />} />
          <Route path='/admin/dashboard' element={
            <AdminRoute>
              <AdminDashboard />
            </AdminRoute>
          }
          />

          <Route path='*' element={<Navigate to='/' replace />} />
        </Routes>
       </div>
      </BrowserRouter>
    </Provider>
  )
}

export default App
