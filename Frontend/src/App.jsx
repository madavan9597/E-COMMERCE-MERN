import React from 'react'
import Header from './components/Header'
import Fotter from './components/Fotter'
import { Outlet } from 'react-router-dom'

const App = () => {
  return (
    <>
      <Header />
      
      <main className='min-h-screen'>
        <div className="max-w-7xl mx-auto px-4">
          <Outlet />
        </div>

      </main>

      <Fotter/>
    </>
  )
}

export default App