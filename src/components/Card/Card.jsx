import React from 'react'
import { useNavigate } from 'react-router-dom'

export default function ({meal}) {
  const navigate = useNavigate();
  function getDetails(){
    navigate(`/mealdetails/${meal.idMeal}`);
  }
  return (
    <div className=' text-center hover:shadow-xl group  hover:scale-105 duration-300 transition-all bg-white p-12 pb-4  rounded-[35px]'>
        <img src={meal.strMealThumb} className='w-full group-hover:rotate-360 duration-700 transition-all rounded-full drop-shadow-xl  -translate-y-20  shadow-2xl' alt="" />
        <h3 className="font-semibold -mt-12 font-comic tracking-wide text-xl">{meal.strMeal}</h3>
        
        <h5 className='flex justify-center font-semibold font-comic text-lg items-center gap-2 text-emerald-600'>
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12.75 3.03v.568c0 .334.148.65.405.864l1.068.89c.442.369.535 1.01.216 1.49l-.51.766a2.25 2.25 0 0 1-1.161.886l-.143.048a1.107 1.107 0 0 0-.57 1.664c.369.555.169 1.307-.427 1.605L9 13.125l.423 1.059a.956.956 0 0 1-1.652.928l-.679-.906a1.125 1.125 0 0 0-1.906.172L4.5 15.75l-.612.153M12.75 3.031a9 9 0 0 0-8.862 12.872M12.75 3.031a9 9 0 0 1 6.69 14.036m0 0-.177-.529A2.25 2.25 0 0 0 17.128 15H16.5l-.324-.324a1.453 1.453 0 0 0-2.328.377l-.036.073a1.586 1.586 0 0 1-.982.816l-.99.282c-.55.157-.894.702-.8 1.267l.073.438c.08.474.49.821.97.821.846 0 1.598.542 1.865 1.345l.215.643m5.276-3.67a9.012 9.012 0 0 1-5.276 3.67m0 0a9 9 0 0 1-10.275-4.835M15.75 9c0 .896-.393 1.7-1.016 2.25" />
            </svg> {meal.strArea}
        </h5>
        <button onClick={getDetails} className="text-white  mt-4 bg-emerald-500 hover:bg-emerald-600 font-semibold hover:shadow-lg hover:scale-105 transition-all duration-300  px-8 py-2 rounded-full">
            View Recipe
        </button>
    </div>
  )
}
