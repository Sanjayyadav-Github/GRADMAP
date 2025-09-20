import React from 'react'
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMagnifyingGlass } from "@fortawesome/free-solid-svg-icons";

const navbar = () => {
  return (
    <>
    <nav className='w-full h-20 p-2 mt-2 flex items-center justify-around'>
      <div className='h-full w-32 -ml-24 flex items-center justify-center relative'>
        <h1 className='text-5xl text-[#89C2D9] mt-5'>ग्रैड</h1>
        <div className='w-16 absolute top-0 right-0'>
          <h2 className='text-[#00B4D8] text-xl ml-2'>Map</h2>
        </div>
      </div>

      <div className='w-80 flex items-center justify-around'>
        <input type="text" placeholder='Search your Quest' className='w-72 bll text-lg rounded-full h-10 text-center text-[#CAF0F8] font-semibold stroke-[#DEDEDE] bg-[#424887] glassMorphism focus:outline-none'/>
        <div className='flex items-center justify-center w-9 h-9 rounded-full text-[#CAF0F8] font-semibold str bg-[#424887] glassMorphism ml-4'>
         <FontAwesomeIcon icon={faMagnifyingGlass} className='text-white' />
         </div>
      </div>


        <ul className='flex cursor-pointer text-lg items-center justify-around w-72 h-10 text-[#CAF0F8] rounded-full bg-[#424887] glassMorphism'>
          <li className=' hover:scale-110 transition-transform duration-200'>
            <Link to="/">Home</Link>
            </li>
          <li className='hover:scale-110 transition-transform duration-200'>
            <Link to="enrolly">Enrolly</Link>
            </li>
          <li className='hover:scale-110 transition-transform duration-200'>
            <Link to="aboutus">About Us</Link>
            </li>
        </ul>
      

    </nav>
    </>
  )
}

export default navbar