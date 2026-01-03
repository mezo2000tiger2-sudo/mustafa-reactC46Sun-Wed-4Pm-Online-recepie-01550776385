import React from 'react'
import { useParams } from 'react-router-dom'
import { IngredientsMealsAPI } from '../../API/MealsAPI/MealsAPI.jsx'
import { useState , useEffect } from 'react'
import CategoryCard from '../CategoryCard/CategoryCard.jsx'

export default function IngredientsMeal() {
    const {ingredient} = useParams();
    const [IMeals, setIMeals] = useState()

    async function getMealsByIngredient(){
        const resp = await IngredientsMealsAPI(ingredient)
        setIMeals(resp)
    }


    useEffect(() => {
      getMealsByIngredient()
    
      
    }, [])
    

  return (
    <div className='meals px-3 bg-[#f4f2ee] pt-24 pb-8 grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-6 gap-y-20'>
        {IMeals?.map((meal) => {return <CategoryCard meal={meal} key={meal.idMeal} />})}
    </div>
  )
}
