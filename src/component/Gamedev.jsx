import React from 'react'
import { Link } from 'react-router-dom'

function Gamedev() {

    return (
        <>
            <div className='bg-[#171d26]  p-8 rounded-[10px] flex flex-col gap-5 border border-[#575757] relative hover:-top-1.25 hover:border-[#0c3c24] hover:shadow-[0_6px_20px_rgba(0,230,118,0.35)]'>
                <p className='w-43 flex px-3 py-1 rounded-[10px] backdrop-opacity-10 text-[#75f4b6] bg-[#0c3c24] font-bold'>Game Dev & C++</p>
                <h1 className='text-white text-[25px] font-bold'>თამაშების შექმნა და ალგორითმები</h1>
                <p className='text-[#7e8b9e] text-[17px]'>ილოგიკური და ალგორითმული აზროვნების განვითარება, 2D/3D თამაშების მექანიკა და C++ / JavaScript პროგრამირება.
                </p>

                <div className='flex items-center justify-between border-y border-[#292f37] py-3'>
                    <p className='text-[#7e8b9e] text-[17px] max-w-200'>⏱ ხანგრძლივობა: 8 თვე</p>
                    <p className='text-[#7e8b9e] text-[17px] max-w-200'>👥 დონე: დამწყები</p>
                </div>
                <Link to="/Register" className='bg-[#00e676] flex justify-center text-[#032211] font-bold px-5 py-2.5 rounded-lg transition-all duration-300 hover:bg-[#00c864] hover:-translate-y-0.5 hover:shadow-[0_6px_20px_rgba(0,230,118,0.35)]'>რეგისტრაცია კურსზე</Link>

            </div>
        </>
    )
}

export default Gamedev