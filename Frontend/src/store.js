import {configureStore} from '@reduxjs/toolkit'
import {apislice} from"./slice/apislice"
import cartslicereducer from "./slice/cartslice"


export const store= configureStore({
    reducer:{
        [apislice.reducerPath]:apislice.reducer,
        cart:cartslicereducer
        
      
    },
    middleware:(getDefaultMiddleware)=>
        getDefaultMiddleware().concat(apislice.middleware)
  
})


export default store