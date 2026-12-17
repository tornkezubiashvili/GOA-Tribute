import React from 'react'
import { Link } from 'react-router-dom'

function Mma() {

    return (
        <>
            <div className='w-[70%] flex flex-col mt-30 gap-5'>
                <p className='w-56 flex px-2 py-1 rounded-[10px] backdrop-opacity-10 text-[#c23838] bg-[#2a1215] font-bold'>GOA Martial Arts Academy</p>
                <h2 className='text-white text-[45px] font-bold'>MMA & საბრძოლო ხელოვნებები</h2>
                <p className='text-[#535c6a] text-[20px] max-w-200'>ფიზიკური სიძლიერე, დისციპლინა და თავდაჯერებულობა. ვარჯიშები ტარდება თბილისში, აღმოსავლეთ ევროპის უნივერსიტეტის ბაზაზე (Guram Fight Club-ის დარბაზი).</p>

                <div className="relative overflow-hidden flex flex-col gap-5 justify-center rounded-3xl border border-[#eb3e3e]/25 bg-[#0c0a0b] p-7 md:p-10 shadow-[0_20px_50px_rgba(0,0,0,0.7)]"
                    style={{
                        backgroundImage:
                            "radial-gradient(circle at 12% 15%, rgba(235, 62, 62, 0.22) 0%, rgba(235, 62, 62, 0.07) 30%, rgba(12, 10, 11, 0.96) 68%)",
                    }}>
                    <h2 className='text-white text-[25px]'>🥊 რას ისწავლი GOA Martial Arts-ში?</h2>
                    <p className='text-[#535c6a] text-[18px] max-w-300'>პროგრამა აერთიანებს შერეულ საბრძოლო ხელოვნებებს (MMA), ბრაზილიურ ჯიუ-ჯიცუს (BJJ) და გრეპლინგს. შეგიძლია მოხვიდე საცდელ ვარჯიშზე ყოველგვარი წინასწარი მომზადების გარეშე.</p>

                    <Link to="/Register" className='bg-[#eb3e3e] text-white font-bold w-75 px-5 py-2.5 rounded-lg transition-all duration-300 hover: bg-[#eb3e3e] hover:-translate-y-0.5 hover:shadow-[0_6px_20px_rgba(235,62,62,0.35)]'>ჩაეწერე საცდელ ვარჯიშზე</Link>
                </div>

                <div className='w-full flex flex-col justify-center gap-5'>
                    <h1 className='text-white text-[25px]'>📅 ვარჯიშების სავარაუდო განრიგი</h1>
                    <p className='text-[#535c6a] text-[18px'>ჯგუფები დაყოფილია ასაკისა და მომზადების დონის მიხედვით:</p>
                    <div className='w-full flex
                     flex-col ' >
                        <div className='flex gap-5 items-center justify-between bg-[#181c23] p-3 px-5  rounded-t-[10px] border border-[#474950]'>
                            <p className='text-[#01e073] font-medium'>დღეები</p>
                            <div className='w-92 flex items-center justify-between relative -mr-25 '>
                                <p className='text-[#01e073] font-medium'>დრო</p>
                                <p className='text-[#01e073] font-medium'>მიმართულება</p>
                            </div>
                            <p className='text-[#01e073] font-medium relative mr-11'>ასაკობრივი ჯგუფი</p>
                        </div>

                        <div className='flex gap-5 items-center justify-between bg-[#181c23] p-3 px-5  border border-[#474950]'>
                            <p className='text-white font-medium'>ორშაბათი / ოთხშაბათი / პარასკევი</p>
                            <div className='flex justify-between w-124 relative mr-5'>
                                <p className='text-white font-medium'>17:00 - 18:30</p>
                                <p className='text-white font-medium'>MMA & გრეპლინგი (საბაზისო)</p>
                            </div>
                            <p className='text-white font-medium'>მოზარდები (8 - 13 წელი)</p>
                        </div>

                        <div className='flex gap-5 items-center justify-between bg-[#181c23] p-3 px-5  border border-[#474950]'>
                            <p className='text-white font-medium'>ორშაბათი / ოთხშაბათი / პარასკევი</p>
                            <div className='flex justify-between w-123 relative mr-6'>
                                <p className='text-white font-medium'>19:00 - 20:30</p>
                                <p className='text-white font-medium'>MMA (სტრაიკინგი + ჭიდაობა)</p>
                            </div>
                            <p className='text-white font-medium'>14+ წელი და უფროსები</p>
                        </div>

                        <div className='flex gap-5 items-center justify-between bg-[#181c23] p-3 px-5 rounded-b-[10px]  border border-[#474950]'>
                            <p className='text-white font-medium'>სამშაბათი / ხუთშაბათი / შაბათი</p>
                            <p className='text-white font-medium'>18:00 - 19:30</p>
                            <p className='text-white font-medium'>ბრაზილიური ჯიუ-ჯიცუ (BJJ)</p>
                            <p className='text-white font-medium'>ყველა ასაკი (დამწყები)</p>
                        </div>
                    </div>
                </div>
            </div>

        </>

    )
}

export default Mma