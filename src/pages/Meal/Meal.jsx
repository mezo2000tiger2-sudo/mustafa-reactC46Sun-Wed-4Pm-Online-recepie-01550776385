import React from 'react'
import CatigoriesAPI from '../../API/MealsAPI/MealsAPI.jsx'
import { useEffect , useState } from 'react'
import { NavLink , Outlet } from 'react-router-dom'
import {Dropdown, DropdownTrigger, DropdownMenu, DropdownItem, Button ,Select, SelectItem} from "@heroui/react";


export default function Meal() {
    const [Catigoeies, setCatigoeies] = useState(null)

    async function getCatigories(){
        const res = await CatigoriesAPI()
        setCatigoeies(res)
    }

    useEffect(() => {
      getCatigories()
    
      
    }, [])
    
  
    return (
    <>
    <div className='bg-[#f4f2ee] container py-8 px-4'>

    <h1 className='text-4xl font-bold bg-linear-to-r from-orange-400 font-pacifico via-[#ca1023c4] to-[#c90519] bg-clip-text text-transparent'>Learn, Cook, Eat Your Food</h1>

    <div className="flex w-full sm:hidden mt-6 flex-wrap md:flex-nowrap gap-4">
          <Select
      className="max-w-full"
      label="select category"
    >
      {Catigoeies?.map(category => (
        <SelectItem >
          <NavLink to={`/category/${category.strCategory}`} className={({ isActive }) => `block w-full px-3 py-2 rounded-sm ${isActive ? "bg-black text-white" : "text-gray-700"}`}>
            {category.strCategory}
          </NavLink>
        </SelectItem>
      ))}
    </Select>
    </div>

    <ul className='sm:flex hidden mt-8 flex-wrap gap-4  pr-6 font-medium text-center text-gray-500 border-b border-gray-200 '>
        <li className='mr-2'>
            <NavLink
            to=""
            className={({ isActive }) =>` inline-block px-4 py-2 border  transition-all duration-300 rounded-full hover:shadow-xl ${isActive ? "bg-black text-white hover:text-white hover:bg-black" : " border-gray-400 hover:text-gray-600 hover:bg-gray-50 dark:hover:bg-gray-800 dark:hover:text-gray-300"}` }> 
            All
            </NavLink>
        </li>

        {Catigoeies?.map((categoty)=>{ return <li className='mr-2'>
            <NavLink
            to={`/category/${categoty.strCategory}`}
            className={({ isActive }) =>` inline-block px-4 py-2 border  transition-all duration-300 rounded-full hover:shadow-xl ${isActive ? "bg-black text-white hover:text-white hover:bg-black" : " border-gray-400 hover:text-gray-600 hover:bg-gray-50 dark:hover:bg-gray-800 dark:hover:text-gray-300"}`}>{categoty.strCategory}</NavLink>
        </li>})}


        
    </ul>
    <Outlet/>
    </div>
    </>
  )
}
