import {createApi,fetchBaseQuery} from '@reduxjs/toolkit/query/react'
import { BASE_URL } from '../constants'


const baseQuery = fetchBaseQuery({baseUrl:BASE_URL})          //it fetches the data from our baseURL  

//THE WORK OF THIS SLICE IS JUST FETCHING THE DATA FROM THE BASE URL


export const apislice = createApi({
    baseQuery:baseQuery,
    endpoints:(builder)=>({}) 
})