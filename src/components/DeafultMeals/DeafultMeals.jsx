import React from 'react'
import {DefaultMealsAPI} from '../../API/MealsAPI/MealsAPI.jsx'
import { useEffect , useState } from 'react'
import Card from '../Card/Card.jsx'

export default function DeafultMeals() {
    const [DMeals, setDMeals] = useState(null)
    async function getDefaultMeals(){
        const resp = await DefaultMealsAPI();
        setDMeals(resp);
        
    }
    useEffect(() => {
        getDefaultMeals()
    }, [])
    
  return (
    <div className='meals mt-24 grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-6 gap-y-20'>
        {DMeals?.map((meal) => {return <Card meal={meal} key={meal.idMeal} />})}
    </div>
  )
}
