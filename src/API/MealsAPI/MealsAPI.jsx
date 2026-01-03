import React from 'react'
import axios from 'axios'

export default async function CatigoriesAPI() {
    try {
        
        const {data} = await axios.get('https://www.themealdb.com/api/json/v1/1/categories.php')
        console.log(data.categories)
        return data.categories;
        
    } catch (error) {
        console.log(error)
        return error;
    }
}
export  async function DefaultMealsAPI() {
    try {
        const {data} = await axios.get('https://www.themealdb.com/api/json/v1/1/search.php?s=')
        console.log(data.meals)
        return data.meals;
        
    } catch (error) {
        console.log(error)
        return error;
    }
}
export  async function CategoryMealsAPI(category) {
    try {
        const {data} = await axios.get(`https://www.themealdb.com/api/json/v1/1/filter.php?c=${category}`)
        console.log(data.meals)
        return data.meals;
        
    } catch (error) {
        console.log(error)
        return error;
    }
}
export  async function DetailsAPI(id) {
    try {
        const {data} = await axios.get(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`)
        console.log(data.meals[0])
        return data;
        
    } catch (error) {
        console.log(error)
        return error;
    }
}


export  async function IngredientsAPI() {
    try {
        const {data} = await axios.get(`https://www.themealdb.com/api/json/v1/1/list.php?i=list`)
        console.log(data)
        return data.meals;
        
    } catch (error) {
        console.log(error)
        return error;
    }
}
export  async function AreaAPI() {
    try {
        const {data} = await axios.get(`https://www.themealdb.com/api/json/v1/1/list.php?a=list`)
        console.log(data)
        return data.meals;
        
    } catch (error) {
        console.log(error)
        return error;
    }
}


export  async function IngredientsMealsAPI(ingredient) {
    try {
        const {data} = await axios.get(`https://www.themealdb.com/api/json/v1/1/filter.php?i=${ingredient}`)
        console.log(data)
        return data.meals;
        
    } catch (error) {
        console.log(error)
        return error;
    }
}
export  async function AreasMealsAPI(area) {
    try {
        const {data} = await axios.get(`https://www.themealdb.com/api/json/v1/1/filter.php?a=${area}`)
        console.log(data)
        return data.meals;
        
    } catch (error) {
        console.log(error)
        return error;
    }
}
