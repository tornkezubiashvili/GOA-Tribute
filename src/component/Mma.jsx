import React from 'react'
import { Link } from 'react-router-dom'

function Mma() {

    return (
        <>
            <div className='w-[70%] flex flex-col mt-30'>
                <p className='w-56 flex px-2 py-1 rounded-[10px] backdrop-opacity-10 text-[#c23838] bg-[#2a1215] font-bold'>GOA Martial Arts Academy</p>
                <h2>MMA & საბრძოლო ხელოვნებები</h2>
                <p>ფიზიკური სიძლიერე, დისციპლინა და თავდაჯერებულობა. ვარჯიშები ტარდება თბილისში, აღმოსავლეთ ევროპის უნივერსიტეტის ბაზაზე (Guram Fight Club-ის დარბაზი).</p>

                <div>
                    <h2>🥊 რას ისწავლი GOA Martial Arts-ში?</h2>
                    <p>პროგრამა აერთიანებს შერეულ საბრძოლო ხელოვნებებს (MMA), ბრაზილიურ ჯიუ-ჯიცუს (BJJ) და გრეპლინგს. შეგიძლია მოხვიდე საცდელ ვარჯიშზე ყოველგვარი წინასწარი მომზადების გარეშე.</p>

                    <Link to="/Register" className='bg-[#eb3e3e] text-white font-bold px-5 py-2.5 rounded-lg transition-all duration-300 hover: bg-[#eb3e3e] hover:-translate-y-0.5 hover:shadow-[0_6px_20px_rgba(0,230,118,0.35)]'>ჩაეწერე საცდელ ვარჯიშზე</Link>
                </div>
            </div>

        </>

    )
}

export default Mma