import React from 'react'
import { useParams } from 'react-router-dom'
import { AreasMealsAPI } from '../../API/MealsAPI/MealsAPI.jsx'
import { useState , useEffect } from 'react'
import CategoryCard from '../CategoryCard/CategoryCard.jsx'

export default function AreaMeals() {
    const {area} = useParams();
    const [AMeals, setAMeals] = useState()

    async function getMealsByArea(){ 
        const resp = await AreasMealsAPI(area)
        setAMeals(resp)
    }


    useEffect(() => {
      getMealsByArea()
    
      
    }, [])
  return (
    <div className='meals px-3 bg-[#f4f2ee] pt-24 pb-8 grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-6 gap-y-20'>
            {AMeals?.map((meal) => {return <CategoryCard meal={meal} key={meal.idMeal} />})}
    </div>
  )
}
