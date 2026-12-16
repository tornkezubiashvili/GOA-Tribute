import React from 'react'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';

function Mainpage() {
    return (
        <div className="w-[80%] flex relative overflow-hidden rounded-[28px] border border-[#1a3a32] p-8 md:p-14" style={{
            background:
                "linear-gradient(90deg, #11151c 0%, #101d21 45%, #0f2d26 100%)",
        }}>


            <div>
                <p className='w-89 flex px-3 py-1 rounded-[10px] backdrop-opacity-10 text-[#75f4b6] bg-[#0c3c24] font-bold'>გონება + სხეული = სრულყოფილება</p>

                <h2 className=' text-white text-[55px] leading-15 font-bold max-w-140'>განავითარე ინტელექტი და <span className='text-[#00e676]'>მებრძოლის სული </span>GOA-ში</h2>

                <p className='text-gray-100'>Goal-Oriented Academy არის სივრცე, სადაც ახალგაზრდები სწავლობენ თანამედროვე პროგრამირებას და პარალელურად ვარჯიშობენ შერეულ საბრძოლო ხელოვნებებში (MMA).</p>

                <div>
                    <Link to="/about">პროგრამირების კურსი</Link>
                    <Link to="/MMA">GOA Martial Arts (MMA)</Link>
                </div>
            </div>
            <div>
                <p>// GOA-ს მთავარი პრინციპი</p>
                <div>
                    <p>const goaStudent = {'{'}</p>
                    <div>
                        <p>coding: <span>"Full-Stack & Python"</span>,</p>
                        <p>sport: <span>"MMA & Grappling"</span>,</p>
                        <p>mindset: <span>"Goal-Oriented"</span>,</p>
                    </div>
                    <p>{'}'};</p>
                </div>
            </div>
        </div>
    )
}

export default Mainpage