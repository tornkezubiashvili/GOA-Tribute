import React, { createContext, use, useContext, useEffect } from 'react'
import { UserContext } from '../App';

function Register() {
    const { user, setUser } = useContext(UserContext);
    function submit(e) {
        e.preventDefault()
        const newobject = {
            name: e.target.name.value.trim(),
            age: e.target.age.value.trim(),
            phone: e.target.phone.value.trim(),
            direction: e.target.direction.value.trim(),
            curse: e.target.curse.value.trim(),
            date: new Date().toLocaleDateString("en-US")
        }
        if (e.target.name.value.length >= 8 && Number(e.target.age.value) >= 9 && Number(e.target.age.value) <= 30 && e.target.phone.value.length === 9) {
            setUser((prev) => [...prev, newobject]);
        } else {
            console.log(23);
        }
        e.target.name.value = ""
        e.target.age.value = ""
        e.target.phone.value = ""

    }



    useEffect(() => {
        localStorage.setItem("user", JSON.stringify(user));
    }, [user]);

    function clearAll() {
        setUser([]);
        localStorage.removeItem("user");
    }

    return (
        <>
            <div className='flex flex-col w-[70%] mt-30 gap-5'>
                <p className='w-42 flex px-3 py-1 rounded-[10px] backdrop-opacity-10 text-[#75f4b6] bg-[#0c3c24] font-bold'>შემოგვიერთდი</p>
                <h2 className='text-white text-[45px] font-bold'>რეგისტრაცია აკადემიაში</h2>
                <p className='text-[#8e8f91] text-[20px] max-w-200'>შეავსე ფორმა სასურველი მიმართულებით. შენი განაცხადი შეინახება ბრაუზერის მეხსიერებაში (LocalStorage), რათა ნახო, როგორ მუშაობს მონაცემთა შენახვა JavaScript-ში.</p>

                <div className='flex  w-full gap-10'>
                    <form onSubmit={submit} className='bg-[#171d26] w-170 h-170 p-5 flex flex-col gap-7 relative rounded-[10px]  hover:border border-[#00c864] hover:bottom-2 hover:left-2   hover:shadow-[0_6px_20px_rgba(0,230,118,0.35)]  '>
                        <div className='flex flex-col gap-3'>
                            <label className='text-[#8c9baf] font-medium text-[17px]'>სახელი და გვარი*</label>
                            <input type="text" name='name' placeholder='მაგ: ლუკა კვარაცხელია' className='bg-[#07090d] w-150 p-3 py-2.5 text-[#a2a2a3]  font-normal text-[17px] rounded-[10px] border border-[#38383a]' minLength='8' maxLength='30' />
                        </div>

                        <div className='flex flex-col gap-3'>
                            <label className='text-[#8c9baf] font-medium text-[17px]'>ასაკი *</label>
                            <input type="number" name='age' placeholder='მაგ: 15' className='bg-[#07090d] w-150 p-3 py-2.5 text-[#a2a2a3]  font-normal text-[17px] rounded-[10px] border border-[#38383a]' min='9' max='30' />
                        </div>

                        <div className='flex flex-col gap-3'>
                            <label className='text-[#8c9baf] font-medium text-[17px]'>ტელეფონის ნომერი *</label>
                            <input type="text" name='phone' placeholder='5XX XX XX XX' className='bg-[#07090d] w-150 p-3 py-2.5 text-[#a2a2a3]  font-normal text-[17px] rounded-[10px] border border-[#38383a]' minLength='9' maxLength='9' />


                        </div>

                        <div className='flex flex-col gap-3'>
                            <label className='text-[#8c9baf] font-medium text-[17px]'>მიმართულება</label>


                            <select name="direction" className='bg-[#07090d] w-150 p-3 py-2.5 text-white  font-normal text-[17px] rounded-[10px] border border-[#38383a]'>
                                <option value="IT პროგრამირება">IT პროგრამირება</option>
                                <option value="MMA / საბრძოლო ხელოვნეაბ">MMA / საბრძოლო ხელოვნეაბ</option>
                                <option value="ორივე ერთად (IT + MMA)">ორივე ერთად (IT + MMA)</option>
                            </select>

                        </div>

                        <div className='flex flex-col gap-3'>
                            <label className='text-[#8c9baf] font-medium text-[17px]'>კონკრეტული კურსი ან ჯგუფი</label>
                            <input type="text" name='curse' defaultValue="Full-Stack Web Development" className='bg-[#07090d] w-150 p-3 py-2.5 text-white  font-normal text-[17px] rounded-[10px] border border-[#38383a]' />
                        </div>

                        <button type='submit' to="/Register" className='bg-[#00e676] cursor-pointer text-[#032211] font-bold px-5 py-2.5 rounded-lg transition-all duration-300 hover:bg-[#00c864] hover:-translate-y-0.5 hover:shadow-[0_6px_20px_rgba(0,230,118,0.35)]'>განაცხადის გაგზავნა</button>
                    </form>

                    <div className='bg-[#171d26] w-150 p-5 flex flex-col gap-5  rounded-[10px]  hover:border border-[#00c864] hover:bottom-2 hover:left-2 hover:relative   hover:shadow-[0_6px_20px_rgba(0,230,118,0.35)]  '>
                        <div className='flex items-center justify-between'>
                            <h1 className='text-white text-[25px]'>📋 გაგზავნილი განაცხადები</h1>
                            <button onClick={clearAll} className='bg-[#171d26] border cursor-pointer w-40 border-[#666768] text-white p-1 px-2 rounded-[10px]  hover:border hover:border-[#00c864] hover:bottom-1 hover:left-1 relative  hover:shadow-[0_6px_20px_rgba(0,230,118,0.35)]'>გასუფთავება</button>
                        </div>
                        {
                            user.length === 0 ? <p className='text-[#828fa3]'>ჯერ განაცხადი არ გაგიგზავნია.</p> : null
                        }


                        <div className='flex flex-col gap-3'>
                            {
                                user.map((items, index) => {
                                    return (

                                        <div key={index} className='bg-[#07090d] p-3 rounded-[10px]'>
                                            <h2 className='text-[#00d76f]'>{items.name}  <span className='text-white'>({items.age}) წლის</span></h2>
                                            <h2 className='text-white'>მიმართულება: {items.direction} {items.curse}</h2>
                                            <p className='text-[#8d9bb0]'>📞{items.phone}  <span>📅 {items.date}</span></p>
                                        </div>


                                    )

                                })
                            }
                        </div>

                    </div>
                </div>
            </div>

        </>
    )
}

export default Register