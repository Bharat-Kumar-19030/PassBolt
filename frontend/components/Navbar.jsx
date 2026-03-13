import React from 'react'

const Navbar = () => {
  return (
    <nav className='bg-purple-700  text-white px-3'>
        <div className='flex flex-row items-center justify-between '>
            <span className='p-3 font-bold text-2xl'>PassBolt</span>
            <ul className='  text-xl bg-purple-700 flex flex-row gap-3 items-center justify-between'>
            <a href='#'><li className='hover:bg-purple-600 cursor-pointer p-3 underline decoration-1'>Features</li></a>
            <a href='#'><li className='hover:bg-purple-600 cursor-pointer p-3 underline decoration-1'>Contact</li></a>
        </ul>
        </div>
        
    </nav>
  )
}

export default Navbar
