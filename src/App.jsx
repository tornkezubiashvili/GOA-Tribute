import Header from "../Header"
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { useState, createContext, useContext, useEffect } from "react";
import About from "./component/About";
import Mma from "./component/Mma";
import Register from "./component/Register";
import Homepaje from "../Homepaje";
import Footer from "../Footer";



function App() {

    return (
        <>
            <BrowserRouter>
                <Header />
                <Routes>
                    <Route path="/" element={<Homepaje />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/MMA" element={<Mma />} />
                    <Route path="/Register" element={<Register />} />

                </Routes>
                <Footer />
            </BrowserRouter>


        </>
    )
}

export default App
