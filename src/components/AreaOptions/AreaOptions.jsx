import React from 'react'
import { useState , useEffect } from 'react'
import { AreaAPI } from '../../API/MealsAPI/MealsAPI.jsx'
import AreaCard from '../AreaCard/AreaCard.jsx'

export default function AreaOptions() {
    const [areas, setareas] = useState(null)
        
            
            async function getareas() {
                const response = await AreaAPI();
              setareas(response);

              
            } 
        
            useEffect(() => {
              getareas()
            }, [])
  return (
    <div className='meals px-3 bg-[#f4f2ee] pt-24 pb-8 grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-6 gap-y-20'>
                {areas?.map((area) => {return <AreaCard area={area} key={area.idMeal} />})}
        </div>
  )
}
