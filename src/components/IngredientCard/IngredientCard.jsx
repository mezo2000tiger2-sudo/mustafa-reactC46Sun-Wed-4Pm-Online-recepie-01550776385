import React from 'react'
import { useNavigate } from 'react-router-dom'

export default function IngredientCard({ingredient}) {


  const navigate = useNavigate();

  function getDetails(){
    navigate(`/ingredients/${ingredient.strIngredient}`);
  }
  return (
    <>
    <div className=' text-center hover:shadow-xl group  hover:scale-105 duration-300 transition-all  bg-white  p-12 pb-4  rounded-[35px]'>
        <img src={ingredient.strThumb} className='w-full group-hover:rotate-360 duration-700 transition-all rounded-full drop-shadow-xl  -translate-y-20   shadow-2xl' alt="" />
        <h3 className="font-semibold -mt-12 font-comic tracking-wide text-xl">{ingredient.strIngredient}</h3>
        
        <button onClick={getDetails} className="text-white  mt-4 bg-emerald-500 hover:bg-emerald-600 font-semibold hover:shadow-lg hover:scale-105 transition-all duration-300  px-8 py-2 rounded-full">
            View Recipes
        </button>
    </div>
    </>
  )
}
