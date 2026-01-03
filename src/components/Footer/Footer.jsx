import React from 'react'
import {Divider} from "@heroui/divider";
export default function Footer() {
  return (
    <>
    <div className='bg-white w-full rounded-lg shadow-sm  z-50 relative'>

    <div className="w-full  mx-auto p-4 md:py-8">
        <div className="flex flex-col gap-y-3 md:flex-row md:justify-between md:items-center font-comic ">
            <div className='flex items-center'>
                <img className='w-14'  src="/logo-BfNap0Pe.png" alt="" /> 
                <h2 className='font-comic font-black text-3xl'>Recipe</h2>
            </div>
            <h2 className='font-comic text-3xl font-black text-blue-700'>Route</h2>
        </div>
        <Divider className="my-6" />
        <h2 className='text-start md:text-center text-gray-600 text-md font-comic'>© 2025 Nagy Osama™. All Rights Reserved.</h2>
    </div>
    </div>
    </>
  )
}
