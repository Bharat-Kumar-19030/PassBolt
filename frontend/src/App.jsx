import { useState } from 'react'
import './App.css'
import Navbar from '../components/Navbar'
import Manager from '../components/Manager'
import Footer from '../components/Footer'

function App() {
  return (
    <div className="relative min-h-screen flex flex-col">
      {/* Background grid (behind everything) */}
      <div className="fixed inset-0 -z-10 w-full h-full 
          bg-white 
          bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),
          linear-gradient(to_bottom,#8080800a_1px,transparent_1px)]
          bg-[size:14px_24px]">
        <div className="absolute left-0 right-0 top-0 -z-10 m-auto 
            h-[310px] w-[310px] rounded-full bg-fuchsia-400 opacity-20 
            blur-[100px]"></div>
      </div>

      {/* Navbar */}
      <Navbar />

      {/* Main content */}
      <main className="flex-grow">
        <Manager />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  )
}

export default App
