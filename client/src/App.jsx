import { useState } from 'react'
import './App.css'
import {Route, Routes} from 'react-router-dom'
import Home from './Pages/Home'
import Auth from './Pages/Auth'
export const serverUrl = "http://localhost:8000"
function App() {
  return (
    <Routes>
      <Route path="/" element={<Home/>} />
      <Route path="/auth" element={<Auth/>} />
    </Routes>
  )
}

export default App
