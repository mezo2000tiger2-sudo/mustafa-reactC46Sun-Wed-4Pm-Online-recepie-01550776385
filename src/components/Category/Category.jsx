import React from 'react'
import { useParams } from 'react-router-dom'
import { CategoryMealsAPI } from '../../API/MealsAPI/MealsAPI.jsx'
import { useEffect , useState } from 'react'

import CategoryCard from '../CategoryCard/CategoryCard.jsx'

export default function Category() {
    const {name} = useParams();
    const [CMeals, setCMeals] = useState(null)

    async function getCategoryMeals(){
      const resp = await CategoryMealsAPI(name);
      setCMeals(resp);
    }
    useEffect(() => {
      getCategoryMeals()
    }, [name])
    

    
  return (
    <div className='meals mt-24 grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-6 gap-y-20'>
            {CMeals?.map((meal) => {return <CategoryCard meal={meal} key={meal.idMeal} />})}
        </div>
  )
}
