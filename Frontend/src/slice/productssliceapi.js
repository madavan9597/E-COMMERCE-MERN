import { PRODUCT_URL } from "../constants";
import { apislice } from "./apislice";

                                                                               //BOILER PLATE CODE FOR THE RTK QUERY TO FETCHING DATA
export const productapislice =  apislice.injectEndpoints({
    endpoints:(builder)=>({
        getproducts:builder.query({
            query:()=>({
                url:PRODUCT_URL
            })
        }),
        getproductsdeatil:builder.query({
            query:(productId)=>({
                url:`${PRODUCT_URL}/${productId}`
            })
        })
        
        

    })
})

export const {useGetproductsQuery,useGetproductsdeatilQuery} = productapislice