import React from 'react'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
function Navbar() {
    return (
        <>
            <div className='w-[70%] pt-4 flex items-center justify-between fixed'>
                <Link to="/" className=' flex items-center gap-3'>
                    <h1 className='p-1.5 px-2 text-[#032211] bg-[#00e676] text-[25px]  rounded-lg font-bold'>GOA</h1>
                    <h2 className='text-white text-[25px] font-bold'>Goa-Oriented Academy</h2>
                </Link>

                <nav className='flex gap-10'>
                    <Link to="/" className='relative text-gray-300 font-medium py-1 transition-colors duration-300 hover:text-[#00e676] after:content-[""] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-0.5 after:bg-[#00e676] after:transition-all after:duration-300 hover:after:w-full'>მთავარი</Link>
                    <Link to="/about" className='relative text-gray-300 font-medium py-1 transition-colors duration-300 hover:text-[#00e676] after:content-[""] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-0.5 after:bg-[#00e676] after:transition-all after:duration-300 hover:after:w-full'>კურსები(IT)</Link>
                    <Link to="/MMA" className='relative text-gray-300 font-medium py-1 transition-colors duration-300 hover:text-[#00e676] after:content-[""] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-0.5 after:bg-[#00e676] after:transition-all after:duration-300 hover:after:w-full'>MMA & საბრძოლო ხელოვნება</Link>
                    <Link to="/Register" className='bg-[#00e676] text-[#032211] font-bold px-5 py-2.5 rounded-lg transition-all duration-300 hover:bg-[#00c864] hover:-translate-y-0.5 hover:shadow-[0_6px_20px_rgba(0,230,118,0.35)]'>რეგისტრაცია</Link>
                </nav>
            </div>
        </>
    )
}

export default Navbar