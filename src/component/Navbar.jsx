import React from 'react'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
function Navbar() {
    return (
        <>
            <div>
                <Link to="/">
                    <h1>GOA</h1>
                    <h2>Goa-Oriented Academy</h2>
                </Link>

                <nav className='flex gap-5'>
                    <Link to="/">მთავარი</Link>
                    <Link to="/about">კურსები(IT)</Link>
                    <Link to="/MMA">MMA & საბრძოლო ხელოვნება</Link>
                    <Link to="/Register">რეგისტრაცია</Link>
                </nav>
            </div>
        </>
    )
}

export default Navbar