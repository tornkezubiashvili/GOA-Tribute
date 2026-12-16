import React from 'react'
import { Link } from 'react-router-dom'

function Allcurse() {

  return (
    <>
      <div className='w-full h-121.25 flex items-center justify-between gap-10'>
        <div className='bg-[#171d26] p-8 rounded-[10px] flex flex-col gap-5 border border-[#575757] relative hover:-top-1.25 hover:border-[#0c3c24] hover:shadow-[0_6px_20px_rgba(0,230,118,0.35)]'>
          <p className='w-43 flex px-3 py-1 rounded-[10px] backdrop-opacity-10 text-[#75f4b6] bg-[#0c3c24] font-bold'>Web Development</p>
          <h1 className='text-white text-[25px] font-bold'>Full-Stack ვებ-დეველოპმენტი</h1>
          <p className='text-[#7e8b9e] text-[17px] max-w-200'>ისწავლე საიტებისა და რთული ვებ-აპლიკაციების აწყობა: HTML5, CSS3, JavaScript, React, Node.js და მონაცემთა ბაზები.
          </p>

          <div className='flex items-center justify-center border-y border-[#292f37] py-3'>
            <p className='text-[#7e8b9e] text-[17px] max-w-200'>⏱ ხანგრძლივობა: 12 თვე</p>
            <p className='text-[#7e8b9e] text-[17px] max-w-200'>👥 მენტორინგი: კი</p>
          </div>
          <Link to="/Register" className='bg-[#00e676] text-[#032211] font-bold px-5 py-2.5 rounded-lg transition-all duration-300 hover:bg-[#00c864] hover:-translate-y-0.5 hover:shadow-[0_6px_20px_rgba(0,230,118,0.35)]'>რეგისტრაცია კურსზე</Link>

        </div>


        <div className='bg-[#171d26] h-121.25 p-8 rounded-[10px] flex flex-col gap-5 border border-[#575757] relative hover:-top-1.25 hover:border-[#0c3c24] hover:shadow-[0_6px_20px_rgba(0,230,118,0.35)]'>
          <p className='w-43 flex px-3 py-1 rounded-[10px] backdrop-opacity-10 text-[#75f4b6] bg-[#0c3c24] font-bold'>Python & AI</p>
          <h1 className='text-white text-[25px] font-bold '>Python პროგრამირება და ხელოვნური ინტელექტი</h1>
          <p className='text-[#7e8b9e] text-[17px] max-w-200'>მსოფლიოში ყველაზე პოპულარული ენა. ავტომატიზაცია, მონაცემთა ანალიზი, Backend და AI მოდელების საფუძვლები.
          </p>

          <div className='flex items-center justify-center border-y border-[#292f37] py-3'>
            <p className='text-[#7e8b9e] text-[17px] max-w-200'>⏱ ხანგრძლივობა: 10 თვე</p>
            <p className='text-[#7e8b9e] text-[17px] max-w-200'> ასაკი: 9+ წელი</p>
          </div>
          <Link to="/Register" className='bg-[#00e676] text-[#032211] font-bold px-5 py-2.5 rounded-lg transition-all duration-300 hover:bg-[#00c864] hover:-translate-y-0.5 hover:shadow-[0_6px_20px_rgba(0,230,118,0.35)]'>რეგისტრაცია კურსზე</Link>

        </div>

        <div className='bg-[#171d26] h-121.25 p-8 rounded-[10px] flex flex-col gap-5 border border-[#575757] relative hover:-top-1.25 hover:border-[#0c3c24] hover:shadow-[0_6px_20px_rgba(0,230,118,0.35)]'>
          <p className='w-43 flex px-3 py-1 rounded-[10px] backdrop-opacity-10 text-[#75f4b6] bg-[#0c3c24] font-bold'>Game Dev & C++</p>
          <h1 className='text-white text-[25px] font-bold'>თამაშების შექმნა და ალგორითმები</h1>
          <p className='text-[#7e8b9e] text-[17px] max-w-200'>ილოგიკური და ალგორითმული აზროვნების განვითარება, 2D/3D თამაშების მექანიკა და C++ / JavaScript პროგრამირება.
          </p>

          <div className='flex items-center justify-center border-y border-[#292f37] py-3'>
            <p className='text-[#7e8b9e] text-[17px] max-w-200'>⏱ ხანგრძლივობა: 8 თვე</p>
            <p className='text-[#7e8b9e] text-[17px] max-w-200'>👥 დონე: დამწყები</p>
          </div>
          <Link to="/Register" className='bg-[#00e676] text-[#032211] font-bold px-5 py-2.5 rounded-lg transition-all duration-300 hover:bg-[#00c864] hover:-translate-y-0.5 hover:shadow-[0_6px_20px_rgba(0,230,118,0.35)]'>რეგისტრაცია კურსზე</Link>

        </div>
      </div>
    </>
  )
}

export default Allcurse