import React from 'react'
import { Outlet } from 'react-router-dom'
import { NavLink } from 'react-router-dom'
import Footer from '../../components/Footer/Footer.jsx'
import { useState } from 'react'

export default function Mainlayout() {

  const [sidenav, setsidenav] = useState(false)

  let w ;

  if (sidenav){
    w='w-6/12'
  }else{
    w='w-0'
  }

  return (
    <>
    <div className="flex  min-h-screen">
      <div className={`fixed ${w} overflow-hidden   sm:sticky sm:w-3/12 h-screen z-30 top-0 left-0 transition-all duration-200 ease-in`}>

        <div className=" px-3 py-4 h-full  bg-gray-50 ">
        <img  src="/logo-BfNap0Pe.png" alt="" /> 
        {/* <NavLink className='text-black block font-comic border-2 my-5 border-gray-200 rounded-xl font-black text-xl w-full py-2 px-6 text-start hover:scale-105 hover:shadow-none transition-all duration-200' to='/'><i class="fa-solid fa-utensils text-md"></i> Meals</NavLink> */}
        <NavLink
        to="/"
        className={({ isActive,  }) => {
        const active = isActive || window.location.pathname.startsWith("/category") || window.location.pathname.startsWith("/mealdetails"); return `text-black block font-comic border-2 my-5 border-gray-200 rounded-xl font-black text-xl w-full py-2 px-6 text-start hover:scale-105 hover:shadow-none transition-all duration-200 ${active ? "active" : ""}` ;}}><i class="fa-solid fa-utensils text-md"></i>Meals</NavLink>
        <NavLink className='text-black block font-comic border-2 my-5 border-gray-200 rounded-xl font-black text-xl w-full py-2 pl-4 pr-2 md:px-6 text-start hover:scale-105 hover:shadow-none transition-all duration-200' to='/ingredients'><i class="fa-solid fa-utensils text-md"></i> Ingredients</NavLink>
        <NavLink className='text-black block font-comic border-2 my-5 border-gray-200 rounded-xl font-black text-xl w-full py-2 px-6 text-start hover:scale-105 hover:shadow-none transition-all duration-200' to='/area'><i class="fa-solid fa-utensils text-md"></i> Area</NavLink>
        </div>
      </div>
        <div className='w-full sm:w-9/12 '>
        <div className="w-full bg-[#f4f2ee] overflow-auto">

        <svg xmlns="http://www.w3.org/2000/svg" fill="none" onClick={()=>{setsidenav(true)}} viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6  sm:hidden ms-3 mt-3 ">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25H12" />
        </svg>
        </div>
    <Outlet/>
        </div>
    </div>
    <Footer/>
    {sidenav?<div className='fixed inset-0 bg-black opacity-60 md:hidden' onClick={()=>{setsidenav(false)}}></div>:null }
    
    </>
  )
}
