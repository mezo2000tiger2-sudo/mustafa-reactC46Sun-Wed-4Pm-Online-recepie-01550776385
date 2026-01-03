
import './App.css'
import { createBrowserRouter , RouterProvider } from 'react-router-dom'
import Mainlayout from './layout/Mainlayout/Mainlayout.jsx'
import Meal from './pages/Meal/Meal.jsx'
import Category from './components/Category/Category.jsx'
import DeafultMeals from './components/DeafultMeals/DeafultMeals.jsx'
import MealDetails from './pages/MealDetails/MealDetails.jsx'
import NotFound from './pages/NotFound/NotFound.jsx'
import Ingredients from './pages/Ingredients/Ingredients.jsx'
import CategoryDetails from './pages/CategoryDetails/CategoryDetails.jsx'
import IngredientsMeal from './components/IngredientsMeal/IngredientsMeal.jsx'
import IngrediantsOptions from './components/IngrediantsOptions/IngrediantsOptions.jsx'
import Area from './pages/Area/Area.jsx'
import AreaOptions from './components/AreaOptions/AreaOptions.jsx'
import AreaMeals from './components/AreaMeals/AreaMeals.jsx'


function App() {
  const router = createBrowserRouter([
    {path:'/', element:<Mainlayout/> , children:[
      {path:'/', element:<Meal/>, children:[
        {index:true , element: <DeafultMeals/>},
        {path:'category/:name' , element: <Category/>},
        
      ]},
      {path:'/ingredients' , element: <Ingredients/>, children:[
        {index:true , element: <IngrediantsOptions/>},
        {path:':ingredient' , element: <IngredientsMeal/>}
      ]},
      {path:'/area' , element: <Area/> , children:[
        {index:true , element: <AreaOptions/>},
        {path:':area' , element: <AreaMeals/>},
      ]},
      {path:'/mealdetails/:id' , element: <MealDetails/>}
    ]},
    {path:'*' , element:<NotFound/>},
  ])
  
  return (
    <>
      <RouterProvider router={router} />
    </>
  )
}

export default App
