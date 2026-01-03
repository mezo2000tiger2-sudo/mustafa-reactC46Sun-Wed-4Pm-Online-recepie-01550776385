import React from 'react'
import { useParams , useNavigate  } from 'react-router-dom'
import { DetailsAPI } from '../../API/MealsAPI/MealsAPI.jsx'
import { useEffect , useState } from 'react'

export default function MealDetails() {
    const {id} = useParams();
    const navigate = useNavigate();
    const [details, setdetails] = useState(null)
    const [ingredients, setIngredients] = useState([]);


    async function getMealDetails(){
        const resp = await DetailsAPI(id);
        if (resp && resp.meals) {
            setdetails(resp.meals[0]);
        } else {
            navigate('/notfound');
        }       
    }
    function getIngredientsMesure() {
  if (!details) return;

  let list = [];

  for (let i = 1; i <= 20; i++) {
    const ingredient = details[`strIngredient${i}`];
    const measure = details[`strMeasure${i}`];

    if (ingredient) {
      list.push({ ingredient, measure });
    }
  }

  setIngredients(list);
  console.log(ingredients);
  
}

    

    useEffect(() => {
      getMealDetails()
    }, [])
    useEffect(() => {
        getIngredientsMesure()
    }, [details])
    
  return (
    <div className="p-4 overflow-hidden relative top-0 right-0 bg-[#f4f2ee]  min-h-screen">
    <div className='container p-4'>
        <div className="flex gap-4 flex-col lg:flex-row ">
            <div className="lg:w-2/3">
            <h1 className='text-5xl font-semibold mb-4 md:mb-4 font-pacifico'>{details?.strMeal}</h1>
            <div className="grid gap-4 items-stretch lg:grid-cols-2">
                <div>
                    <img src={details?.strMealThumb} className='w-full rounded-2xl mb-8' alt="" />
                <div className="flex gap-4 justify-center">
                    <button className='bg-red-600  text-white py-2 px-4 rounded-lg '>
                        <a href={details?.strYoutube} className='flex font-bold gap-2 justify-center font-comic items-center' target='_blank'>
                            <i className="fa-brands fa-youtube"></i> youtube
                        </a>

                    </button>
                    <button className='bg-emerald-500  text-white py-2 px-4 rounded-lg '>
                        <a href={details?.strSource} className='flex gap-2 font-bold justify-center font-comic items-center' target='_blank'>
                            <i class="fa-solid fa-globe"></i> source
                        </a>

                    </button>
                </div>
                </div>
            <p className=' text-lg font-bold font-comic'>{details?.strInstructions}</p>
            </div>
            </div>
            <div className="lg:w-1/3 p-4">
            <div className="bg-white rounded-2xl p-4">
                <h3 className="text-2xl font-semibold font-comic  mb-4 border-b-4 p-2">Ingredients</h3>
                {ingredients?.map((item , index) => {
                    return <div className='flex justify-between  p-2 border-b-2 last-of-type:border-b-0 '>
                    <span className='font-black font-comic'>{item.ingredient}:</span>
                    <span  className='font-black font-comic'> {item.measure}</span>
                </div>
                })}
            </div>
            </div>
        </div>
    </div>
    </div>
  )
}
