import React from 'react'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';

function Mainpage() {
    return (
        <>
            <div className='flex flex-col items-center justify-center gap-20 mt-30'>
                <div className="w-[70%] flex relative overflow-hidden rounded-[28px] border border-[#1a3a32] p-8 md:p-14 shadow-[0_3px_5px_rgba(0,230,118,0.35)] justify-between" style={{
                    background:
                        "linear-gradient(90deg, #11151c 0%, #101d21 45%, #0f2d26 100%)",
                }}>


                    <div className='flex flex-col gap-5'>
                        <p className='w-89 flex px-3 py-1 rounded-[10px] backdrop-opacity-10 text-[#75f4b6] bg-[#0c3c24] font-bold'>გონება + სხეული = სრულყოფილება</p>

                        <h2 className=' text-white text-[55px] leading-15 font-bold max-w-140'>განავითარე ინტელექტი და <span className='text-[#00e676]'>მებრძოლის სული </span>GOA-ში</h2>

                        <p className='text-[#778495] text-[20px] max-w-175'>Goal-Oriented Academy არის სივრცე, სადაც ახალგაზრდები სწავლობენ თანამედროვე პროგრამირებას და პარალელურად ვარჯიშობენ შერეულ საბრძოლო ხელოვნებებში (MMA).</p>

                        <div className='flex gap-5'>
                            <Link to="/about" className='bg-[#00e676] text-[#032211] font-bold px-5 py-2.5 rounded-lg transition-all duration-300 hover:bg-[#00c864] hover:-translate-y-0.5 hover:shadow-[0_6px_20px_rgba(0,230,118,0.35)]'>პროგრამირების კურსი ➜</Link>
                            <Link to="/MMA" className='bg-[#11151c] border border-[#00c864] text-white font-bold px-5 py-2.5 rounded-lg transition-all duration-300 hover:bg-[#00c864] hover:-translate-y-0.5 hover:shadow-[0_6px_20px_rgba(0,230,118,0.35)]'>GOA Martial Arts (MMA)</Link>
                        </div>
                    </div>
                    <div className='w-110 h-95 bg-[#0b0e14] top-15 p-7 rounded-[10px] relative  hover:border border-[#00c864] hover:top-13  hover:shadow-[0_6px_20px_rgba(0,230,118,0.35)] '>
                        <p className='text-[20px] text-[#525f73]'>// GOA-ს მთავარი პრინციპი</p>
                        <div className='flex flex-col gap-13'>
                            <div>
                                <p className='text-white text-[20px]'><span className='text-[#a673da]'>const</span> goaStudent = {'{'}</p>
                                <div className='relative left-6'>
                                    <p className='text-white text-[20px] flex gap-3'>coding: <span className='text-[#02b660]'>"Full-Stack & Python"</span>,</p>
                                    <p className='text-white text-[20px] flex gap-3'>sport: <span className='text-[#be1d28]'>"MMA & Grappling"</span>,</p>
                                    <p className='text-white text-[20px] flex gap-3'>mindset: <span className='text-[#34aee6]'>"Goal-Oriented"</span>,</p>
                                </div>
                                <p className='text-white text-[20px]'>{'}'};</p>
                            </div>
                            <div>
                                <p className='text-white text-[20px]'><span className='text-[#049953]'>✓</span> პრაქტიკული სწავლება</p>
                                <p className='text-white text-[20px]'><span className='text-[#049953]'>✓</span> ჯანსაღი ცხოვრების წესი</p>
                                <p className='text-white text-[20px]'><span className='text-[#049953]'>✓</span> ძლიერი გუნდური გარემო</p>
                            </div>

                        </div>
                    </div>
                </div>


                <div className="w-[70%] flex gap-6 rounded-[28px]  p-8 md:p-1 justify-between" >
                    <div className='w-400px h-75 gap-7 bg-[#171d26] p-10 flex flex-col justify-center rounded-[10px] border border-[#6c6c6d]  relative  hover:border hover:bottom-3 hover:left-1  hover:shadow-[0_6px_20px_rgba(0,230,118,0.35)] '>
                        <h2 className='text-[45px]'>💻</h2>
                        <p className='text-white text-[22px] font-bold'>პროგრამირება</p>
                        <p className='text-[#454f5d] font-medium text-[18px] max-w-200'>ნულიდან პროფესიონალურ დონემდე: Web Development, Python, ალგორითმები და რეალური პროექტები.</p>
                    </div>
                    <div className='w-400px h-75 gap-7 bg-[#171d26] p-10 flex flex-col justify-center rounded-[10px] border border-[#6c6c6d]  relative  hover:border hover:bottom-3 hover:left-1  hover:shadow-[0_6px_20px_rgba(0,230,118,0.35)]'>
                        <h2 className='text-[45px]'>🥊</h2>
                        <p className='text-white text-[22px] font-bold'>MMA & დისციპლინა</p>
                        <p className='text-[#454f5d] font-medium text-[18px] max-w-200'>ფიზიკური გამძლეობა, თავდაცვა, გრეპლინგი და მებრძოლის ხასიათის ჩამოყალიბება პროფესიონალ მწვრთნელებთან.</p>
                    </div>
                    <div className='w-400px h-75 gap-7 bg-[#171d26] p-10 flex flex-col justify-center rounded-[10px] border border-[#6c6c6d]  relative  hover:border hover:bottom-3 hover:left-1  hover:shadow-[0_6px_20px_rgba(0,230,118,0.35)]'>
                        <h2 className='text-[45px]'>🚀</h2>
                        <p className='text-white text-[22px] font-bold'>მენტორობის სისტემა</p>
                        <p className='text-[#454f5d] font-medium text-[18px] max-w-200'>პერსონალური მენტორები გეხმარებიან ყოველ ნაბიჯზე, რომ არასდროს გაჩერდე და მუდმივად განვითარდე.</p>
                    </div>

                </div>
            </div>
        </>
    )
}

export default Mainpage