import avatar from '../public/images/avatar.jpg'
import img1 from '../public/images/dog-image-1.jpg'
import img2 from '../public/images/dog-image-2.jpg'
import img3 from '../public/images/dog-image-3.jpg'

function App() {



    return (
        <>
            <div className='flex justify-between'>
                <div className="bg-[#bd40fe]  w-125 h-187.5 rounded-bl-[120px] rounded-br-[230px] absolute">

                    <div className="bg-[#ecebeb] flex flex-col gap-4 w-85 h-160 relative left-98 top-45 rounded-[30px] p-2">

                        <div className="bg-[#9b3afe] w-full h-20 rounded-t-[30px] rounded-b-[10px] ">
                            <div className="bg-[#ffffff] w-40 h-7 relative left-25 bottom-2 rounded-[5px]">
                                <div className='flex w-full gap-3 relative top-6 right-19'>
                                    <p className='text-white text-[16px] relative top-4 right-3'>˂</p>
                                    <div className='flex w-full  '>
                                        <img className='w-8 h-8 rounded-[50%] relative top-3 right-3' src={avatar} alt="" />
                                        <div className='w-full flex flex-col absolute left-14 top-1'>
                                            <h3 className='text-white text-[16px] '>Samuel Green</h3>
                                            <p className='text-[#9f9e9e] text-[14px]'>Available to Walk</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className='flex flex-col gap-1'>
                            <h1 className='bg-red-200 opacity-70 text-red-500 max-w-45 text-[14px] p-2 rounded-[10px]'>That sounds great. I’d be happy with that.</h1>
                            <h1 className='bg-red-200 opacity-70 text-red-500 max-w-50 text-[14px] p-2 rounded-[10px]'>  Could you send over some pictures of your dog, please?</h1>
                        </div>
                        <div className='flex flex-col gap-2 items-end'>
                            <div className='flex gap-2'>
                                <img className='rounded-[10px] w-13 h-13' src={img1} alt="" />
                                <img className='rounded-[10px] w-13 h-13' src={img2} alt="" />
                                <img className='rounded-[10px] w-13 h-13' src={img3} alt="" />
                            </div>
                            <h2 className='bg-[#fcfcfc] max-w-50 text-[14px] rounded-[10px] p-1'>  Here are a few pictures. She’s a happy girl!</h2>
                            <h2 className='bg-[#fcfcfc] max-w-50 text-[14px]'>Can you make it?</h2>
                        </div>

                        <div className='flex flex-col gap-2'>
                            <h1 className='bg-red-200 text-[14px] opacity-70 text-red-500 max-w-60 p-2 rounded-[10px]'>  She looks so happy! The time we discussed works. How long shall I take her out for?</h1>
                            <div className='flex items-center justify-center bg-[#9844e2] w-60 rounded-[10px] p-2 gap-11'>
                                <p className='text-[#e4e3e5] text-[14px]'>30 minute walk</p>
                                <h3 className='text-[#e4e3e5] font-medium text-[18px]'>$29</h3>
                            </div>
                            <div className='flex items-center justify-center bg-[#9844e2] w-60 rounded-[10px] p-2 gap-11'>
                                <p className='text-[#e4e3e5] text-[14px]'>1 hour walk</p>
                                <h3 className='text-[#e4e3e5] font-medium text-[18px]'>$49</h3>
                            </div>
                        </div>
                        <div className='w-full bg-white p-2 rounded-[10px] flex items-center justify-between'>
                            <input type="text" placeholder='Type a message…' />
                            <button className='bg-[#9844e2] flex items-center justify-center text-[18px] font-medium text-white w-7 h-7 rounded-[50%] cursor-pointer'>›</button>
                        </div>
                    </div>
                </div>

                <div className='flex flex-col relative left-220 top-100 gap-5'>
                    <h1 className='text-[#3e2457] font-medium text-[40px]'>Simple booking</h1>
                    <p className='text-[#cccbce] max-w-108'>Stay in touch with our dog walkers through the chat interface. This makes it easy to
                        discuss arrangements and make bookings. Once the walk has been completed you can rate
                        your walker and book again all through the chat.</p>
                </div>
            </div>

        </>
    )
}

export default App
