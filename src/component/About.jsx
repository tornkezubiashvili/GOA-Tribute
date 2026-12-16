import React, { useState } from 'react'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Allcurse from './Allcurse';
import Web from './Web';
import Python from './Python';
import Gamedev from './Gamedev';

function About() {
    const [state, setState] = useState("")
    function changstate(e) {
        setState(e.target.textContent)
    }
    console.log(state)
    return (
        <>
            <div className='flex flex-col w-[70%] gap-10 mt-30'>
                <p className='w-33 flex px-3 py-1 rounded-[10px] backdrop-opacity-10 text-[#75f4b6] bg-[#0c3c24] font-bold'>IT აკადემია</p>
                <h1 className='text-[50px] font-bold text-white'>პროგრამირების კურსები</h1>
                <p className='text-[#949699] text-[22px] max-w-200'>აირჩიე შენთვის სასურველი ტექნოლოგიური მიმართულება. სწავლება მიმდინარეობს ონლაინ, პრაქტიკული დავალებებითა და მენტორების მხარდაჭერით.</p>

                <div className='flex items-center gap-5'>
                    <button onClick={changstate} className='text-white bg-[#171d26] p-2.5 px-5 rounded-[10px] border border-[#3d3d3d] font-medium focus:bg-[#00e676] focus:text-[#032211]'>ყველა კურსი</button>

                    <button onClick={changstate} className='text-white bg-[#171d26] p-2.5 px-5 rounded-[10px] border border-[#3d3d3d] font-medium focus:bg-[#00e676] focus:text-[#032211]'>Web Development</button>

                    <button onClick={changstate} className='text-white bg-[#171d26] p-2.5 px-5 rounded-[10px] border border-[#3d3d3d] font-medium focus:bg-[#00e676] focus:text-[#032211]'>Pyton & AI</button>

                    <button onClick={changstate} className='text-white bg-[#171d26] p-2.5 px-5 rounded-[10px] border border-[#3d3d3d] font-medium focus:bg-[#00e676] focus:text-[#032211]'>Game Dev & ალგორითმები</button>
                </div>

                {
                    state === "" ? <Allcurse /> : state === "ყველა კურსი" ? <Allcurse /> : state === "Web Development" ? <Web /> : state === "Pyton & AI" ? <Python /> : state === "Game Dev & ალგორითმები" ? <Gamedev /> : null

                }

            </div>
        </>
    )
}

export default About