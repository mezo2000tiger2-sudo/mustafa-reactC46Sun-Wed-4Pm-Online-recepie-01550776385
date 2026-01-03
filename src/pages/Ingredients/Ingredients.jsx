import React from 'react'
import { IngredientsAPI } from '../../API/MealsAPI/MealsAPI.jsx'
import { useState , useEffect } from 'react'
import { Outlet } from 'react-router-dom'

import IngredientCard from '../../components/IngredientCard/IngredientCard.jsx'

export default function Ingredients() {
    const [ingredients, setingredients] = useState(null)
    const list =[];

    
    async function getIngredients() {
        const response = await IngredientsAPI();
        for (let i = 0; list.length < 50 && i < response.length; i++) {
          if(response[i]?.strIngredient?.split(' ').length ==1 ){
            list.push(response[i]);
          }
        }
      setingredients(list);
      console.log(list);
      
    } 

    useEffect(() => {
      getIngredients()
    }, [])
    
  return (
    // <div className='meals px-3 bg-[#f4f2ee] pt-24 pb-8 grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-6 gap-y-20'>
    //     {ingredients?.map((ingredient) => {return <IngredientCard ingredient={ingredient} key={ingredient.idMeal} />})}
    // </div>
    <Outlet/>
  )
}
