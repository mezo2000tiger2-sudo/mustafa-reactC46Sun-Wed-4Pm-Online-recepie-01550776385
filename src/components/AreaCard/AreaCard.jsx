import React from 'react'
import { useNavigate } from 'react-router-dom'
export default function AreaCard({area}) {


    const navigate = useNavigate();

  function getDetails(){
    navigate(`/area/${area.strArea}`);
  }
  return (
    <div className='  text-center hover:shadow-xl group  hover:scale-105 duration-300 transition-all  bg-white  p-12 pb-4  rounded-[35px]'>
        <i className="fa-solid fa-earth-africa text-green-600 text-7xl block mx-auto group-hover:rotate-360 duration-700 transition-all rounded-full drop-shadow-xl -translate-y-20" aria-hidden="true"></i>
        <h3 className="font-semibold -mt-12 font-comic tracking-wide text-xl">{area.strArea}</h3>
        
        <button onClick={getDetails}  className="text-white  mt-4 bg-emerald-500 hover:bg-emerald-600 font-semibold hover:shadow-lg hover:scale-105 transition-all duration-300  px-8 py-2 rounded-full">
            View Recipes 
        </button>
    </div>
  )
}
